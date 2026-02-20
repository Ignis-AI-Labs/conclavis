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
import {createAdminApp} from '@conclavis/admin/src/App';
import {createServiceTelemetry} from '@conclavis/hono/src/middleware/TelemetryAdapters';
import {createServer, setupGracefulShutdown} from '@conclavis/hono/src/Server';

const telemetry = createServiceTelemetry({
	serviceName: 'conclavis-admin',
	skipPaths: ['/_health', '/robots.txt', '/static'],
});

const {app, shutdown} = createAdminApp({
	config: Config,
	logger: Logger,
	assetVersion: Config.buildTimestamp || Date.now().toString(),
	metricsCollector: telemetry.metricsCollector,
	tracing: telemetry.tracing,
});

const port = Config.port;
Logger.info({port}, `Starting Conclavis Admin on port ${port}`);

const server = createServer(app, {port});

setupGracefulShutdown(
	async () => {
		shutdown();
		await shutdownInstrumentation();
		await new Promise<void>((resolve) => {
			server.close(() => resolve());
		});
	},
	{logger: Logger},
);
