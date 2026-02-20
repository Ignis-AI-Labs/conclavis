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

export interface KVRequiredErrorOptions {
	serviceName: string;

	configPath: string;

	conclavisServerHint?: string;
}

export function throwKVRequiredError(options: KVRequiredErrorOptions): never {
	const {serviceName, configPath, conclavisServerHint} = options;

	const message =
		`${serviceName} running in standalone mode requires KV-backed rate limiting. ` +
		`${configPath} is not set. ` +
		`Standalone services MUST have internal.kv configured for distributed rate limiting.`;

	const hint = conclavisServerHint
		? `If running in conclavis_server mode, ensure ${conclavisServerHint}.`
		: `If running in conclavis_server mode, ensure setInjectedKVProvider() is called before service initialization.`;

	throw new Error(`${message} ${hint}`);
}
