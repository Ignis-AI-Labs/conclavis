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
import type {SentryConfig, TelemetryConfig} from '@conclavis/config/src/MasterZodSchema';
import type {MetricsCollector} from '@conclavis/hono_types/src/MetricsTypes';
import type {TracingOptions} from '@conclavis/hono_types/src/TracingTypes';
import type {Logger} from '@conclavis/logger/src/Logger';
import type {MiddlewareHandler} from 'hono';

export interface AppProxyConfig {
	env: string;
	port: number;
	static_cdn_endpoint: string;
	assets_dir: string;
	telemetry: TelemetryConfig;
	sentry: SentryConfig;
}

export interface AppProxyContext {
	config: AppProxyConfig;
	logger: Logger;
}

export interface AppProxyHonoEnv {
	Variables: AppProxyContext;
}

export type AppProxyMiddleware = MiddlewareHandler<AppProxyHonoEnv>;

export interface CreateAppProxyAppOptions {
	config: AppProxyConfig;
	logger: Logger;
	metricsCollector?: MetricsCollector;
	tracing?: TracingOptions;
	customMiddleware?: Array<AppProxyMiddleware>;
	assetsPath?: string;
	staticCDNEndpoint?: string;
	staticDir?: string;
	cspDirectives?: CSPOptions;
}
