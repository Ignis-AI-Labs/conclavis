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

import type {ChannelID} from '@conclavis/api/src/BrandedTypes';
import type {MessageRequest} from '@conclavis/api/src/channel/MessageTypes';
import {parseMultipartMessageData} from '@conclavis/api/src/channel/services/message/MessageRequestParser';
import type {User} from '@conclavis/api/src/models/User';
import type {HonoEnv} from '@conclavis/api/src/types/HonoEnv';
import {parseJsonPreservingLargeIntegers} from '@conclavis/api/src/utils/LosslessJsonParser';
import {ValidationErrorCodes} from '@conclavis/constants/src/ValidationErrorCodes';
import {InputValidationError} from '@conclavis/errors/src/domains/core/InputValidationError';
import {MessageRequestSchema} from '@conclavis/schema/src/domains/message/MessageRequestSchemas';
import {createStringType} from '@conclavis/schema/src/primitives/SchemaPrimitives';
import type {Context} from 'hono';
import {ms} from 'itty-time';
import type {z} from 'zod';

export const ScheduledMessageSchema = MessageRequestSchema.extend({
	scheduled_local_at: createStringType(1, 64),
	timezone: createStringType(1, 128),
});

export type ScheduledMessageSchemaType = z.infer<typeof ScheduledMessageSchema>;

export function extractScheduleFields(data: ScheduledMessageSchemaType): {
	scheduled_local_at: string;
	timezone: string;
	message: MessageRequest;
} {
	const {scheduled_local_at, timezone, ...messageData} = data;
	return {
		scheduled_local_at,
		timezone,
		message: messageData as MessageRequest,
	};
}

export async function parseScheduledMessageInput({
	ctx,
	user,
	channelId,
}: {
	ctx: Context<HonoEnv>;
	user: User;
	channelId: ChannelID;
}): Promise<{message: MessageRequest; scheduledLocalAt: string; timezone: string}> {
	const contentType = ctx.req.header('content-type') ?? '';
	const isMultipart = contentType.includes('multipart/form-data');

	if (isMultipart) {
		let parsedPayload: unknown = null;
		const message = (await parseMultipartMessageData(ctx, user, channelId, MessageRequestSchema, {
			uploadExpiresAt: new Date(Date.now() + ms('32 days')),
			onPayloadParsed(payload) {
				parsedPayload = payload;
			},
		})) as MessageRequest;

		if (!parsedPayload) {
			throw InputValidationError.fromCode('scheduled_message', ValidationErrorCodes.FAILED_TO_PARSE_MULTIPART_PAYLOAD);
		}

		const validation = ScheduledMessageSchema.safeParse(parsedPayload);
		if (!validation.success) {
			throw InputValidationError.fromCode('scheduled_message', ValidationErrorCodes.INVALID_SCHEDULED_MESSAGE_PAYLOAD);
		}

		const {scheduled_local_at, timezone} = extractScheduleFields(validation.data);
		return {message, scheduledLocalAt: scheduled_local_at, timezone};
	}

	let body: unknown;
	try {
		const raw = await ctx.req.text();
		body = raw.trim().length === 0 ? {} : parseJsonPreservingLargeIntegers(raw);
	} catch {
		throw InputValidationError.fromCode('scheduled_message', ValidationErrorCodes.INVALID_SCHEDULED_MESSAGE_PAYLOAD);
	}
	const validation = ScheduledMessageSchema.safeParse(body);
	if (!validation.success) {
		throw InputValidationError.fromCode('scheduled_message', ValidationErrorCodes.INVALID_SCHEDULED_MESSAGE_PAYLOAD);
	}

	const {scheduled_local_at, timezone, message} = extractScheduleFields(validation.data);
	return {message, scheduledLocalAt: scheduled_local_at, timezone};
}
