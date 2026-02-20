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

import {AdminApiKeyAdminController} from '@conclavis/api/src/admin/controllers/AdminApiKeyAdminController';
import {ArchiveAdminController} from '@conclavis/api/src/admin/controllers/ArchiveAdminController';
import {AssetAdminController} from '@conclavis/api/src/admin/controllers/AssetAdminController';
import {AuditLogAdminController} from '@conclavis/api/src/admin/controllers/AuditLogAdminController';
import {BanAdminController} from '@conclavis/api/src/admin/controllers/BanAdminController';
import {BulkAdminController} from '@conclavis/api/src/admin/controllers/BulkAdminController';
import {ChildSafetyAdminController} from '@conclavis/api/src/admin/controllers/ChildSafetyAdminController';
import {CodesAdminController} from '@conclavis/api/src/admin/controllers/CodesAdminController';
import {DiscoveryAdminController} from '@conclavis/api/src/admin/controllers/DiscoveryAdminController';
import {GatewayAdminController} from '@conclavis/api/src/admin/controllers/GatewayAdminController';
import {GuildAdminController} from '@conclavis/api/src/admin/controllers/GuildAdminController';
import {InstanceConfigAdminController} from '@conclavis/api/src/admin/controllers/InstanceConfigAdminController';
import {LimitConfigAdminController} from '@conclavis/api/src/admin/controllers/LimitConfigAdminController';
import {MessageAdminController} from '@conclavis/api/src/admin/controllers/MessageAdminController';
import {ReportAdminController} from '@conclavis/api/src/admin/controllers/ReportAdminController';
import {SearchAdminController} from '@conclavis/api/src/admin/controllers/SearchAdminController';
import {SnowflakeReservationAdminController} from '@conclavis/api/src/admin/controllers/SnowflakeReservationAdminController';
import {SystemDmAdminController} from '@conclavis/api/src/admin/controllers/SystemDmAdminController';
import {UserAdminController} from '@conclavis/api/src/admin/controllers/UserAdminController';
import {VisionarySlotAdminController} from '@conclavis/api/src/admin/controllers/VisionarySlotAdminController';
import {VoiceAdminController} from '@conclavis/api/src/admin/controllers/VoiceAdminController';
import type {HonoApp} from '@conclavis/api/src/types/HonoEnv';

export function registerAdminControllers(app: HonoApp) {
	AdminApiKeyAdminController(app);
	UserAdminController(app);
	CodesAdminController(app);
	GuildAdminController(app);
	AssetAdminController(app);
	BanAdminController(app);
	InstanceConfigAdminController(app);
	LimitConfigAdminController(app);
	SnowflakeReservationAdminController(app);
	MessageAdminController(app);
	BulkAdminController(app);
	AuditLogAdminController(app);
	ArchiveAdminController(app);
	ReportAdminController(app);
	ChildSafetyAdminController(app);
	VoiceAdminController(app);
	GatewayAdminController(app);
	SearchAdminController(app);
	DiscoveryAdminController(app);
	VisionarySlotAdminController(app);
	SystemDmAdminController(app);
}
