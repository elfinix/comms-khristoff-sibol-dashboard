// View - Historical data and trends page
import React from 'react';
import { useSensorContext } from '@/context/SensorContext';
import { SensorChart } from '@/app/components/SensorChart';
import { TrendingUp, Droplets, FlaskConical, Sprout, Leaf, Zap, ThermometerSun } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const { historicalData } = useSensorContext();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex items-center gap-3">
        <TrendingUp className="h-8 w-8 text-green-600" />
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Historical Trends</h2>
          <p className="text-gray-600 mt-1">24-hour sensor data visualization</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SensorChart
          data={historicalData}
          dataKey="moisture"
          title="Soil Moisture"
          unit="%"
          color="#3b82f6"
          icon={Droplets}
        />
        <SensorChart
          data={historicalData}
          dataKey="ph"
          title="Soil pH"
          unit="pH"
          color="#8b5cf6"
          icon={FlaskConical}
        />
        <SensorChart
          data={historicalData}
          dataKey="nitrogen"
          title="Nitrogen (N)"
          unit="mg/kg"
          color="#10b981"
          icon={Sprout}
        />
        <SensorChart
          data={historicalData}
          dataKey="phosphorus"
          title="Phosphorus (P)"
          unit="mg/kg"
          color="#f59e0b"
          icon={Leaf}
        />
        <SensorChart
          data={historicalData}
          dataKey="potassium"
          title="Potassium (K)"
          unit="mg/kg"
          color="#06b6d4"
          icon={Zap}
        />
        <SensorChart
          data={historicalData}
          dataKey="temperature"
          title="Root Temperature"
          unit="°C"
          color="#ef4444"
          icon={ThermometerSun}
        />
      </div>

      {/* Analysis Note */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          Data Analysis
        </h3>
        <p className="text-blue-800 text-sm">
          Historical data helps identify patterns in soil conditions and crop stress
          levels. Use these trends to optimize irrigation schedules, fertilizer
          application, and predict potential issues before they become critical.
        </p>
      </div>
    </div>
  );
};