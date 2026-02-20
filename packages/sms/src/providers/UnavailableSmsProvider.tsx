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

import {SmsVerificationUnavailableError} from '@conclavis/errors/src/domains/auth/SmsVerificationUnavailableError';
import type {ISmsProvider} from '@conclavis/sms/src/providers/ISmsProvider';

export class UnavailableSmsProvider implements ISmsProvider {
	async startVerification(_phone: string): Promise<void> {
		return;
	}

	async checkVerification(_phone: string, _code: string): Promise<boolean> {
		throw new SmsVerificationUnavailableError();
	}
}
