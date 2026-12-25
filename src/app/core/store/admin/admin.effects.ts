import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of, from } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { UsersService } from '../../services/users.service';
import { OracleService } from '../../services/oracle.service';
import { AnalyticsService } from '../../services/analytics.service';
import { GovernanceService } from '../../services/governance.service';
import * as AdminActions from './admin.actions';

@Injectable()
export class AdminEffects {
  private actions = inject(Actions);
  private usersService = inject(UsersService);
  private oracleService = inject(OracleService);
  private analyticsService = inject(AnalyticsService);
  private governanceService = inject(GovernanceService);

  loadAdminStatsEffect = createEffect(() =>
    this.actions.pipe(
      ofType(AdminActions.loadAdminStats),
      mergeMap(() => {
        const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
        return from(
          Promise.all([
            this.usersService.getUsers({ page: 1, limit: 1 }),
            this.oracleService.getStatus().catch(() => null),
            this.analyticsService.getOracleNodes().catch(() => []),
          ]),
        ).pipe(
          map(([usersRes, oracleStatus, oracleNodes]) => {
            const endedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
            const activeOracles = oracleNodes.filter((n) => n.status === 'online').length;
            return AdminActions.loadAdminStatsSuccess({
              totalUsers: usersRes.total,
              activeOracles,
              pendingQueue: oracleStatus?.pending ?? 0,
              apiLatency: Math.max(1, Math.round(endedAt - startedAt)),
            });
          }),
          catchError((error) =>
            of(
              AdminActions.loadAdminStatsFailure({
                error: error instanceof Error ? error.message : 'Failed to load admin stats',
              }),
            ),
          ),
        );
      }),
    ),
  );

  loadUsersEffect = createEffect(() =>
    this.actions.pipe(
      ofType(AdminActions.loadUsers),
      mergeMap(({ page, limit }) =>
        from(this.usersService.getUsers({ page, limit })).pipe(
          map((res) =>
            AdminActions.loadUsersSuccess({
              users: res.data,
              page: res.page,
              totalPages: res.totalPages,
              total: res.total,
            }),
          ),
          catchError((error) => of(AdminActions.loadUsersFailure({ error: error.message }))),
        ),
      ),
    ),
  );

  updateUserRoleEffect = createEffect(() =>
    this.actions.pipe(
      ofType(AdminActions.updateUserRole),
      mergeMap(({ userId, role }) =>
        from(this.usersService.updateUserRole(userId, role)).pipe(
          map(() => AdminActions.updateUserRoleSuccess()),
          catchError((error) => of(AdminActions.updateUserRoleFailure({ error: error.message }))),
        ),
      ),
    ),
  );

  toggleUserKycEffect = createEffect(() =>
    this.actions.pipe(
      ofType(AdminActions.toggleUserKyc),
      mergeMap(({ userId, verified }) =>
        from(this.usersService.updateUserKyc(userId, verified)).pipe(
          map(() => AdminActions.toggleUserKycSuccess()),
          catchError((error) =>
            of(
              AdminActions.toggleUserKycFailure({
                error: error instanceof Error ? error.message : 'Failed to update KYC status',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  updateConfigEffect = createEffect(() =>
    this.actions.pipe(
      ofType(AdminActions.updateConfig),
      mergeMap(({ config }) =>
        from(this.governanceService.updateConfig(config)).pipe(
          map(() => AdminActions.updateConfigSuccess()),
          catchError((error) =>
            of(
              AdminActions.updateConfigFailure({
                error: error instanceof Error ? error.message : 'Failed to update config',
              }),
            ),
          ),
        ),
      ),
    ),
  );
}
