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

import applicationProcessDeletion from '@conclavis/api/src/worker/tasks/ApplicationProcessDeletion';
import batchGuildAuditLogMessageDeletes from '@conclavis/api/src/worker/tasks/BatchGuildAuditLogMessageDeletes';
import bulkDeleteUserMessages from '@conclavis/api/src/worker/tasks/BulkDeleteUserMessages';
// import cleanupCsamEvidence from '@conclavis/api/src/worker/tasks/CleanupCsamEvidence';
// import csamScanConsumer from '@conclavis/api/src/worker/tasks/CsamScanConsumerWorker';
import deleteUserMessagesInGuildByTime from '@conclavis/api/src/worker/tasks/DeleteUserMessagesInGuildByTime';
import expireAttachments from '@conclavis/api/src/worker/tasks/ExpireAttachments';
import extractEmbeds from '@conclavis/api/src/worker/tasks/ExtractEmbeds';
import handleMentions from '@conclavis/api/src/worker/tasks/HandleMentions';
import harvestGuildData from '@conclavis/api/src/worker/tasks/HarvestGuildData';
import harvestUserData from '@conclavis/api/src/worker/tasks/HarvestUserData';
import indexChannelMessages from '@conclavis/api/src/worker/tasks/IndexChannelMessages';
import indexGuildMembers from '@conclavis/api/src/worker/tasks/IndexGuildMembers';
import messageShred from '@conclavis/api/src/worker/tasks/MessageShred';
import processAssetDeletionQueue from '@conclavis/api/src/worker/tasks/ProcessAssetDeletionQueue';
import processCloudflarePurgeQueue from '@conclavis/api/src/worker/tasks/ProcessCloudflarePurgeQueue';
import processInactivityDeletions from '@conclavis/api/src/worker/tasks/ProcessInactivityDeletions';
import processPendingBulkMessageDeletions from '@conclavis/api/src/worker/tasks/ProcessPendingBulkMessageDeletions';
import refreshSearchIndex from '@conclavis/api/src/worker/tasks/RefreshSearchIndex';
import revalidateUserConnections from '@conclavis/api/src/worker/tasks/RevalidateUserConnections';
import {sendScheduledMessage} from '@conclavis/api/src/worker/tasks/SendScheduledMessage';
import {sendSystemDm} from '@conclavis/api/src/worker/tasks/SendSystemDm';
import syncDiscoveryIndex from '@conclavis/api/src/worker/tasks/SyncDiscoveryIndex';
import userProcessPendingDeletion from '@conclavis/api/src/worker/tasks/UserProcessPendingDeletion';
import userProcessPendingDeletions from '@conclavis/api/src/worker/tasks/UserProcessPendingDeletions';
import type {WorkerTaskHandler} from '@conclavis/worker/src/contracts/WorkerTask';

export const workerTasks: Record<string, WorkerTaskHandler> = {
	applicationProcessDeletion,
	batchGuildAuditLogMessageDeletes,
	bulkDeleteUserMessages,
	// csamScanConsumer,
	deleteUserMessagesInGuildByTime,
	expireAttachments,
	extractEmbeds,
	handleMentions,
	harvestGuildData,
	harvestUserData,
	indexChannelMessages,
	indexGuildMembers,
	messageShred,
	processAssetDeletionQueue,
	// cleanupCsamEvidence,
	processCloudflarePurgeQueue,
	processInactivityDeletions,
	processPendingBulkMessageDeletions,
	refreshSearchIndex,
	revalidateUserConnections,
	sendScheduledMessage,
	sendSystemDm,
	syncDiscoveryIndex,
	userProcessPendingDeletion,
	userProcessPendingDeletions,
};
