import { Injectable, inject } from '@angular/core';
import { Actions, createEffect } from '@ngrx/effects';
import { concatLatestFrom } from '@ngrx/operators';
import { Action, Store } from '@ngrx/store';
import { from } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { AppState } from './app.state';
import { CacheInvalidationService, CacheSlice } from './cache-invalidation.service';
import * as ProjectsActions from './projects/projects.actions';
import * as GovernanceActions from './governance/governance.actions';
import * as FarmersActions from './farmers/farmers.actions';
import * as CreditsActions from './credits/credits.actions';
import * as AnalyticsActions from './analytics/analytics.actions';
import * as RetirementActions from './retirement/retirement.actions';
import { selectRetirementPage } from './retirement/retirement.selectors';
import { RETIREMENT_PAGE_LIMIT } from '../../features/retirement/retirement-history/retirement-history';

interface CachePagination {
  retirementPage: number;
}

function loadActionsForSlice(slice: CacheSlice, pagination: CachePagination): Action[] {
  switch (slice) {
    case 'analytics':
      return [AnalyticsActions.loadAnalyticsOverview()];
    case 'projects':
      return [ProjectsActions.loadProjects({})];
    case 'credits':
      return [CreditsActions.loadPortfolio()];
    case 'retirement':
      return [
        RetirementActions.loadRetirements({
          page: pagination.retirementPage,
          limit: RETIREMENT_PAGE_LIMIT,
        }),
      ];
    case 'governance':
      return [GovernanceActions.loadProposals({ params: { page: 1, limit: 20 } })];
    case 'farmers':
      return [
        FarmersActions.loadParcels(),
        FarmersActions.loadFarmerOverview(),
        FarmersActions.loadBmps(),
      ];
    default:
      return [];
  }
}

@Injectable()
export class CacheInvalidationEffects {
  private readonly actions$ = inject(Actions);
  private readonly store = inject(Store<AppState>);
  private readonly cacheInvalidationService = inject(CacheInvalidationService);

  invalidateDependentSlices$ = createEffect(() =>
    this.actions$.pipe(
      concatLatestFrom(() => [this.store.select(selectRetirementPage)]),
      mergeMap(([action, retirementPage]) => {
        const slices = this.cacheInvalidationService.getDependentSlices(action);
        const pagination: CachePagination = {
          retirementPage,
        };
        return from(slices.flatMap((slice) => loadActionsForSlice(slice, pagination)));
      }),
    ),
  );
}
