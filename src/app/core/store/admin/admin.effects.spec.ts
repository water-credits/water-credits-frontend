import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { firstValueFrom, Observable, of } from 'rxjs';
import { AdminEffects } from './admin.effects';
import * as AdminActions from './admin.actions';
import { UsersService } from '../../services/users.service';
import { OracleService } from '../../services/oracle.service';
import { AnalyticsService } from '../../services/analytics.service';
import { GovernanceService } from '../../services/governance.service';

describe('AdminEffects', () => {
  let actions$: Observable<Action>;
  let effects: AdminEffects;

  const usersService = {
    getUsers: vi.fn(),
    updateUserRole: vi.fn(),
    updateUserKyc: vi.fn(),
  };
  const oracleService = {
    getStatus: vi.fn(),
  };
  const analyticsService = {
    getOracleNodes: vi.fn(),
  };
  const governanceService = {
    updateConfig: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    TestBed.configureTestingModule({
      providers: [
        AdminEffects,
        provideMockActions(() => actions$),
        { provide: UsersService, useValue: usersService },
        { provide: OracleService, useValue: oracleService },
        { provide: AnalyticsService, useValue: analyticsService },
        { provide: GovernanceService, useValue: governanceService },
      ],
    });
    effects = TestBed.inject(AdminEffects);
  });

  it('loads real admin stats from users, oracle status, and oracle nodes', async () => {
    usersService.getUsers.mockResolvedValue({ data: [], page: 1, totalPages: 1, total: 42 });
    oracleService.getStatus.mockResolvedValue({
      totalSubmissions: 10,
      pending: 3,
      confirmed: 6,
      failed: 1,
      lastSubmission: null,
    });
    analyticsService.getOracleNodes.mockResolvedValue([
      { nodeId: 'n1', status: 'online' },
      { nodeId: 'n2', status: 'offline' },
      { nodeId: 'n3', status: 'online' },
    ]);

    actions$ = of(AdminActions.loadAdminStats());
    const result = await firstValueFrom(effects.loadAdminStatsEffect);

    expect(result.type).toBe(AdminActions.loadAdminStatsSuccess.type);
    if (result.type === AdminActions.loadAdminStatsSuccess.type) {
      expect(result.totalUsers).toBe(42);
      expect(result.activeOracles).toBe(2);
      expect(result.pendingQueue).toBe(3);
      expect(result.apiLatency).toBeGreaterThanOrEqual(1);
    }
  });

  it('emits loadAdminStatsFailure when users endpoint fails', async () => {
    usersService.getUsers.mockRejectedValue(new Error('users down'));
    oracleService.getStatus.mockResolvedValue(null);
    analyticsService.getOracleNodes.mockResolvedValue([]);

    actions$ = of(AdminActions.loadAdminStats());
    const result = await firstValueFrom(effects.loadAdminStatsEffect);

    expect(result).toEqual(AdminActions.loadAdminStatsFailure({ error: 'users down' }));
  });

  it('calls usersService.updateUserKyc on toggleUserKyc', async () => {
    usersService.updateUserKyc.mockResolvedValue({ id: 'u1', isKycVerified: true });
    actions$ = of(AdminActions.toggleUserKyc({ userId: 'u1', verified: true }));

    const result = await firstValueFrom(effects.toggleUserKycEffect);
    expect(usersService.updateUserKyc).toHaveBeenCalledWith('u1', true);
    expect(result).toEqual(AdminActions.toggleUserKycSuccess());
  });

  it('emits toggleUserKycFailure on error', async () => {
    usersService.updateUserKyc.mockRejectedValue(new Error('forbidden'));
    actions$ = of(AdminActions.toggleUserKyc({ userId: 'u1', verified: true }));

    const result = await firstValueFrom(effects.toggleUserKycEffect);
    expect(result).toEqual(AdminActions.toggleUserKycFailure({ error: 'forbidden' }));
  });

  it('calls governanceService.updateConfig on updateConfig', async () => {
    governanceService.updateConfig.mockResolvedValue({});
    actions$ = of(AdminActions.updateConfig({ config: { protocolFeeBps: 150 } }));

    const result = await firstValueFrom(effects.updateConfigEffect);
    expect(governanceService.updateConfig).toHaveBeenCalledWith({ protocolFeeBps: 150 });
    expect(result).toEqual(AdminActions.updateConfigSuccess());
  });

  it('emits updateConfigFailure on error', async () => {
    governanceService.updateConfig.mockRejectedValue(new Error('invalid config'));
    actions$ = of(AdminActions.updateConfig({ config: { protocolFeeBps: -1 } }));

    const result = await firstValueFrom(effects.updateConfigEffect);
    expect(result).toEqual(AdminActions.updateConfigFailure({ error: 'invalid config' }));
  });
});
