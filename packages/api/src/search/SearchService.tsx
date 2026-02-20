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

import {createChannelID, createGuildID, type UserID} from '@conclavis/api/src/BrandedTypes';
import type {IChannelRepository} from '@conclavis/api/src/channel/IChannelRepository';
import type {ChannelService} from '@conclavis/api/src/channel/services/ChannelService';
import type {GuildService} from '@conclavis/api/src/guild/services/GuildService';
import type {IMediaService} from '@conclavis/api/src/infrastructure/IMediaService';
import {getMetricsService} from '@conclavis/api/src/infrastructure/MetricsService';
import type {UserCacheService} from '@conclavis/api/src/infrastructure/UserCacheService';
import type {RequestCache} from '@conclavis/api/src/middleware/RequestCacheMiddleware';
import {GlobalSearchService} from '@conclavis/api/src/search/GlobalSearchService';
import type {IUserRepository} from '@conclavis/api/src/user/IUserRepository';
import {ValidationErrorCodes} from '@conclavis/constants/src/ValidationErrorCodes';
import {InputValidationError} from '@conclavis/errors/src/domains/core/InputValidationError';
import type {GlobalSearchMessagesRequest} from '@conclavis/schema/src/domains/message/MessageRequestSchemas';
import type {MessageSearchResponse} from '@conclavis/schema/src/domains/message/MessageResponseSchemas';
import type {IWorkerService} from '@conclavis/worker/src/contracts/IWorkerService';

export class SearchService {
	private readonly globalSearch: GlobalSearchService;
	private readonly channelService: ChannelService;
	private readonly guildService: GuildService;

	constructor(params: {
		channelRepository: IChannelRepository;
		channelService: ChannelService;
		guildService: GuildService;
		userRepository: IUserRepository;
		userCacheService: UserCacheService;
		mediaService: IMediaService;
		workerService: IWorkerService;
	}) {
		this.channelService = params.channelService;
		this.guildService = params.guildService;
		this.globalSearch = new GlobalSearchService(
			params.channelRepository,
			params.channelService,
			params.guildService,
			params.userRepository,
			params.userCacheService,
			params.mediaService,
			params.workerService,
		);
	}

	async searchMessages(params: {
		userId: UserID;
		requestCache: RequestCache;
		data: GlobalSearchMessagesRequest;
	}): Promise<MessageSearchResponse> {
		const startTime = Date.now();
		const {userId, requestCache, data} = params;
		const {channel_id, channel_ids, context_channel_id, context_guild_id, ...searchParams} = data;
		const contextChannelId = context_channel_id ? createChannelID(context_channel_id) : null;
		const contextGuildId = context_guild_id ? createGuildID(context_guild_id) : null;
		const channelIds = channel_ids?.map((id) => createChannelID(id)) ?? [];
		const scope = searchParams.scope ?? 'current';

		let result: MessageSearchResponse;
		switch (scope) {
			case 'all_guilds':
				result = await this.guildService.searchAllGuilds({
					userId,
					channelIds,
					searchParams,
					requestCache,
				});
				break;
			case 'all_dms':
			case 'open_dms':
				result = await this.globalSearch.searchAcrossDms({
					userId,
					scope,
					searchParams,
					requestCache,
					includeChannelId: contextChannelId,
					requestedChannelIds: channelIds,
				});
				break;
			case 'all':
				result = await this.globalSearch.searchAcrossGuildsAndDms({
					userId,
					dmScope: 'all_dms',
					searchParams,
					requestCache,
					includeChannelId: contextChannelId,
					requestedChannelIds: channelIds,
				});
				break;
			case 'open_dms_and_all_guilds':
				result = await this.globalSearch.searchAcrossGuildsAndDms({
					userId,
					dmScope: 'open_dms',
					searchParams,
					requestCache,
					includeChannelId: contextChannelId,
					requestedChannelIds: channelIds,
				});
				break;
			default:
				if (contextGuildId) {
					result = await this.guildService.searchMessages({
						userId,
						guildId: contextGuildId,
						channelIds,
						searchParams,
						requestCache,
					});
				} else if (contextChannelId) {
					result = await this.channelService.searchMessages({
						userId,
						channelId: contextChannelId,
						searchParams,
						requestCache,
					});
				} else {
					throw InputValidationError.fromCode('context', ValidationErrorCodes.CONTEXT_CHANNEL_OR_GUILD_ID_REQUIRED);
				}
				break;
		}

		const durationMs = Date.now() - startTime;
		const resultCount = 'messages' in result ? result.messages.length : 0;

		getMetricsService().counter({
			name: 'conclavis.search.messages',
			dimensions: {
				result_count: resultCount.toString(),
			},
		});

		getMetricsService().histogram({
			name: 'conclavis.search.latency',
			valueMs: durationMs,
			dimensions: {
				search_type: scope,
			},
		});

		return result;
	}
}
