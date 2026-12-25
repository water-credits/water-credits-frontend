import { Injectable } from '@angular/core';
import { Action } from '@ngrx/store';

import * as ProjectsActions from './projects/projects.actions';
import * as GovernanceActions from './governance/governance.actions';
import * as FarmersActions from './farmers/farmers.actions';
import * as RetirementActions from './retirement/retirement.actions';

/**
 * Store slice names used as cache-invalidation targets. Kept as a union
 * rather than an enum so it stays a plain string at the call site.
 */
export type CacheSlice =
  'analytics' | 'projects' | 'credits' | 'retirement' | 'governance' | 'farmers';

/**
 * Maps a "success" action's `.type` string to the slices that must be
 * refreshed as a result. This is the single source of truth for cross-slice
 * cache invalidation — CacheInvalidationEffects reads it to know which load
 * actions to dispatch after each success action.
 */
export const CACHE_INVALIDATION_MAP: Record<string, CacheSlice[]> = {
  [ProjectsActions.createProjectSuccess.type]: ['analytics', 'projects'],
  [RetirementActions.retirementConfirmed.type]: ['credits', 'analytics', 'retirement'],
  [GovernanceActions.castVoteSuccess.type]: ['governance'],
  [FarmersActions.registerParcelSuccess.type]: ['farmers', 'analytics'],
  [FarmersActions.enrollPracticeSuccess.type]: ['farmers'],
  [FarmersActions.unenrollPracticeSuccess.type]: ['farmers'],
};

/** The list of action types this service knows how to react to. */
export const CACHE_INVALIDATION_TRIGGER_TYPES = Object.keys(CACHE_INVALIDATION_MAP);

@Injectable({ providedIn: 'root' })
export class CacheInvalidationService {
  getDependentSlices(action: Action): CacheSlice[] {
    return CACHE_INVALIDATION_MAP[action.type] ?? [];
  }
}
