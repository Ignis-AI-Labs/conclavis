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

import type {IGuildContentRepository} from '@conclavis/api/src/guild/repositories/IGuildContentRepository';
import type {IGuildDataRepository} from '@conclavis/api/src/guild/repositories/IGuildDataRepository';
import type {IGuildMemberRepository} from '@conclavis/api/src/guild/repositories/IGuildMemberRepository';
import type {IGuildModerationRepository} from '@conclavis/api/src/guild/repositories/IGuildModerationRepository';
import type {IGuildRoleRepository} from '@conclavis/api/src/guild/repositories/IGuildRoleRepository';

export interface IGuildRepositoryAggregate
	extends IGuildDataRepository,
		IGuildMemberRepository,
		IGuildRoleRepository,
		IGuildModerationRepository,
		IGuildContentRepository {}
