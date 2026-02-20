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

import type {AdminService} from '@conclavis/api/src/admin/AdminService';
import type {AdminApiKeyService} from '@conclavis/api/src/admin/services/AdminApiKeyService';
import type {AdminArchiveService} from '@conclavis/api/src/admin/services/AdminArchiveService';
import type {AlertService} from '@conclavis/api/src/alert/AlertService';
import type {AuthRequestService} from '@conclavis/api/src/auth/AuthRequestService';
import type {AuthService} from '@conclavis/api/src/auth/AuthService';
import type {AuthMfaService} from '@conclavis/api/src/auth/services/AuthMfaService';
import type {AuthWalletService} from '@conclavis/api/src/auth/services/AuthWalletService';
import type {DesktopHandoffService} from '@conclavis/api/src/auth/services/DesktopHandoffService';
import type {SsoService} from '@conclavis/api/src/auth/services/SsoService';
import type {UserID} from '@conclavis/api/src/BrandedTypes';
import type {IBlueskyOAuthService} from '@conclavis/api/src/bluesky/IBlueskyOAuthService';
import type {IChannelRepository} from '@conclavis/api/src/channel/IChannelRepository';
import type {ChannelRequestService} from '@conclavis/api/src/channel/services/ChannelRequestService';
import type {ChannelService} from '@conclavis/api/src/channel/services/ChannelService';
import type {MessageRequestService} from '@conclavis/api/src/channel/services/message/MessageRequestService';
import type {ScheduledMessageService} from '@conclavis/api/src/channel/services/ScheduledMessageService';
import type {StreamPreviewService} from '@conclavis/api/src/channel/services/StreamPreviewService';
import type {StreamService} from '@conclavis/api/src/channel/services/StreamService';
import type {ConnectionRequestService} from '@conclavis/api/src/connection/ConnectionRequestService';
import type {ConnectionService} from '@conclavis/api/src/connection/ConnectionService';
import type {CsamEvidenceRetentionService} from '@conclavis/api/src/csam/CsamEvidenceRetentionService';
import type {CsamLegalHoldService} from '@conclavis/api/src/csam/CsamLegalHoldService';
import type {NcmecSubmissionService} from '@conclavis/api/src/csam/NcmecSubmissionService';
import type {DonationService} from '@conclavis/api/src/donation/DonationService';
import type {DownloadService} from '@conclavis/api/src/download/DownloadService';
import type {FavoriteMemeRequestService} from '@conclavis/api/src/favorite_meme/FavoriteMemeRequestService';
import type {FavoriteMemeService} from '@conclavis/api/src/favorite_meme/FavoriteMemeService';
import type {GatewayRequestService} from '@conclavis/api/src/gateway/GatewayRequestService';
import type {IGuildDiscoveryService} from '@conclavis/api/src/guild/services/GuildDiscoveryService';
import type {GuildService} from '@conclavis/api/src/guild/services/GuildService';
import type {EmbedService} from '@conclavis/api/src/infrastructure/EmbedService';
import type {EntityAssetService} from '@conclavis/api/src/infrastructure/EntityAssetService';
import type {ErrorI18nService} from '@conclavis/api/src/infrastructure/ErrorI18nService';
import type {IGatewayService} from '@conclavis/api/src/infrastructure/IGatewayService';
import type {IKlipyService} from '@conclavis/api/src/infrastructure/IKlipyService';
import type {IMediaService} from '@conclavis/api/src/infrastructure/IMediaService';
import type {IStorageService} from '@conclavis/api/src/infrastructure/IStorageService';
import type {ITenorService} from '@conclavis/api/src/infrastructure/ITenorService';
import type {KVActivityTracker} from '@conclavis/api/src/infrastructure/KVActivityTracker';
import type {LiveKitWebhookService} from '@conclavis/api/src/infrastructure/LiveKitWebhookService';
import type {SnowflakeService} from '@conclavis/api/src/infrastructure/SnowflakeService';
import type {UserCacheService} from '@conclavis/api/src/infrastructure/UserCacheService';
import type {InstanceConfigRepository} from '@conclavis/api/src/instance/InstanceConfigRepository';
import type {InviteRequestService} from '@conclavis/api/src/invite/InviteRequestService';
import type {InviteService} from '@conclavis/api/src/invite/InviteService';
import type {LimitConfigService} from '@conclavis/api/src/limits/LimitConfigService';
import type {RequestCache} from '@conclavis/api/src/middleware/RequestCacheMiddleware';
import type {AuthSession} from '@conclavis/api/src/models/AuthSession';
import type {User} from '@conclavis/api/src/models/User';
import type {ApplicationService} from '@conclavis/api/src/oauth/ApplicationService';
import type {BotAuthService} from '@conclavis/api/src/oauth/BotAuthService';
import type {OAuth2ApplicationsRequestService} from '@conclavis/api/src/oauth/OAuth2ApplicationsRequestService';
import type {OAuth2RequestService} from '@conclavis/api/src/oauth/OAuth2RequestService';
import type {OAuth2Service} from '@conclavis/api/src/oauth/OAuth2Service';
import type {IApplicationRepository} from '@conclavis/api/src/oauth/repositories/IApplicationRepository';
import type {IOAuth2TokenRepository} from '@conclavis/api/src/oauth/repositories/IOAuth2TokenRepository';
import type {PackRepository} from '@conclavis/api/src/pack/PackRepository';
import type {PackRequestService} from '@conclavis/api/src/pack/PackRequestService';
import type {PackService} from '@conclavis/api/src/pack/PackService';
import type {ReadStateRequestService} from '@conclavis/api/src/read_state/ReadStateRequestService';
import type {ReadStateService} from '@conclavis/api/src/read_state/ReadStateService';
import type {ReportRequestService} from '@conclavis/api/src/report/ReportRequestService';
import type {ReportService} from '@conclavis/api/src/report/ReportService';
import type {RpcService} from '@conclavis/api/src/rpc/RpcService';
import type {SearchService} from '@conclavis/api/src/search/SearchService';
import type {StripeService} from '@conclavis/api/src/stripe/StripeService';
import type {ThemeService} from '@conclavis/api/src/theme/ThemeService';
import type {GuildManagedTraitService} from '@conclavis/api/src/traits/GuildManagedTraitService';
import type {IUserRepository} from '@conclavis/api/src/user/IUserRepository';
import type {EmailChangeService} from '@conclavis/api/src/user/services/EmailChangeService';
import type {PasswordChangeService} from '@conclavis/api/src/user/services/PasswordChangeService';
import type {UserAccountRequestService} from '@conclavis/api/src/user/services/UserAccountRequestService';
import type {UserAuthRequestService} from '@conclavis/api/src/user/services/UserAuthRequestService';
import type {UserChannelRequestService} from '@conclavis/api/src/user/services/UserChannelRequestService';
import type {UserContactChangeLogService} from '@conclavis/api/src/user/services/UserContactChangeLogService';
import type {UserContentRequestService} from '@conclavis/api/src/user/services/UserContentRequestService';
import type {UserRelationshipRequestService} from '@conclavis/api/src/user/services/UserRelationshipRequestService';
import type {UserService} from '@conclavis/api/src/user/services/UserService';
import type {SweegoWebhookService} from '@conclavis/api/src/webhook/SweegoWebhookService';
import type {WebhookRequestService} from '@conclavis/api/src/webhook/WebhookRequestService';
import type {WebhookService} from '@conclavis/api/src/webhook/WebhookService';
import type {ICacheService} from '@conclavis/cache/src/ICacheService';
import type {IEmailService} from '@conclavis/email/src/IEmailService';
import type {IRateLimitService} from '@conclavis/rate_limit/src/IRateLimitService';
import type {IWorkerService} from '@conclavis/worker/src/contracts/IWorkerService';
import type {Hono} from 'hono';

