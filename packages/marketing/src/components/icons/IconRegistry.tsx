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

/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */

import {ArrowUpIcon} from '@conclavis/marketing/src/components/icons/ArrowUpIcon';
import {BlueskyIcon} from '@conclavis/marketing/src/components/icons/BlueskyIcon';
import {BugIcon} from '@conclavis/marketing/src/components/icons/BugIcon';
import {CalendarCheckIcon} from '@conclavis/marketing/src/components/icons/CalendarCheckIcon';
import {ChatCenteredTextIcon} from '@conclavis/marketing/src/components/icons/ChatCenteredTextIcon';
import {ChatsCircleIcon} from '@conclavis/marketing/src/components/icons/ChatsCircleIcon';
import {ChatsIcon} from '@conclavis/marketing/src/components/icons/ChatsIcon';
import {CodeIcon} from '@conclavis/marketing/src/components/icons/CodeIcon';
import {CoinsIcon} from '@conclavis/marketing/src/components/icons/CoinsIcon';
import {DevicesIcon} from '@conclavis/marketing/src/components/icons/DevicesIcon';
import {ConclavisPartnerIcon} from '@conclavis/marketing/src/components/icons/ConclavisPartnerIcon';
import {ConclavisPremiumIcon} from '@conclavis/marketing/src/components/icons/ConclavisPremiumIcon';
import {ConclavisStaffIcon} from '@conclavis/marketing/src/components/icons/ConclavisStaffIcon';
import {GearIcon} from '@conclavis/marketing/src/components/icons/GearIcon';
import {GifIcon} from '@conclavis/marketing/src/components/icons/GifIcon';
import {GlobeIcon} from '@conclavis/marketing/src/components/icons/GlobeIcon';
import {HashIcon} from '@conclavis/marketing/src/components/icons/HashIcon';
import {HeartIcon} from '@conclavis/marketing/src/components/icons/HeartIcon';
import {InfinityIcon} from '@conclavis/marketing/src/components/icons/InfinityIcon';
import {LinkIcon} from '@conclavis/marketing/src/components/icons/LinkIcon';
import {MagnifyingGlassIcon} from '@conclavis/marketing/src/components/icons/MagnifyingGlassIcon';
import {MedalIcon} from '@conclavis/marketing/src/components/icons/MedalIcon';
import {MicrophoneIcon} from '@conclavis/marketing/src/components/icons/MicrophoneIcon';
import {NewspaperIcon} from '@conclavis/marketing/src/components/icons/NewspaperIcon';
import {PaletteIcon} from '@conclavis/marketing/src/components/icons/PaletteIcon';
import {RocketIcon} from '@conclavis/marketing/src/components/icons/RocketIcon';
import {RocketLaunchIcon} from '@conclavis/marketing/src/components/icons/RocketLaunchIcon';
import {SealCheckIcon} from '@conclavis/marketing/src/components/icons/SealCheckIcon';
import {ShieldCheckIcon} from '@conclavis/marketing/src/components/icons/ShieldCheckIcon';
import {SmileyIcon} from '@conclavis/marketing/src/components/icons/SmileyIcon';
import {SparkleIcon} from '@conclavis/marketing/src/components/icons/SparkleIcon';
import {SpeakerHighIcon} from '@conclavis/marketing/src/components/icons/SpeakerHighIcon';
import {TranslateIcon} from '@conclavis/marketing/src/components/icons/TranslateIcon';
import {TshirtIcon} from '@conclavis/marketing/src/components/icons/TshirtIcon';
import {UserCircleIcon} from '@conclavis/marketing/src/components/icons/UserCircleIcon';
import {UserPlusIcon} from '@conclavis/marketing/src/components/icons/UserPlusIcon';
import {VideoCameraIcon} from '@conclavis/marketing/src/components/icons/VideoCameraIcon';
import {VideoIcon} from '@conclavis/marketing/src/components/icons/VideoIcon';

const ICON_MAP = {
	chats: ChatsIcon,
	microphone: MicrophoneIcon,
	palette: PaletteIcon,
	magnifying_glass: MagnifyingGlassIcon,
	devices: DevicesIcon,
	gear: GearIcon,
	heart: HeartIcon,
	globe: GlobeIcon,
	server: GlobeIcon,
	newspaper: NewspaperIcon,

	rocket_launch: RocketLaunchIcon,
	conclavis_partner: ConclavisPartnerIcon,
	chat_centered_text: ChatCenteredTextIcon,
	bluesky: BlueskyIcon,
	bug: BugIcon,
	code: CodeIcon,
	translate: TranslateIcon,
	shield_check: ShieldCheckIcon,

	conclavis_premium: ConclavisPremiumIcon,
	conclavis_staff: ConclavisStaffIcon,
	seal_check: SealCheckIcon,
	link: LinkIcon,
	arrow_up: ArrowUpIcon,
	rocket: RocketIcon,
	coins: CoinsIcon,
	tshirt: TshirtIcon,
	gif: GifIcon,

	video: VideoIcon,
	video_camera: VideoCameraIcon,
	user_circle: UserCircleIcon,
	user_plus: UserPlusIcon,
	speaker_high: SpeakerHighIcon,
	calendar_check: CalendarCheckIcon,
	hash: HashIcon,
	smiley: SmileyIcon,
	sparkle: SparkleIcon,

	infinity: InfinityIcon,
	medal: MedalIcon,
	chats_circle: ChatsCircleIcon,
} as const;

export type IconName = keyof typeof ICON_MAP;

export function Icon({name, class: className}: {name: IconName; class?: string}): JSX.Element {
	const Component = ICON_MAP[name];
	return <Component class={className} />;
}
