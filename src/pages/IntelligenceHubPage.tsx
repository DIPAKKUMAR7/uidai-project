import { useEffect, useState } from 'react';
import { Search, MapPin, TrendingUp, Activity, Users, AlertTriangle, Info } from 'lucide-react';
import { loadDistrictData, getStates, getDistrictsByState } from '../utils/dataLoader';
import type { DistrictData } from '../types';

export default function IntelligenceHubPage() {
  const [states] = useState<string[]>(getStates());
  const [selectedState, setSelectedState] = useState<string>('');
  const [districts, setDistricts] = useState<string[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('');
  const [districtData, setDistrictData] = useState<DistrictData | null>(null);
  const [priorityDistricts, setPriorityDistricts] = useState<DistrictData[]>([]);

  useEffect(() => {
    const data = loadDistrictData();
    const priority = data
      .filter((d) => d.priority_level !== 'LOW' && d.state !== '100000')
      .sort((a, b) => {
        const priorityOrder = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
        return (
          priorityOrder[b.priority_level as keyof typeof priorityOrder] -
          priorityOrder[a.priority_level as keyof typeof priorityOrder]
        );
      })
      .slice(0, 20);
    setPriorityDistricts(priority);
  }, []);

  useEffect(() => {
    if (selectedState) {
      const stateDistricts = getDistrictsByState(selectedState);
      setDistricts(stateDistricts);
      setSelectedDistrict('');
      setDistrictData(null);
    }
  }, [selectedState]);

  useEffect(() => {
    if (selectedState && selectedDistrict) {
      const data = loadDistrictData();
      const district = data.find((d) => d.state === selectedState && d.district === selectedDistrict);
      setDistrictData(district || null);
    }
  }, [selectedState, selectedDistrict]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    if (score >= 25) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Intelligence Hub</h2>
        <p className="text-slate-600">Comprehensive district-level analytics and composite intelligence scoring</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Search className="w-5 h-5 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-800">District Search</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Select State</label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Choose a state...</option>
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
          {selectedState && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Select District</label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Choose a district...</option>
                {districts.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {districtData && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <MapPin className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="text-2xl font-bold text-slate-800">{districtData.district}</h3>
                <p className="text-sm text-slate-600">{districtData.state}</p>
              </div>
            </div>
            <span className={`px-4 py-2 rounded-lg font-semibold ${getPriorityColor(districtData.priority_level)}`}>
              {districtData.priority_level}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-5 h-5 text-blue-600" />
                <p className="text-sm font-medium text-slate-600">Youth (18+)</p>
              </div>
              <p className="text-2xl font-bold text-slate-900">{districtData.age_18_greater.toLocaleString()}</p>
            </div>

            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <p className="text-sm font-medium text-slate-600">Net Flow</p>
              </div>
              <p className={`text-2xl font-bold ${districtData.net_flow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {districtData.net_flow >= 0 ? '+' : ''}
                {districtData.net_flow.toFixed(0)}
              </p>
            </div>

            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="w-5 h-5 text-orange-600" />
                <p className="text-sm font-medium text-slate-600">Trend</p>
              </div>
              <p className="text-lg font-bold text-slate-900">
                {typeof districtData.trend === 'string' ? districtData.trend : 'Stable'}
              </p>
            </div>

            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-purple-600" />
                <p className="text-sm font-medium text-slate-600">Composite Score</p>
              </div>
              <p className={`text-2xl font-bold ${getScoreColor(districtData.composite_intelligence_score)}`}>
                {districtData.composite_intelligence_score.toFixed(1)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-slate-800">Migration Metrics</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Migration Signal</span>
                    <span className="font-semibold text-slate-900">
                      {(districtData.migration_signal_score * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                      style={{ width: `${Math.abs(districtData.migration_signal_score) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Normalized Migration</span>
                    <span className="font-semibold text-slate-900">{districtData.normalized_migration.toFixed(1)}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full"
                      style={{ width: `${districtData.normalized_migration}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Net Flow Percentage</span>
                    <span className="font-semibold text-slate-900">{districtData.net_flow_percentage.toFixed(2)}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-slate-800">Urban Metrics</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Urban Pressure</span>
                    <span className="font-semibold text-slate-900">{districtData.urban_pressure_score.toFixed(2)}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full"
                      style={{ width: `${Math.min(districtData.normalized_pressure, 100)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Activity Index</span>
                    <span className="font-semibold text-slate-900">
                      {(districtData.activity_index * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full"
                      style={{ width: `${districtData.activity_index * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Concentration Ratio</span>
                    <span className="font-semibold text-slate-900">{districtData.concentration_ratio.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-slate-800">Composite Analysis</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Normalized Activity</span>
                    <span className="font-semibold text-slate-900">{districtData.normalized_activity.toFixed(1)}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-teal-500 to-teal-600 h-2 rounded-full"
                      style={{ width: `${districtData.normalized_activity}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Normalized Pressure</span>
                    <span className="font-semibold text-slate-900">{districtData.normalized_pressure.toFixed(1)}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full"
                      style={{ width: `${Math.min(districtData.normalized_pressure, 100)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Absolute Change</span>
                    <span className="font-semibold text-slate-900">{districtData.absolute_change.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-start space-x-2">
              <Info className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-slate-700">
                <p className="font-semibold mb-2">Understanding the Metrics:</p>
                <ul className="space-y-1">
                  <li>
                    <span className="font-medium">Migration Signal:</span> Indicates direction and intensity of
                    population movement
                  </li>
                  <li>
                    <span className="font-medium">Urban Pressure:</span> Measures urbanization stress and infrastructure
                    load
                  </li>
                  <li>
                    <span className="font-medium">Activity Index:</span> Reflects economic activity and Aadhaar
                    engagement levels
                  </li>
                  <li>
                    <span className="font-medium">Composite Score:</span> Weighted combination of all intelligence
                    metrics
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Priority Districts</h3>
        <p className="text-sm text-slate-600 mb-4">Districts requiring policy attention (CRITICAL, HIGH, MEDIUM)</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {priorityDistricts.map((district, index) => (
            <div
              key={index}
              className="border-2 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              style={{
                borderColor:
                  district.priority_level === 'CRITICAL'
                    ? '#dc2626'
                    : district.priority_level === 'HIGH'
                      ? '#ea580c'
                      : '#ca8a04',
              }}
              onClick={() => {
                setSelectedState(district.state);
                setSelectedDistrict(district.district);
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-semibold text-slate-800">{district.district}</p>
                  <p className="text-xs text-slate-600">{district.state}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${getPriorityColor(district.priority_level)}`}>
                  {district.priority_level}
                </span>
              </div>
              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Youth:</span>
                  <span className="font-semibold">{district.age_18_greater.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Net Flow:</span>
                  <span className={`font-semibold ${district.net_flow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {district.net_flow >= 0 ? '+' : ''}
                    {district.net_flow.toFixed(0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Composite:</span>
                  <span className="font-semibold">{district.composite_intelligence_score.toFixed(1)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-100 rounded-lg p-4 border border-slate-300">
        <p className="text-xs text-slate-600 text-center">
          Intelligence Hub provides comprehensive district-level analytics combining migration, urban pressure, and
          activity metrics. Data aggregated for policy analysis purposes.
        </p>
      </div>
    </div>
  );
}
