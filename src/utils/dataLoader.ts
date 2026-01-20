import type { DistrictData, AlertData, Alert } from '../types';
import districtDataJson from '../data/aadhaar_intelligence_final.json';
import alertDataJson from '../data/alert_rules_and_logic.json';

export const loadDistrictData = (): DistrictData[] => {
  return districtDataJson as DistrictData[];
};

export const loadAlertData = (): AlertData => {
  return alertDataJson as AlertData;
};

export const generateAlerts = (): Alert[] => {
  const alertData = loadAlertData();
  const alerts: Alert[] = [];
  let idCounter = 1;

  if (alertData.alert_rules.IMMIGRATION_SIGNALS.districts) {
    alertData.alert_rules.IMMIGRATION_SIGNALS.districts.forEach((district) => {
      alerts.push({
        id: `alert-${idCounter++}`,
        type: 'IMMIGRATION',
        severity: district.migration_signal_score && district.migration_signal_score > 0.8 ? 'HIGH' : 'MEDIUM',
        state: district.state,
        district: district.district,
        reason: `High immigration signal detected (${(district.migration_signal_score! * 100).toFixed(0)}%)`,
        metric: district.migration_signal_score || 0,
      });
    });
  }

  if (alertData.alert_rules.EMIGRATION_SIGNALS.districts) {
    alertData.alert_rules.EMIGRATION_SIGNALS.districts.forEach((district) => {
      alerts.push({
        id: `alert-${idCounter++}`,
        type: 'EMIGRATION',
        severity: 'MEDIUM',
        state: district.state,
        district: district.district,
        reason: `Significant emigration signal detected (${(Math.abs(district.migration_signal_score || 0) * 100).toFixed(0)}%)`,
        metric: Math.abs(district.migration_signal_score || 0),
      });
    });
  }

  if (alertData.alert_rules.CRITICAL_URBAN_PRESSURE.districts) {
    alertData.alert_rules.CRITICAL_URBAN_PRESSURE.districts.forEach((district) => {
      alerts.push({
        id: `alert-${idCounter++}`,
        type: 'URBAN_PRESSURE',
        severity: 'CRITICAL',
        state: district.state,
        district: district.district,
        reason: `Critical urban pressure (Score: ${district.urban_pressure_score?.toFixed(2)})`,
        metric: district.urban_pressure_score || 0,
      });
    });
  }

  if (alertData.alert_rules.HIGH_URBAN_PRESSURE.districts) {
    alertData.alert_rules.HIGH_URBAN_PRESSURE.districts.forEach((district) => {
      alerts.push({
        id: `alert-${idCounter++}`,
        type: 'URBAN_PRESSURE',
        severity: 'HIGH',
        state: district.state,
        district: district.district,
        reason: `High urban pressure (Score: ${district.urban_pressure_score?.toFixed(2)})`,
        metric: district.urban_pressure_score || 0,
      });
    });
  }

  if (alertData.alert_rules.RAPID_INFLOW.states) {
    alertData.alert_rules.RAPID_INFLOW.states.forEach((state) => {
      alerts.push({
        id: `alert-${idCounter++}`,
        type: 'RAPID_INFLOW',
        severity: state.net_flow_percentage > 30 ? 'CRITICAL' : 'HIGH',
        state: state.state,
        reason: `Rapid population inflow detected (${state.net_flow_percentage.toFixed(1)}%)`,
        metric: state.net_flow_percentage,
      });
    });
  }

  return alerts;
};

export const getStates = (): string[] => {
  const data = loadDistrictData();
  const states = new Set(data.map((d) => d.state).filter((s) => s !== '100000'));
  return Array.from(states).sort();
};

export const getDistrictsByState = (state: string): string[] => {
  const data = loadDistrictData();
  const districts = data
    .filter((d) => d.state === state)
    .map((d) => d.district)
    .filter((d) => d !== '100000');
  return Array.from(new Set(districts)).sort();
};

export const getStateData = (state: string): DistrictData[] => {
  const data = loadDistrictData();
  return data.filter((d) => d.state === state);
};

export const getDistrictData = (state: string, district: string): DistrictData | undefined => {
  const data = loadDistrictData();
  return data.find((d) => d.state === state && d.district === district);
};

export const calculateNationalMetrics = () => {
  const data = loadDistrictData();

  const totalYouth = data.reduce((sum, d) => sum + d.age_18_greater, 0);
  const netMigration = data.reduce((sum, d) => sum + d.net_flow, 0);
  const immigrationHotspots = data.filter((d) => d.trend === 'Immigration' && d.migration_signal_score > 0.5).length;
  const criticalUrbanPressure = data.filter((d) => d.priority_level === 'CRITICAL').length;

  return {
    totalYouth,
    netMigration,
    immigrationHotspots,
    criticalUrbanPressure,
  };
};
