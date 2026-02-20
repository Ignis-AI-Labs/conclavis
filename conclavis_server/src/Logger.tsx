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

import {createLogger, type Logger as ConclavisLogger} from '@conclavis/logger/src/Logger';

let _logger: ConclavisLogger | null = null;

export interface LoggerInitOptions {
	environment: string;
}

export function initializeLogger(options: LoggerInitOptions): ConclavisLogger {
	if (_logger !== null) {
		return _logger;
	}
	_logger = createLogger('conclavis-server', {environment: options.environment});
	return _logger;
}

export function getLogger(): ConclavisLogger {
	if (_logger === null) {
		throw new Error('Logger has not been initialized. Call initializeLogger() first.');
	}
	return _logger;
}

export const Logger: ConclavisLogger = new Proxy({} as ConclavisLogger, {
	get(_target, prop: keyof ConclavisLogger | symbol) {
		if (_logger === null) {
			throw new Error('Logger has not been initialized. Call initializeLogger() first.');
		}
		const value = _logger[prop as keyof ConclavisLogger];
		if (typeof value === 'function') {
			return value.bind(_logger);
		}
		return value;
	},
	set() {
		throw new Error('Cannot modify Logger directly. Use initializeLogger() instead.');
	},
});

export type Logger = ConclavisLogger;

export function createComponentLogger(component: string): ConclavisLogger {
	return getLogger().child({component});
}
