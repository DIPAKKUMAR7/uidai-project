export interface DistrictData {
  state: string;
  district: string;
  age_18_greater: number;
  demo_age_17_: number;
  bio_age_17_: number;
  activity_index: number;
  migration_signal_score: number;
  absolute_change: number;
  urban_pressure_score: number;
  concentration_ratio: number;
  net_flow: number;
  net_flow_percentage: number;
  trend: string | number;
  normalized_migration: number;
  normalized_pressure: number;
  normalized_activity: number;
  composite_intelligence_score: number;
  priority_level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface AlertDistrict {
  state: string;
  district: string;
  migration_signal_score?: number;
  urban_pressure_score?: number;
  net_flow_percentage?: number;
}

export interface AlertRule {
  count: number;
  districts?: AlertDistrict[];
  states?: { state: string; net_flow_percentage: number }[];
  threshold?: number;
  severity?: string;
}

export interface AlertRules {
  IMMIGRATION_SIGNALS: AlertRule;
  EMIGRATION_SIGNALS: AlertRule;
  CRITICAL_URBAN_PRESSURE: AlertRule;
  HIGH_URBAN_PRESSURE: AlertRule;
  RAPID_INFLOW: AlertRule;
  RAPID_OUTFLOW: AlertRule;
}

export interface AlertData {
  export_timestamp: string;
  alert_summary: {
    total_alerts: number;
    critical_alerts: number;
    high_alerts: number;
  };
  alert_rules: AlertRules;
}

export interface Alert {
  id: string;
  type: 'IMMIGRATION' | 'EMIGRATION' | 'URBAN_PRESSURE' | 'RAPID_INFLOW' | 'RAPID_OUTFLOW';
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  state: string;
  district?: string;
  reason: string;
  metric: number;
}

export type PageType = 'dashboard' | 'migration' | 'youth' | 'intelligence' | 'alerts';
