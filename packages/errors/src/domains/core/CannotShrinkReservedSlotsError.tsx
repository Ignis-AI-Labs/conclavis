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

import {APIErrorCodes} from '@conclavis/constants/src/ApiErrorCodes';
import {BadRequestError} from '@conclavis/errors/src/domains/core/BadRequestError';

export class CannotShrinkReservedSlotsError extends BadRequestError {
	constructor(reservedSlotIndices: Array<number>) {
		super({
			code: APIErrorCodes.CANNOT_SHRINK_RESERVED_SLOTS,
			messageVariables: {
				count: reservedSlotIndices.length,
				indices: reservedSlotIndices.join(', '),
			},
		});
	}
}
