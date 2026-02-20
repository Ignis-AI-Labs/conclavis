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

/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */

import {ApiClient, type ApiResult} from '@conclavis/admin/src/api/Client';
import type {Session} from '@conclavis/admin/src/types/App';
import type {AdminConfig as Config} from '@conclavis/admin/src/types/Config';
import type {CodesResponse} from '@conclavis/schema/src/domains/admin/AdminSchemas';
import type {z} from 'zod';

type CodesResponseType = z.infer<typeof CodesResponse>;

export async function generateGiftCodes(
	config: Config,
	session: Session,
	count: number,
	product_type: string,
): Promise<ApiResult<Array<string>>> {
	const client = new ApiClient(config, session);
	const result = await client.post<CodesResponseType>('/admin/codes/gift', {count, product_type});
	if (result.ok) {
		return {ok: true, data: result.data.codes};
	}
	return result;
}
