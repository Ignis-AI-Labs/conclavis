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

import {createDockerEnginePassthroughHandlers} from '@conclavis/api/src/test/msw/handlers/DockerEngineHandlers';
import {createMeilisearchPassthroughHandlers} from '@conclavis/api/src/test/msw/handlers/MeilisearchHandlers';
import {createNcmecHandlers} from '@conclavis/api/src/test/msw/handlers/NcmecHandlers';
import {createPwnedPasswordsRangeHandler} from '@conclavis/api/src/test/msw/handlers/PwnedPasswordsHandlers';
import {setupServer} from 'msw/node';

export const server = setupServer(
	...createDockerEnginePassthroughHandlers(),
	...createMeilisearchPassthroughHandlers(),
	createPwnedPasswordsRangeHandler(),
	...createNcmecHandlers(),
);
