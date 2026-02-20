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

import type {CSPOptions} from '@conclavis/app_proxy/src/app_server/utils/CSP';
import type {MetricsCollector} from '@conclavis/hono_types/src/MetricsTypes';
import type {TracingOptions} from '@conclavis/hono_types/src/TracingTypes';
import type {Logger} from '@conclavis/logger/src/Logger';
import type {Hono} from 'hono';

export interface AppTelemetryOptions {
	metricsCollector?: MetricsCollector;
	tracing?: TracingOptions;
}

export interface AppServerOptions {
	staticDir: string;
	assetVersion?: string;
	cspDirectives?: CSPOptions;
	logger: Logger;
	telemetry?: AppTelemetryOptions;
	env?: string;
	captureException?: (error: Error, context?: Record<string, unknown>) => void;
}

export interface AppServerResult {
	app: Hono<HonoEnv>;
	shutdown: () => void;
}

export interface HonoEnv {
	Variables: Record<string, unknown>;
}
