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

import {randomBytes} from 'node:crypto';
import {parseSentryDSN} from '@conclavis/app_proxy/src/app_server/utils/SentryDSN';

export const CSP_HOSTS = {
	FRAME: [
		'https://www.youtube.com/embed/',
		'https://www.youtube.com/s/player/',
		'https://hcaptcha.com',
		'https://*.hcaptcha.com',
		'https://challenges.cloudflare.com',
	],
	IMAGE: [
		'https://*.conclavis.app',
		'https://i.ytimg.com',
		'https://*.youtube.com',
		'https://conclavisusercontent.com',
		'https://conclavisstatic.com',
		'https://*.conclavis.media',
		'https://conclavis.media',
	],
	MEDIA: [
		'https://*.conclavis.app',
		'https://*.youtube.com',
		'https://conclavisusercontent.com',
		'https://conclavisstatic.com',
		'https://*.conclavis.media',
		'https://conclavis.media',
	],
	SCRIPT: [
		'https://*.conclavis.app',
		'https://hcaptcha.com',
		'https://*.hcaptcha.com',
		'https://challenges.cloudflare.com',
		'https://conclavisstatic.com',
	],
	STYLE: [
		'https://*.conclavis.app',
		'https://hcaptcha.com',
		'https://*.hcaptcha.com',
		'https://challenges.cloudflare.com',
		'https://conclavisstatic.com',
	],
	FONT: ['https://*.conclavis.app', 'https://conclavisstatic.com'],
	CONNECT: [
		'https://*.conclavis.app',
		'wss://*.conclavis.app',
		'https://*.conclavis.media',
		'wss://*.conclavis.media',
		'https://hcaptcha.com',
		'https://*.hcaptcha.com',
		'https://challenges.cloudflare.com',
		'https://*.conclavis.workers.dev',
		'https://conclavisusercontent.com',
		'https://conclavisstatic.com',
		'https://conclavis.media',
		'http://127.0.0.1:21863',
		'http://127.0.0.1:21864',
	],
	WORKER: ['https://*.conclavis.app', 'https://conclavisstatic.com', 'blob:'],
	MANIFEST: ['https://*.conclavis.app'],
} as const;

export interface CSPOptions {
	defaultSrc?: ReadonlyArray<string>;
	scriptSrc?: ReadonlyArray<string>;
	styleSrc?: ReadonlyArray<string>;
	imgSrc?: ReadonlyArray<string>;
	mediaSrc?: ReadonlyArray<string>;
	fontSrc?: ReadonlyArray<string>;
	connectSrc?: ReadonlyArray<string>;
	frameSrc?: ReadonlyArray<string>;
	workerSrc?: ReadonlyArray<string>;
	manifestSrc?: ReadonlyArray<string>;
	reportUri?: string;
}

export interface SentryCSPConfig {
	sentryDsn: string;
}

export function generateNonce(): string {
	return randomBytes(16).toString('hex');
}

export function buildSentryReportURI(config: SentryCSPConfig): string {
	const sentry = parseSentryDSN(config.sentryDsn);
	if (!sentry) {
		return '';
	}

	let uri = `${sentry.targetUrl}${sentry.pathPrefix}/api/${sentry.projectId}/security/?sentry_version=7`;

	if (sentry.publicKey) {
		uri += `&sentry_key=${sentry.publicKey}`;
	}

	return uri;
}

export function buildCSP(nonce: string, options?: CSPOptions): string {
	const defaultSrc = ["'self'", ...(options?.defaultSrc ?? [])];
	const scriptSrc = ["'self'", `'nonce-${nonce}'`, "'wasm-unsafe-eval'", ...(options?.scriptSrc ?? [])];
	const styleSrc = ["'self'", "'unsafe-inline'", ...(options?.styleSrc ?? [])];
	const imgSrc = ["'self'", 'blob:', 'data:', ...(options?.imgSrc ?? [])];
	const mediaSrc = ["'self'", 'blob:', ...(options?.mediaSrc ?? [])];
	const fontSrc = ["'self'", 'data:', ...(options?.fontSrc ?? [])];
	const connectSrc = ["'self'", 'data:', ...(options?.connectSrc ?? [])];
	const frameSrc = ["'self'", ...(options?.frameSrc ?? [])];
	const workerSrc = ["'self'", 'blob:', ...(options?.workerSrc ?? [])];
	const manifestSrc = ["'self'", ...(options?.manifestSrc ?? [])];

	const directives = [
		`default-src ${defaultSrc.join(' ')}`,
		`script-src ${scriptSrc.join(' ')}`,
		`style-src ${styleSrc.join(' ')}`,
		`img-src ${imgSrc.join(' ')}`,
		`media-src ${mediaSrc.join(' ')}`,
		`font-src ${fontSrc.join(' ')}`,
		`connect-src ${connectSrc.join(' ')}`,
		`frame-src ${frameSrc.join(' ')}`,
		`worker-src ${workerSrc.join(' ')}`,
		`manifest-src ${manifestSrc.join(' ')}`,
		"object-src 'none'",
		"base-uri 'self'",
		"frame-ancestors 'none'",
	];

	if (options?.reportUri) {
		directives.push(`report-uri ${options.reportUri}`);
	}

	return directives.join('; ');
}

export function buildConclavisCSPOptions(config: SentryCSPConfig): CSPOptions {
	const reportURI = buildSentryReportURI(config);
	const sentry = parseSentryDSN(config.sentryDsn);
	const connectSrc: Array<string> = [...CSP_HOSTS.CONNECT];
	if (sentry) {
		connectSrc.push(sentry.targetUrl);
	}

	return {
		scriptSrc: [...CSP_HOSTS.SCRIPT],
		styleSrc: [...CSP_HOSTS.STYLE],
		imgSrc: [...CSP_HOSTS.IMAGE],
		mediaSrc: [...CSP_HOSTS.MEDIA],
		fontSrc: [...CSP_HOSTS.FONT],
		connectSrc: Array.from(new Set(connectSrc)),
		frameSrc: [...CSP_HOSTS.FRAME],
		workerSrc: [...CSP_HOSTS.WORKER],
		manifestSrc: [...CSP_HOSTS.MANIFEST],
		reportUri: reportURI || undefined,
	};
}

export function buildConclavisCSP(nonce: string, config: SentryCSPConfig): string {
	return buildCSP(nonce, buildConclavisCSPOptions(config));
}
