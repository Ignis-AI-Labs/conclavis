/*
 * Copyright (C) 2026 Conclavis Contributors
 *
 * This file is part of Conclavis.
 *
 * Conclavis is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * Conclavis is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with Conclavis. If not, see <https://www.gnu.org/licenses/>.
 */

import type {UserID} from '@conclavis/api/src/BrandedTypes';
import type {WalletCredentialRow} from '@conclavis/api/src/database/types/AuthTypes';
import type {WalletRepository} from '@conclavis/api/src/user/repositories/auth/WalletRepository';
import {WalletAlreadyLinkedError} from '@conclavis/errors/src/domains/auth/WalletAlreadyLinkedError';
import {WalletAuthenticationFailedError} from '@conclavis/errors/src/domains/auth/WalletAuthenticationFailedError';
import {WalletChallengeExpiredError} from '@conclavis/errors/src/domains/auth/WalletChallengeExpiredError';
import type {ICacheService} from '@conclavis/cache/src/ICacheService';
import {getAddress, isAddress, verifyMessage} from 'viem';
import {SiweMessage, generateNonce} from 'siwe';
import {seconds} from 'itty-time';
import {Config} from '@conclavis/api/src/Config';
import {getLogger} from '@conclavis/logger/src/Logger';

const logger = getLogger('AuthWalletService');

const WALLET_CHALLENGE_TTL = seconds('5 minutes');
const WALLET_TICKET_TTL = seconds('10 minutes');

interface WalletChallengeEntry {
	address: string;
	context: 'login' | 'link';
	clientIp: string;
	createdAt: number;
}

interface WalletTicketEntry {
	address: string;
	chainType: string;
	createdAt: number;
}

export class AuthWalletService {
	constructor(
		private walletRepository: WalletRepository,
		private cacheService: ICacheService,
	) {}

	async generateChallenge(address: string, clientIp: string, context: 'login' | 'link' = 'login'): Promise<{message: string; nonce: string}> {
		if (!isAddress(address)) {
			throw new WalletAuthenticationFailedError();
		}

		const checksummedAddress = getAddress(address);
		const nonce = generateNonce();

		const siweMessage = new SiweMessage({
			domain: Config.domain.base_domain,
			address: checksummedAddress,
			statement: 'Sign in to Conclavis',
			uri: `https://${Config.domain.base_domain}`,
			version: '1',
			chainId: 1,
			nonce,
			issuedAt: new Date().toISOString(),
			expirationTime: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
		});

		const message = siweMessage.prepareMessage();

		await this.cacheService.set(
			this.getChallengeCacheKey(nonce),
			{address: checksummedAddress, context, clientIp, createdAt: Date.now()} satisfies WalletChallengeEntry,
			WALLET_CHALLENGE_TTL,
		);

		logger.debug({nonce, address: checksummedAddress, context}, 'Generated wallet challenge');

		return {message, nonce};
	}

	async verifyAuthentication(
		message: string,
		signature: string,
	): Promise<{userId: UserID; walletAddress: string} | {walletTicket: string; address: string; isNew: true}> {
		let siweMessage: SiweMessage;
		try {
			siweMessage = new SiweMessage(message);
		} catch {
			throw new WalletAuthenticationFailedError();
		}

		const nonce = siweMessage.nonce;
		if (!nonce) {
			throw new WalletAuthenticationFailedError();
		}

		// Consume the nonce (single-use)
		await this.consumeChallenge(nonce, 'login');

		// Verify the signature using viem
		const address = siweMessage.address;
		if (!address || !isAddress(address)) {
			throw new WalletAuthenticationFailedError();
		}

		const checksummedAddress = getAddress(address);

		let isValid: boolean;
		try {
			isValid = await verifyMessage({
				address: checksummedAddress,
				message,
				signature: signature as `0x${string}`,
			});
		} catch {
			throw new WalletAuthenticationFailedError();
		}

		if (!isValid) {
			throw new WalletAuthenticationFailedError();
		}

		// Look up the wallet address in our database
		const existingUserId = await this.walletRepository.getUserIdByWalletAddress(checksummedAddress);

		if (existingUserId) {
			// Update last used timestamp
			await this.walletRepository.updateWalletCredentialLastUsed(existingUserId, checksummedAddress);
			logger.info({userId: existingUserId, address: checksummedAddress}, 'Wallet authentication successful');
			return {userId: existingUserId, walletAddress: checksummedAddress};
		}

		// New wallet — create a ticket for registration
		const ticket = generateNonce() + generateNonce();
		await this.cacheService.set(
			this.getTicketCacheKey(ticket),
			{address: checksummedAddress, chainType: 'ethereum', createdAt: Date.now()} satisfies WalletTicketEntry,
			WALLET_TICKET_TTL,
		);

		logger.info({address: checksummedAddress}, 'New wallet, registration ticket created');
		return {walletTicket: ticket, address: checksummedAddress, isNew: true};
	}

