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

import type {LimitKey} from '@conclavis/constants/src/LimitConfigMetadata';
import {applyRuleToResolvedLimits} from '@conclavis/limits/src/LimitRuleRuntime';
import type {EvaluationContext, LimitRule} from '@conclavis/limits/src/LimitTypes';

export function mergeRuleIntoResolved(
	resolved: Record<LimitKey, number>,
	rule: LimitRule,
	evaluationContext: EvaluationContext,
): void {
	applyRuleToResolvedLimits(resolved, rule, evaluationContext);
}
