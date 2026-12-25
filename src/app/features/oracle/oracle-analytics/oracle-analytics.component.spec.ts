import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OracleAnalyticsComponent } from './oracle-analytics.component';
import { AnalyticsService } from '../../../core/services/analytics.service';
import { LoggingService } from '../../../core/services/logging.service';
import {
  OracleAnomaly,
  OracleNodeHealth,
  OracleTimeseriesPoint,
  PaginatedOracleSubmissions,
} from '../../../core/models/oracle-metrics.model';

const FIXTURE_NODES: OracleNodeHealth[] = [
  {
    nodeId: 'node-aurora',
    nodeAddress: 'GAURORA1',
    status: 'online',
    uptimePct: 99.4,
    successRate: 98.5,
    avgLatencyMs: 240,
    submissionCount: 150,
    missedSubmissions: 1,
    lastSubmissionAt: '2026-12-25T10:00:00Z',
  },
  {
    nodeId: 'node-borealis',
    nodeAddress: 'GBOREALIS2',
    status: 'degraded',
    uptimePct: 91.0,
    successRate: 84.0,
    avgLatencyMs: 920,
    submissionCount: 80,
    missedSubmissions: 12,
    lastSubmissionAt: '2026-12-25T09:00:00Z',
  },
];

const FIXTURE_TIMESERIES: OracleTimeseriesPoint[] = [
  { timestamp: '2026-12-24T00:00:00Z', success: 25, failed: 2, latencyMs: 310, uptimePct: 97.5 },
  { timestamp: '2026-12-25T00:00:00Z', success: 30, failed: 1, latencyMs: 280, uptimePct: 98.8 },
];

const FIXTURE_SUBMISSIONS: PaginatedOracleSubmissions = {
  data: [
    {
      id: 'sub-1',
      nodeId: 'node-aurora',
      nodeAddress: 'GAURORA1',
      projectId: 'proj-1',
      status: 'success',
      latencyMs: 340,
      txHash: 'abc123',
      createdAt: '2026-12-25T10:00:00Z',
    },
    {
      id: 'sub-2',
      nodeId: 'node-borealis',
      nodeAddress: 'GBOREALIS2',
      projectId: 'proj-2',
      status: 'failed',
      latencyMs: 180,
      createdAt: '2026-12-25T09:30:00Z',
    },
  ],
  page: 1,
  totalPages: 1,
  total: 2,
};

const FIXTURE_ANOMALIES: OracleAnomaly[] = [
  {
    id: 'anom-1',
    nodeId: 'node-borealis',
    nodeAddress: 'GBOREALIS2',
    type: 'high_latency',
    severity: 'warning',
    message: 'GBOREALIS2 average latency is 920ms (threshold 800ms).',
    detectedAt: '2026-12-25T10:00:00Z',
  },
];

describe('OracleAnalyticsComponent', () => {
  let component: OracleAnalyticsComponent;
  let fixture: ComponentFixture<OracleAnalyticsComponent>;

  const mockAnalytics = {
    getOracleNodes: vi.fn().mockResolvedValue(FIXTURE_NODES),
    getOracleTimeseries: vi.fn().mockResolvedValue(FIXTURE_TIMESERIES),
    getOracleSubmissions: vi.fn().mockResolvedValue(FIXTURE_SUBMISSIONS),
    getOracleAnomalies: vi.fn().mockResolvedValue(FIXTURE_ANOMALIES),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OracleAnalyticsComponent],
      providers: [
        provideRouter([]),
        { provide: AnalyticsService, useValue: mockAnalytics },
        { provide: LoggingService, useValue: { error: vi.fn() } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(OracleAnalyticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads nodes, timeseries, submissions and anomalies on init', () => {
    expect(mockAnalytics.getOracleNodes).toHaveBeenCalled();
    expect(mockAnalytics.getOracleTimeseries).toHaveBeenCalled();
    expect(component.nodes.length).toBeGreaterThan(0);
    expect(component.submissions.length).toBeGreaterThan(0);
    expect(component.anomalies.length).toBeGreaterThan(0);
  });

  it('renders the dashboard heading and anomaly section', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Oracle Analytics');
    expect(text).toContain('Anomaly alerts');
  });

  it('builds chart series from the timeseries', () => {
    expect(component.submissionVolumeSeries.length).toBe(2);
    expect(component.latencySeries.length).toBe(1);
    expect(component.uptimeSeries.length).toBe(1);
    expect(component.successRateSeries.length).toBe(1);
    expect(component.submissionVolumeSeries[0].data.length).toBe(component.timeseries.length);
  });

  it('sorts displayed submissions by the selected column', () => {
    component.sortColumn = 'latencyMs';
    component.sortDirection = 'asc';
    const sorted = component.displayedSubmissions;
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].latencyMs).toBeGreaterThanOrEqual(sorted[i - 1].latencyMs);
    }
  });

  it('filters submissions by status through the service', async () => {
    component.statusFilter = 'failed';
    await component.onStatusChange();
    expect(mockAnalytics.getOracleSubmissions).toHaveBeenCalledWith(
      expect.objectContaining({ status: 'failed' }),
    );
  });

  it('reloads timeseries when the node filter changes', async () => {
    component.selectedNodeId = 'node-aurora';
    await component.onNodeChange();
    expect(mockAnalytics.getOracleTimeseries).toHaveBeenCalledWith(30, 'node-aurora');
  });
});
