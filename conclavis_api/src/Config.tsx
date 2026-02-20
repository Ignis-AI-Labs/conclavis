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

import {buildAPIConfigFromMaster} from '@conclavis/api/src/Config';
import type {APIConfig} from '@conclavis/api/src/config/APIConfig';
import {loadConfig} from '@conclavis/config/src/ConfigLoader';
import type {SentryConfig, TelemetryConfig} from '@conclavis/config/src/MasterZodSchema';

const master = await loadConfig();

const apiConfig = buildAPIConfigFromMaster(master);

export interface ExtendedAPIConfig extends APIConfig {
	env: string;
	telemetry: TelemetryConfig;
	sentry: SentryConfig;
}

export const Config: ExtendedAPIConfig = {
	env: master.env,
	...apiConfig,
	telemetry: master.telemetry,
	sentry: master.sentry,
};

export type Config = typeof Config;
