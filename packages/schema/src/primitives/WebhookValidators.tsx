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

import {createInt32EnumType, withOpenApiType} from '@conclavis/schema/src/primitives/SchemaPrimitives';

export const WebhookTypeSchema = withOpenApiType(
	createInt32EnumType(
		[
			[1, 'INCOMING', 'Incoming webhook'],
			[2, 'CHANNEL_FOLLOWER', 'Channel follower webhook'],
		],
		'The type of webhook',
		'WebhookType',
	),
	'WebhookType',
);
