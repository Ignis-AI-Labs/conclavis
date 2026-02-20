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

import type {ChannelID, MessageID, UserID} from '@conclavis/api/src/BrandedTypes';
import type {AuthenticatedChannel} from '@conclavis/api/src/channel/services/AuthenticatedChannel';
import {MessageInteractionBase} from '@conclavis/api/src/channel/services/interaction/MessageInteractionBase';
import type {IGatewayService} from '@conclavis/api/src/infrastructure/IGatewayService';
import type {Channel} from '@conclavis/api/src/models/Channel';
import type {ReadStateService} from '@conclavis/api/src/read_state/ReadStateService';
import {GuildOperations} from '@conclavis/constants/src/GuildConstants';

export class MessageReadStateService extends MessageInteractionBase {
	constructor(
		gatewayService: IGatewayService,
		private readStateService: ReadStateService,
	) {
		super(gatewayService);
	}

	async startTyping({authChannel, userId}: {authChannel: AuthenticatedChannel; userId: UserID}): Promise<void> {
		const {channel, guild} = authChannel;
		this.ensureTextChannel(channel);

		if (this.isOperationDisabled(guild, GuildOperations.TYPING_EVENTS)) {
			return;
		}

		await this.dispatchTypingStart({channel, userId});
	}

	async ackMessage({
		userId,
		channelId,
		messageId,
		mentionCount,
		manual,
	}: {
		userId: UserID;
		channelId: ChannelID;
		messageId: MessageID;
		mentionCount: number;
		manual?: boolean;
	}): Promise<void> {
		await this.readStateService.ackMessage({userId, channelId, messageId, mentionCount, manual});
	}

	async deleteReadState({userId, channelId}: {userId: UserID; channelId: ChannelID}): Promise<void> {
		await this.readStateService.deleteReadState({userId, channelId});
	}

	async ackPins({
		userId,
		channelId,
		timestamp,
	}: {
		userId: UserID;
		channelId: ChannelID;
		timestamp: Date;
	}): Promise<void> {
		await this.readStateService.ackPins({userId, channelId, timestamp});
	}

	private async dispatchTypingStart({channel, userId}: {channel: Channel; userId: UserID}): Promise<void> {
		await this.dispatchEvent({
			channel,
			event: 'TYPING_START',
			data: {
				channel_id: channel.id.toString(),
				user_id: userId.toString(),
				timestamp: Date.now(),
			},
		});
	}
}