export interface HonoEnv {
	Variables: {
		user: User;
		responseSchema: unknown;
		adminService: AdminService;
		adminArchiveService: AdminArchiveService;
		adminApiKeyService: AdminApiKeyService;
		adminApiKey?: {keyId: bigint; createdById: UserID};
		adminApiKeyAcls: Set<string> | null;
		adminUserId: UserID;
		adminUserAcls: Set<string>;
		authTokenType?: 'session' | 'bearer' | 'bot' | 'admin_api_key';
		authViaCookie?: boolean;
		authToken?: string;
		authUserId?: string;
		oauthBearerAllowed?: boolean;
		oauthBearerToken?: string;
		oauthBearerScopes?: Set<string>;
		oauthBearerUserId?: UserID;
		auditLogReason: string | null;
		authMfaService: AuthMfaService;
		authService: AuthService;
		authRequestService: AuthRequestService;
		authWalletService: AuthWalletService;
		ssoService: SsoService;
		authSession: AuthSession;
		desktopHandoffService: DesktopHandoffService;
		cacheService: ICacheService;
		channelService: ChannelService;
		channelRequestService: ChannelRequestService;
		messageRequestService: MessageRequestService;
		channelRepository: IChannelRepository;
		connectionService: ConnectionService;
		connectionRequestService: ConnectionRequestService;
		blueskyOAuthService: IBlueskyOAuthService | null;
		donationService: DonationService;
		downloadService: DownloadService;
		streamPreviewService: StreamPreviewService;
		streamService: StreamService;
		emailService: IEmailService;
		emailChangeService: EmailChangeService;
		passwordChangeService: PasswordChangeService;
		embedService: EmbedService;
		entityAssetService: EntityAssetService;
		favoriteMemeService: FavoriteMemeService;
		favoriteMemeRequestService: FavoriteMemeRequestService;
		gatewayService: IGatewayService;
		gatewayRequestService: GatewayRequestService;
		alertService: AlertService;
		discoveryService: IGuildDiscoveryService;
		guildService: GuildService;
		guildManagedTraitService: GuildManagedTraitService;
		packService: PackService;
		packRequestService: PackRequestService;
		packRepository: PackRepository;
		inviteService: InviteService;
		inviteRequestService: InviteRequestService;
		liveKitWebhookService?: LiveKitWebhookService;
		mediaService: IMediaService;
		rateLimitService: IRateLimitService;
		readStateService: ReadStateService;
		readStateRequestService: ReadStateRequestService;
		kvActivityTracker: KVActivityTracker;
		reportService: ReportService;
		reportRequestService: ReportRequestService;
		csamEvidenceRetentionService: CsamEvidenceRetentionService;
		contactChangeLogService: UserContactChangeLogService;
		csamLegalHoldService: CsamLegalHoldService;
		ncmecSubmissionService: NcmecSubmissionService;
		requestCache: RequestCache;
		rpcService: RpcService;
		searchService: SearchService;
		snowflakeService: SnowflakeService;
		storageService: IStorageService;
		klipyService: IKlipyService;
		tenorService: ITenorService;
		themeService: ThemeService;
		userCacheService: UserCacheService;
		userRepository: IUserRepository;
		userService: UserService;
		userAccountRequestService: UserAccountRequestService;
		userAuthRequestService: UserAuthRequestService;
		userChannelRequestService: UserChannelRequestService;
		userContentRequestService: UserContentRequestService;
		userRelationshipRequestService: UserRelationshipRequestService;
		sweegoWebhookService: SweegoWebhookService;
		webhookService: WebhookService;
		webhookRequestService: WebhookRequestService;
		workerService: IWorkerService;
		scheduledMessageService: ScheduledMessageService;
		stripeService: StripeService;
		applicationService: ApplicationService;
		oauth2Service: OAuth2Service;
		oauth2RequestService: OAuth2RequestService;
		oauth2ApplicationsRequestService: OAuth2ApplicationsRequestService;
		applicationRepository: IApplicationRepository;
		oauth2TokenRepository: IOAuth2TokenRepository;
		botAuthService: BotAuthService;
		sudoModeValid: boolean;
		sudoModeToken: string | null;
		instanceConfigRepository: InstanceConfigRepository;
		limitConfigService: LimitConfigService;
		requestLocale: string;
		errorI18nService: ErrorI18nService;
		channelUpdateType?: number;
	};
}

export type HonoApp = Hono<HonoEnv>;
