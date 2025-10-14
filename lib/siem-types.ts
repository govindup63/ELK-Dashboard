export interface Alert {
  id: string;
  timestamp: Date;
  severity: 'high' | 'medium' | 'low';
  sourceIp: string;
  destIp: string;
  sourceLat: number;
  sourceLon: number;
  mitreAttack: string;
  description: string;
  country: string;
}

export interface Metrics {
  mttd: number;
  detectionRate: number;
  falsePositiveRate: number;
  totalAlerts: number;
}

export interface ChartDataPoint {
  time: string;
  value: number;
}

export interface SystemHealth {
  cpu: number;
  memory: number;
  disk: number;
  logIngestionRate: number;
}
