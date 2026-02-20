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

import type {ChannelID, UserID} from '@conclavis/api/src/BrandedTypes';
import type {IChannelRepository} from '@conclavis/api/src/channel/IChannelRepository';
import type {GroupDmUpdateService} from '@conclavis/api/src/channel/services/channel_data/GroupDmUpdateService';
import {GroupDmOperationsService} from '@conclavis/api/src/channel/services/group_dm/GroupDmOperationsService';
import type {MessagePersistenceService} from '@conclavis/api/src/channel/services/message/MessagePersistenceService';
import type {IGuildRepositoryAggregate} from '@conclavis/api/src/guild/repositories/IGuildRepositoryAggregate';
import type {IGatewayService} from '@conclavis/api/src/infrastructure/IGatewayService';
import type {IMediaService} from '@conclavis/api/src/infrastructure/IMediaService';
import type {SnowflakeService} from '@conclavis/api/src/infrastructure/SnowflakeService';
import type {UserCacheService} from '@conclavis/api/src/infrastructure/UserCacheService';
import type {LimitConfigService} from '@conclavis/api/src/limits/LimitConfigService';
import type {RequestCache} from '@conclavis/api/src/middleware/RequestCacheMiddleware';
import type {Channel} from '@conclavis/api/src/models/Channel';
import type {IUserRepository} from '@conclavis/api/src/user/IUserRepository';

export class GroupDmService {
	private operationsService: GroupDmOperationsService;

	constructor(
		channelRepository: IChannelRepository,
		userRepository: IUserRepository,
		guildRepository: IGuildRepositoryAggregate,
		userCacheService: UserCacheService,
		gatewayService: IGatewayService,
		mediaService: IMediaService,
		snowflakeService: SnowflakeService,
		groupDmUpdateService: GroupDmUpdateService,
		messagePersistenceService: MessagePersistenceService,
		limitConfigService: LimitConfigService,
	) {
		this.operationsService = new GroupDmOperationsService(
			channelRepository,
			userRepository,
			guildRepository,
			userCacheService,
			gatewayService,
			mediaService,
			snowflakeService,
			groupDmUpdateService,
			messagePersistenceService,
			limitConfigService,
		);
	}

	async addRecipientToChannel(params: {
		userId: UserID;
		channelId: ChannelID;
		recipientId: UserID;
		requestCache: RequestCache;
	}): Promise<Channel> {
		return this.operationsService.addRecipientToChannel(params);
	}

	async addRecipientViaInvite(params: {
		channelId: ChannelID;
		recipientId: UserID;
		inviterId?: UserID | null;
		requestCache: RequestCache;
	}): Promise<Channel> {
		return this.operationsService.addRecipientViaInvite(params);
	}

	async removeRecipientFromChannel(params: {
		userId: UserID;
		channelId: ChannelID;
		recipientId: UserID;
		requestCache: RequestCache;
		silent?: boolean;
	}): Promise<void> {
		return this.operationsService.removeRecipientFromChannel(params);
	}

	async updateGroupDmChannel(params: {
		userId: UserID;
		channelId: ChannelID;
		name?: string;
		icon?: string | null;
		ownerId?: UserID;
		nicks?: Record<string, string | null> | null;
		requestCache: RequestCache;
	}): Promise<Channel> {
		return this.operationsService.updateGroupDmChannel(params);
	}
}
