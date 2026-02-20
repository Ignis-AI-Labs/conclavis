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

import type {LocaleCode} from '@conclavis/constants/src/Locales';
import {getFlagCode} from '@conclavis/locale/src/LocaleService';
import type {MarketingContext} from '@conclavis/marketing/src/MarketingContext';

interface FlagSvgProps {
	locale: LocaleCode;
	ctx: MarketingContext;
	class?: string;
}

export function FlagSvg(props: FlagSvgProps): JSX.Element {
	const flagCode = getFlagCode(props.locale);
	return (
		<img
			src={`${props.ctx.staticCdnEndpoint}/marketing/flags/${flagCode}.svg`}
			alt={`${flagCode} flag`}
			loading="lazy"
			class={props.class}
		/>
	);
}
