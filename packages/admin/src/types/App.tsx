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

import type {AdminConfig} from '@conclavis/admin/src/types/Config';
import type {Flash} from '@conclavis/hono/src/Flash';
import type {UserAdminResponse} from '@conclavis/schema/src/domains/admin/AdminUserSchemas';
import type {Context as HonoContext} from 'hono';

export interface Session {
	userId: string;
	accessToken: string;
	createdAt: number;
}

export interface AppVariables {
	config: AdminConfig;
	session?: Session;
	currentAdmin?: UserAdminResponse;
	flash?: Flash;
	assetVersion: string;
	selfHostedOverride?: boolean;
}

export type AppContext = HonoContext<{Variables: AppVariables}>;
