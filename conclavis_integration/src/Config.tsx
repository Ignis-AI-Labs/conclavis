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

export const Config = {
	apiUrl: process.env.CONCLAVIS_API_URL ?? 'http://localhost:18088/api/v1',
	gatewayUrl: process.env.CONCLAVIS_GATEWAY_URL ?? 'ws://localhost:18088/gateway',
	webAppOrigin: process.env.CONCLAVIS_WEBAPP_ORIGIN ?? 'http://localhost:5173',
	testToken: process.env.CONCLAVIS_TEST_TOKEN ?? '',
};
