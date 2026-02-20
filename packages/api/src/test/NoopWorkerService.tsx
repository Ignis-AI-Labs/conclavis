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

import type {IWorkerService} from '@conclavis/worker/src/contracts/IWorkerService';

export class NoopWorkerService implements IWorkerService {
	async addJob(): Promise<void> {}

	async cancelJob(_jobId: string): Promise<boolean> {
		return false;
	}

	async retryDeadLetterJob(_jobId: string): Promise<boolean> {
		return false;
	}
}
