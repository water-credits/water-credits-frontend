import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { firstValueFrom, Observable, of } from 'rxjs';
import { toArray } from 'rxjs/operators';

import { CacheInvalidationEffects } from './cache-invalidation.effects';
import { CacheInvalidationService } from './cache-invalidation.service';
import * as AnalyticsActions from './analytics/analytics.actions';
import * as CreditsActions from './credits/credits.actions';
import * as ProjectsActions from './projects/projects.actions';
import * as FarmersActions from './farmers/farmers.actions';
import * as RetirementActions from './retirement/retirement.actions';
import { selectRetirementPage } from './retirement/retirement.selectors';
import { RETIREMENT_PAGE_LIMIT } from '../../features/retirement/retirement-history/retirement-history';

interface PaginationOverrides {
  retirementPage?: number;
}

describe('CacheInvalidationEffects', () => {
  let actions$: Observable<Action>;
  let effects: CacheInvalidationEffects;

  function setup(source$: Observable<Action>, pagination: PaginationOverrides = {}) {
    actions$ = source$;
    TestBed.configureTestingModule({
      providers: [
        CacheInvalidationEffects,
        CacheInvalidationService,
        provideMockActions(() => actions$),
        provideMockStore({
          selectors: [
            {
              selector: selectRetirementPage,
              value: pagination.retirementPage ?? 1,
            },
          ],
        }),
      ],
    });
    effects = TestBed.inject(CacheInvalidationEffects);
  }

  it('refreshes parcels, farmer overview, BMPs, and analytics after parcel registration', async () => {
    setup(of(FarmersActions.registerParcelSuccess({ parcel: {} as any })));

    const actions = await firstValueFrom(effects.invalidateDependentSlices$.pipe(toArray()));
    expect(actions).toEqual([
      FarmersActions.loadParcels(),
      FarmersActions.loadFarmerOverview(),
      FarmersActions.loadBmps(),
      AnalyticsActions.loadAnalyticsOverview(),
    ]);
  });

  it('preserves the current retirement page when refreshing after confirmation', async () => {
    setup(of(RetirementActions.retirementConfirmed({ retirement: {} as any })), {
      retirementPage: 3,
    });

    const actions = await firstValueFrom(effects.invalidateDependentSlices$.pipe(toArray()));
    expect(actions).toEqual([
      CreditsActions.loadPortfolio(),
      AnalyticsActions.loadAnalyticsOverview(),
      RetirementActions.loadRetirements({ page: 3, limit: RETIREMENT_PAGE_LIMIT }),
    ]);
  });

  it('emits nothing for an action with no registered mapping', async () => {
    setup(of(ProjectsActions.loadProjectsFailure({ error: 'boom' })));

    const actions = await firstValueFrom(effects.invalidateDependentSlices$.pipe(toArray()));
    expect(actions.length).toBe(0);
  });

  it('handles concurrent triggers without dropping either (mergeMap, not switchMap)', async () => {
    setup(
      of(
        FarmersActions.registerParcelSuccess({ parcel: {} as any }),
        ProjectsActions.createProjectSuccess({ project: {} as any }),
      ),
    );

    const actions = await firstValueFrom(effects.invalidateDependentSlices$.pipe(toArray()));
    expect(actions.length).toBe(6);
  });
});
