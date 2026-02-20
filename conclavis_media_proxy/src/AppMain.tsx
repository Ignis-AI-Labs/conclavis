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

import {Config} from '@app/Config';
import {shutdownInstrumentation} from '@app/Instrument';
import {Logger} from '@app/Logger';
import {createMetrics} from '@app/Metrics';
import {createTracing} from '@app/Tracing';
import {createServiceTelemetry} from '@conclavis/hono/src/middleware/TelemetryAdapters';
import {createServer, setupGracefulShutdown} from '@conclavis/hono/src/Server';
import {createMediaProxyApp} from '@conclavis/media_proxy/src/App';
import type {MetricsInterface} from '@conclavis/media_proxy/src/types/Metrics';
import type {TracingInterface} from '@conclavis/media_proxy/src/types/Tracing';
import {createRateLimitService, type RateLimitService} from '@conclavis/rate_limit/src/RateLimitService';
import {isTelemetryActive} from '@conclavis/telemetry/src/Telemetry';

const metrics: MetricsInterface = createMetrics();

const tracing: TracingInterface = createTracing();

let rateLimitService: RateLimitService | null = null;
rateLimitService = createRateLimitService(null);

const requestTelemetry = createServiceTelemetry({
	serviceName: 'conclavis-media-proxy',
	skipPaths: ['/_health', '/internal/telemetry'],
});

const {app, shutdown} = await createMediaProxyApp({
	config: {
		nodeEnv: Config.env,
		secretKey: Config.mediaProxy.secretKey,
		requireCloudflareEdge: Config.mediaProxy.requireCloudflareEdge,
		staticMode: Config.mediaProxy.staticMode,
		s3: {
			endpoint: Config.aws.s3Endpoint,
			region: Config.aws.s3Region,
			accessKeyId: Config.aws.accessKeyId,
			secretAccessKey: Config.aws.secretAccessKey,
			bucketCdn: Config.aws.s3BucketCdn,
			bucketUploads: Config.aws.s3BucketUploads,
			bucketStatic: Config.aws.s3BucketStatic,
		},
	},
	logger: Logger,
	metrics,
	tracing,
	requestMetricsCollector: requestTelemetry.metricsCollector,
	requestTracing: requestTelemetry.tracing,
	rateLimitService,
	rateLimitConfig:
		Config.rateLimit?.limit != null && Config.rateLimit.window_ms != null
			? {
					enabled: true,
					maxAttempts: Config.rateLimit.limit,
					windowMs: Config.rateLimit.window_ms,
					skipPaths: ['/_health'],
				}
			: null,
	onTelemetryRequest: async () => ({
		telemetry_enabled: isTelemetryActive(),
		service: 'conclavis_media_proxy',
		timestamp: new Date().toISOString(),
	}),
});

const server = createServer(app, {port: Config.server.port});

Logger.info({port: Config.server.port}, `Starting Conclavis Media Proxy on port ${Config.server.port}`);

setupGracefulShutdown(
	async () => {
		await shutdown();
		await shutdownInstrumentation();
		await new Promise<void>((resolve) => {
			server.close(() => resolve());
		});
	},
	{logger: Logger},
);
