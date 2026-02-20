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

import type {APIErrorCode} from '@conclavis/constants/src/ApiErrorCodes';
import {APIErrorCodes} from '@conclavis/constants/src/ApiErrorCodes';
import {ConclavisError, type ConclavisErrorData} from '@conclavis/errors/src/ConclavisError';

export class MethodNotAllowedError extends ConclavisError {
	constructor({
		code = APIErrorCodes.METHOD_NOT_ALLOWED,
		message,
		data,
		headers,
		messageVariables,
	}: {
		code?: APIErrorCode;
		message?: string;
		data?: ConclavisErrorData;
		headers?: Record<string, string>;
		messageVariables?: Record<string, unknown>;
	} = {}) {
		super({code, message, status: 405, data, headers, messageVariables});
	}
}
