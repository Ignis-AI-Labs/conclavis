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
import {Db, deleteOneOrMany, fetchMany, fetchOne, upsertOne} from '@conclavis/api/src/database/Cassandra';
import type {WalletCredentialRow} from '@conclavis/api/src/database/types/AuthTypes';
import {WalletCredentialLookup, WalletCredentials} from '@conclavis/api/src/Tables';

const FETCH_WALLET_CREDENTIALS_CQL = WalletCredentials.selectCql({
	where: WalletCredentials.where.eq('user_id'),
});

const FETCH_WALLET_CREDENTIAL_CQL = WalletCredentials.selectCql({
	where: [WalletCredentials.where.eq('user_id'), WalletCredentials.where.eq('wallet_address')],
	limit: 1,
});

const FETCH_USER_ID_BY_WALLET_ADDRESS_CQL = WalletCredentialLookup.selectCql({
	where: WalletCredentialLookup.where.eq('wallet_address'),
	limit: 1,
});

export class WalletRepository {
	async listWalletCredentials(userId: UserID): Promise<Array<WalletCredentialRow>> {
		return fetchMany<WalletCredentialRow>(FETCH_WALLET_CREDENTIALS_CQL, {user_id: userId});
	}

	async getWalletCredential(userId: UserID, walletAddress: string): Promise<WalletCredentialRow | null> {
		return fetchOne<WalletCredentialRow>(FETCH_WALLET_CREDENTIAL_CQL, {
			user_id: userId,
			wallet_address: walletAddress,
		});
	}

	async createWalletCredential(
		userId: UserID,
		walletAddress: string,
		chainType: string,
		label: string,
	): Promise<void> {
		const credentialData: WalletCredentialRow = {
			user_id: userId,
			wallet_address: walletAddress,
			chain_type: chainType,
			label,
			created_at: new Date(),
			last_used_at: null,
			version: 1,
		};

		await upsertOne(WalletCredentials.insert(credentialData));

		await upsertOne(
			WalletCredentialLookup.insert({
				wallet_address: walletAddress,
				user_id: userId,
			}),
		);
	}

	async updateWalletCredentialLastUsed(userId: UserID, walletAddress: string): Promise<void> {
		await upsertOne(
			WalletCredentials.patchByPk(
				{user_id: userId, wallet_address: walletAddress},
				{
					last_used_at: Db.set(new Date()),
				},
			),
		);
	}

	async deleteWalletCredential(userId: UserID, walletAddress: string): Promise<void> {
		await deleteOneOrMany(
			WalletCredentials.deleteByPk({
				user_id: userId,
				wallet_address: walletAddress,
			}),
		);

		await deleteOneOrMany(
			WalletCredentialLookup.deleteByPk({
				wallet_address: walletAddress,
			}),
		);
	}

	async getUserIdByWalletAddress(walletAddress: string): Promise<UserID | null> {
		const row = await fetchOne<{wallet_address: string; user_id: UserID}>(FETCH_USER_ID_BY_WALLET_ADDRESS_CQL, {
			wallet_address: walletAddress,
		});
		return row?.user_id ?? null;
	}

	async hasWalletCredentials(userId: UserID): Promise<boolean> {
		const credentials = await this.listWalletCredentials(userId);
		return credentials.length > 0;
	}
}
