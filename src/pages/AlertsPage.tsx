import { useEffect, useState } from 'react';
import { AlertTriangle, AlertCircle, TrendingUp, TrendingDown, Building2 } from 'lucide-react';
import { generateAlerts, loadAlertData } from '../utils/dataLoader';
import type { Alert } from '../types';

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');
  const [summary, setSummary] = useState({ total: 0, critical: 0, high: 0 });

  useEffect(() => {
    const allAlerts = generateAlerts();
    setAlerts(allAlerts);

    const alertData = loadAlertData();
    setSummary(alertData.alert_summary);
  }, []);

  const filteredAlerts = alerts.filter((alert) => {
    const typeMatch = filterType === 'ALL' || alert.type === filterType;
    const severityMatch = filterSeverity === 'ALL' || alert.severity === filterSeverity;
    return typeMatch && severityMatch;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'HIGH':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'LOW':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getSeverityBadgeColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-600 text-white';
      case 'HIGH':
        return 'bg-orange-600 text-white';
      case 'MEDIUM':
        return 'bg-yellow-600 text-white';
      case 'LOW':
        return 'bg-green-600 text-white';
      default:
        return 'bg-slate-600 text-white';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'IMMIGRATION':
        return <TrendingUp className="w-5 h-5" />;
      case 'EMIGRATION':
        return <TrendingDown className="w-5 h-5" />;
      case 'URBAN_PRESSURE':
        return <Building2 className="w-5 h-5" />;
      case 'RAPID_INFLOW':
        return <AlertTriangle className="w-5 h-5" />;
      case 'RAPID_OUTFLOW':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getAlertTypeLabel = (type: string) => {
    switch (type) {
      case 'IMMIGRATION':
        return 'Immigration Signal';
      case 'EMIGRATION':
        return 'Emigration Signal';
      case 'URBAN_PRESSURE':
        return 'Urban Pressure';
      case 'RAPID_INFLOW':
        return 'Rapid Inflow';
      case 'RAPID_OUTFLOW':
        return 'Rapid Outflow';
      default:
        return type;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Alert Monitoring System</h2>
        <p className="text-slate-600">Real-time alerts based on migration patterns and urban pressure indicators</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-600">Total Alerts</h3>
            <AlertTriangle className="w-5 h-5 text-slate-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">{summary.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-600">Critical Alerts</h3>
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-red-600">{summary.critical}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-600">High Priority</h3>
            <AlertTriangle className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-orange-600">{summary.high}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Filter Alerts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Alert Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="ALL">All Types</option>
              <option value="IMMIGRATION">Immigration</option>
              <option value="EMIGRATION">Emigration</option>
              <option value="URBAN_PRESSURE">Urban Pressure</option>
              <option value="RAPID_INFLOW">Rapid Inflow</option>
              <option value="RAPID_OUTFLOW">Rapid Outflow</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Severity</label>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="ALL">All Severities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
        </div>
        <div className="mt-3 text-sm text-slate-600">
          Showing {filteredAlerts.length} of {alerts.length} alerts
        </div>
      </div>

      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.slice(0, 50).map((alert) => (
            <div
              key={alert.id}
              className={`bg-white rounded-lg shadow-md p-5 border-l-4 ${
                alert.severity === 'CRITICAL'
                  ? 'border-red-500'
                  : alert.severity === 'HIGH'
                    ? 'border-orange-500'
                    : alert.severity === 'MEDIUM'
                      ? 'border-yellow-500'
                      : 'border-green-500'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className={`p-2 rounded-lg ${getSeverityColor(alert.severity)}`}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-800">{getAlertTypeLabel(alert.type)}</h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityBadgeColor(alert.severity)}`}
                      >
                        {alert.severity}
                      </span>
                    </div>
                    <div className="space-y-1 mb-3">
                      <p className="text-sm text-slate-600">
                        <span className="font-medium">State:</span> {alert.state}
                      </p>
                      {alert.district && (
                        <p className="text-sm text-slate-600">
                          <span className="font-medium">District:</span> {alert.district}
                        </p>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded border border-slate-200">
                      {alert.reason}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-600">No alerts match the selected filters</p>
          </div>
        )}
      </div>

      {filteredAlerts.length > 50 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
          <p className="text-sm text-slate-700">
            Showing first 50 alerts. Refine filters to see more specific results.
          </p>
        </div>
      )}

      <div className="bg-slate-100 rounded-lg p-4 border border-slate-300">
        <p className="text-xs text-slate-600 text-center">
          Alerts are automatically generated based on threshold rules defined in the UIDAI monitoring framework.
          Critical alerts require immediate policy attention.
        </p>
      </div>
    </div>
  );
}
