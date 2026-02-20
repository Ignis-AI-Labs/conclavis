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

import {BaseResolver} from '@conclavis/api/src/unfurler/resolvers/BaseResolver';
import {buildEmbedMediaPayload} from '@conclavis/api/src/unfurler/resolvers/media/MediaMetadataHelpers';
import type {MessageEmbedResponse} from '@conclavis/schema/src/domains/message/EmbedSchemas';

export class ImageResolver extends BaseResolver {
	match(_url: URL, mimeType: string, _content: Uint8Array): boolean {
		return mimeType.startsWith('image/');
	}

	async resolve(url: URL, content: Uint8Array, isNSFWAllowed: boolean = false): Promise<Array<MessageEmbedResponse>> {
		const metadata = await this.mediaService.getMetadata({
			type: 'base64',
			base64: Buffer.from(content).toString('base64'),
			isNSFWAllowed,
		});
		const embed: MessageEmbedResponse = {
			type: 'image',
			url: url.href,
			thumbnail: buildEmbedMediaPayload(url.href, metadata),
		};
		return [embed];
	}
}
