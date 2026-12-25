export type OracleStatus = 'online' | 'degraded' | 'offline';

export interface OracleNodeHealth {
  nodeId: string;
  nodeAddress: string;
  status: OracleStatus;
  uptimePct: number;
  successRate: number;
  avgLatencyMs: number;
  submissionCount: number;
  missedSubmissions: number;
  lastSubmissionAt: string;
}

export interface OracleTimeseriesPoint {
  timestamp: string;
  success: number;
  failed: number;
  latencyMs: number;
  uptimePct: number;
}

export type OracleAnomalyType = 'missed_submission' | 'high_latency' | 'low_success_rate';
export type AnomalySeverity = 'info' | 'warning' | 'critical';

export interface OracleAnomaly {
  id: string;
  nodeId: string;
  nodeAddress: string;
  type: OracleAnomalyType;
  severity: AnomalySeverity;
  message: string;
  detectedAt: string;
}

export interface OracleSubmissionHistoryItem {
  id: string;
  nodeId: string;
  nodeAddress: string;
  projectId: string;
  status: 'success' | 'failed';
  latencyMs: number;
  txHash?: string;
  createdAt: string;
}

export interface PaginatedOracleSubmissions {
  data: OracleSubmissionHistoryItem[];
  page: number;
  totalPages: number;
  total: number;
}

export interface OracleSubmissionsQuery {
  page?: number;
  limit?: number;
  nodeId?: string;
  status?: 'success' | 'failed';
}

export function anomalyTypeLabel(type: OracleAnomalyType): string {
  switch (type) {
    case 'missed_submission':
      return 'Missed submission';
    case 'high_latency':
      return 'High latency';
    case 'low_success_rate':
      return 'Low success rate';
  }
}

export function severityRank(severity: AnomalySeverity): number {
  return severity === 'critical' ? 3 : severity === 'warning' ? 2 : 1;
}
