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

import {registerAdminControllers} from '@conclavis/api/src/admin/controllers';
import {AuthController} from '@conclavis/api/src/auth/AuthController';
import {BlueskyOAuthController} from '@conclavis/api/src/bluesky/BlueskyOAuthController';
import {ChannelController} from '@conclavis/api/src/channel/ChannelController';
import type {APIConfig} from '@conclavis/api/src/config/APIConfig';
import {ConnectionController} from '@conclavis/api/src/connection/ConnectionController';
import {DonationController} from '@conclavis/api/src/donation/DonationController';
import {DownloadController} from '@conclavis/api/src/download/DownloadController';
import {FavoriteMemeController} from '@conclavis/api/src/favorite_meme/FavoriteMemeController';
import {GatewayController} from '@conclavis/api/src/gateway/GatewayController';
import {GuildController} from '@conclavis/api/src/guild/GuildController';
import {InstanceController} from '@conclavis/api/src/instance/InstanceController';
import {InviteController} from '@conclavis/api/src/invite/InviteController';
import {KlipyController} from '@conclavis/api/src/klipy/KlipyController';
import {OAuth2ApplicationsController} from '@conclavis/api/src/oauth/OAuth2ApplicationsController';
import {OAuth2Controller} from '@conclavis/api/src/oauth/OAuth2Controller';
import {registerPackControllers} from '@conclavis/api/src/pack/controllers';
import {ReadStateController} from '@conclavis/api/src/read_state/ReadStateController';
import {ReportController} from '@conclavis/api/src/report/ReportController';
import {SearchController} from '@conclavis/api/src/search/controllers/SearchController';
import {StripeController} from '@conclavis/api/src/stripe/StripeController';
import {TenorController} from '@conclavis/api/src/tenor/TenorController';
import {TestHarnessController} from '@conclavis/api/src/test/TestHarnessController';
import {ThemeController} from '@conclavis/api/src/theme/ThemeController';
import type {HonoApp} from '@conclavis/api/src/types/HonoEnv';
import {UserController} from '@conclavis/api/src/user/controllers/UserController';
import {WebhookController} from '@conclavis/api/src/webhook/WebhookController';

export function registerControllers(routes: HonoApp, config: APIConfig): void {
	GatewayController(routes);
	registerAdminControllers(routes);
	AuthController(routes);
	ChannelController(routes);
	ConnectionController(routes);
	BlueskyOAuthController(routes);
	InstanceController(routes);
	DownloadController(routes);
	FavoriteMemeController(routes);
	InviteController(routes);
	registerPackControllers(routes);
	ReadStateController(routes);
	ReportController(routes);
	GuildController(routes);
	SearchController(routes);
	KlipyController(routes);
	TenorController(routes);
	ThemeController(routes);

	if (config.dev.testModeEnabled || config.nodeEnv === 'development') {
		TestHarnessController(routes);
	}

	UserController(routes);
	WebhookController(routes);
	OAuth2Controller(routes);
	OAuth2ApplicationsController(routes);

	if (!config.instance.selfHosted) {
		DonationController(routes);
		StripeController(routes);
	}
}
