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

import type {GuildID} from '@conclavis/api/src/BrandedTypes';
import type {Guild} from '@conclavis/api/src/models/Guild';
import {convertToSearchableGuild, type GuildDiscoveryContext} from '@conclavis/api/src/search/guild/GuildSearchSerializer';
import type {IGuildSearchService} from '@conclavis/api/src/search/IGuildSearchService';
import {MeilisearchSearchServiceBase} from '@conclavis/api/src/search/meilisearch/MeilisearchSearchServiceBase';
import type {MeilisearchGuildAdapterOptions} from '@conclavis/meilisearch_search/src/adapters/MeilisearchGuildAdapter';
import {MeilisearchGuildAdapter} from '@conclavis/meilisearch_search/src/adapters/MeilisearchGuildAdapter';
import type {SearchResult as SchemaSearchResult} from '@conclavis/schema/src/contracts/search/SearchAdapterTypes';
import type {GuildSearchFilters, SearchableGuild} from '@conclavis/schema/src/contracts/search/SearchDocumentTypes';

export interface MeilisearchGuildSearchServiceOptions extends MeilisearchGuildAdapterOptions {}

export class MeilisearchGuildSearchService
	extends MeilisearchSearchServiceBase<GuildSearchFilters, SearchableGuild, MeilisearchGuildAdapter>
	implements IGuildSearchService
{
	constructor(options: MeilisearchGuildSearchServiceOptions) {
		super(new MeilisearchGuildAdapter(options));
	}

	async indexGuild(guild: Guild, discovery?: GuildDiscoveryContext): Promise<void> {
		await this.indexDocument(convertToSearchableGuild(guild, discovery));
	}

	async indexGuilds(guilds: Array<Guild>): Promise<void> {
		if (guilds.length === 0) return;
		await this.indexDocuments(guilds.map((g) => convertToSearchableGuild(g)));
	}

	async updateGuild(guild: Guild, discovery?: GuildDiscoveryContext): Promise<void> {
		await this.updateDocument(convertToSearchableGuild(guild, discovery));
	}

	async deleteGuild(guildId: GuildID): Promise<void> {
		await this.deleteDocument(guildId.toString());
	}

	async deleteGuilds(guildIds: Array<GuildID>): Promise<void> {
		await this.deleteDocuments(guildIds.map((id) => id.toString()));
	}

	searchGuilds(
		query: string,
		filters: GuildSearchFilters,
		options?: {limit?: number; offset?: number},
	): Promise<SchemaSearchResult<SearchableGuild>> {
		return this.search(query, filters, options);
	}
}