	async resolveWalletTicket(ticket: string): Promise<{address: string; chainType: string}> {
		const key = this.getTicketCacheKey(ticket);
		const cached = await this.cacheService.get<WalletTicketEntry>(key);

		if (!cached) {
			throw new WalletChallengeExpiredError();
		}

		// Consume the ticket
		await this.cacheService.delete(key);

		return {address: cached.address, chainType: cached.chainType};
	}

	async linkWallet(
		userId: UserID,
		message: string,
		signature: string,
		label?: string,
	): Promise<WalletCredentialRow> {
		let siweMessage: SiweMessage;
		try {
			siweMessage = new SiweMessage(message);
		} catch {
			throw new WalletAuthenticationFailedError();
		}

		const nonce = siweMessage.nonce;
		if (!nonce) {
			throw new WalletAuthenticationFailedError();
		}

		// Consume the nonce (single-use)
		await this.consumeChallenge(nonce, 'link');

		// Verify the signature
		const address = siweMessage.address;
		if (!address || !isAddress(address)) {
			throw new WalletAuthenticationFailedError();
		}

		const checksummedAddress = getAddress(address);

		let isValid: boolean;
		try {
			isValid = await verifyMessage({
				address: checksummedAddress,
				message,
				signature: signature as `0x${string}`,
			});
		} catch {
			throw new WalletAuthenticationFailedError();
		}

		if (!isValid) {
			throw new WalletAuthenticationFailedError();
		}

		// Check if this wallet is already linked to someone
		const existingUserId = await this.walletRepository.getUserIdByWalletAddress(checksummedAddress);
		if (existingUserId) {
			throw new WalletAlreadyLinkedError();
		}

		// Create the wallet credential
		const walletLabel = label ?? `Wallet ${checksummedAddress.slice(0, 6)}...${checksummedAddress.slice(-4)}`;
		await this.walletRepository.createWalletCredential(userId, checksummedAddress, 'ethereum', walletLabel);

		const credential = await this.walletRepository.getWalletCredential(userId, checksummedAddress);
		if (!credential) {
			throw new WalletAuthenticationFailedError();
		}

		logger.info({userId, address: checksummedAddress}, 'Wallet linked to account');
		return credential;
	}

	async unlinkWallet(userId: UserID, walletAddress: string): Promise<void> {
		const checksummedAddress = getAddress(walletAddress);
		const credential = await this.walletRepository.getWalletCredential(userId, checksummedAddress);

		if (!credential) {
			throw new WalletAuthenticationFailedError();
		}

		await this.walletRepository.deleteWalletCredential(userId, checksummedAddress);
		logger.info({userId, address: checksummedAddress}, 'Wallet unlinked from account');
	}

	async listWalletCredentials(userId: UserID): Promise<Array<WalletCredentialRow>> {
		return this.walletRepository.listWalletCredentials(userId);
	}

	async createWalletCredentialForNewUser(
		userId: UserID,
		walletAddress: string,
		chainType: string,
	): Promise<void> {
		await this.walletRepository.createWalletCredential(
			userId,
			walletAddress,
			chainType,
			`Wallet ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`,
		);
	}

	async hasWalletCredentials(userId: UserID): Promise<boolean> {
		return this.walletRepository.hasWalletCredentials(userId);
	}

	private async consumeChallenge(nonce: string, expectedContext: 'login' | 'link'): Promise<void> {
		const key = this.getChallengeCacheKey(nonce);
		const cached = await this.cacheService.get<WalletChallengeEntry>(key);

		if (!cached || cached.context !== expectedContext) {
			throw new WalletChallengeExpiredError();
		}

		// Delete challenge after use (one-time use)
		await this.cacheService.delete(key);
	}

	private getChallengeCacheKey(nonce: string): string {
		return `wallet:nonce:${nonce}`;
	}

	private getTicketCacheKey(ticket: string): string {
		return `wallet:ticket:${ticket}`;
	}
}
