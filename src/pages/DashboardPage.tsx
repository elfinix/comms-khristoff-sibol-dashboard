// View - Main monitoring hub with enhanced features
import React from 'react';
import { useSensorContext } from '@/context/SensorContext';
import { SensorCard } from '@/app/components/SensorCard';
import { MiniChart } from '@/app/components/MiniChart';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import {
  Droplets,
  FlaskConical,
  Sprout,
  Leaf,
  Wind,
  Thermometer,
  Clock,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { sensorData, historicalData } = useSensorContext();

  const lastUpdated = new Date().toLocaleString();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Real-Time Monitoring Dashboard
            </h2>
            <p className="text-gray-600 mt-1">
              Live sensor readings from your agricultural IoT system
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="h-4 w-4" />
            <span>Last Updated: {lastUpdated}</span>
          </div>
        </div>
      </div>

      {/* Summary Cards with Mini Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Soil Moisture */}
        <Card className="transition-shadow hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Soil Moisture</CardTitle>
            <Droplets className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span
                  className={`text-3xl font-bold ${
                    sensorData.moisture.status === 'normal'
                      ? 'text-green-600'
                      : sensorData.moisture.status === 'warning'
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}
                >
                  {sensorData.moisture.value}
                </span>
                <span className="text-lg text-gray-500">
                  {sensorData.moisture.unit}
                </span>
              </div>
              <div className="h-16">
                <MiniChart
                  data={historicalData}
                  dataKey="moisture"
                  color="#3b82f6"
                />
              </div>
              <div className="flex justify-between items-center">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    sensorData.moisture.status === 'normal'
                      ? 'bg-green-100 text-green-700'
                      : sensorData.moisture.status === 'warning'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {sensorData.moisture.status.toUpperCase()}
                </span>
                <span className="text-xs text-gray-400">
                  {sensorData.moisture.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Soil pH */}
        <Card className="transition-shadow hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Soil pH Level</CardTitle>
            <FlaskConical className="h-5 w-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span
                  className={`text-3xl font-bold ${
                    sensorData.ph.status === 'normal'
                      ? 'text-green-600'
                      : sensorData.ph.status === 'warning'
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}
                >
                  {sensorData.ph.value}
                </span>
                <span className="text-lg text-gray-500">{sensorData.ph.unit}</span>
              </div>
              <div className="h-16">
                <MiniChart data={historicalData} dataKey="ph" color="#8b5cf6" />
              </div>
              <div className="flex justify-between items-center">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    sensorData.ph.status === 'normal'
                      ? 'bg-green-100 text-green-700'
                      : sensorData.ph.status === 'warning'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {sensorData.ph.status.toUpperCase()}
                </span>
                <span className="text-xs text-gray-400">
                  {sensorData.ph.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Nitrogen */}
        <Card className="transition-shadow hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nitrogen (N)</CardTitle>
            <Sprout className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span
                  className={`text-3xl font-bold ${
                    sensorData.nitrogen.status === 'normal'
                      ? 'text-green-600'
                      : sensorData.nitrogen.status === 'warning'
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}
                >
                  {sensorData.nitrogen.value}
                </span>
                <span className="text-lg text-gray-500">
                  {sensorData.nitrogen.unit}
                </span>
              </div>
              <div className="h-16">
                <MiniChart
                  data={historicalData}
                  dataKey="nitrogen"
                  color="#10b981"
                />
              </div>
              <div className="flex justify-between items-center">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    sensorData.nitrogen.status === 'normal'
                      ? 'bg-green-100 text-green-700'
                      : sensorData.nitrogen.status === 'warning'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {sensorData.nitrogen.status.toUpperCase()}
                </span>
                <span className="text-xs text-gray-400">
                  {sensorData.nitrogen.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Phosphorus */}
        <Card className="transition-shadow hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Phosphorus (P)</CardTitle>
            <Leaf className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span
                  className={`text-3xl font-bold ${
                    sensorData.phosphorus.status === 'normal'
                      ? 'text-green-600'
                      : sensorData.phosphorus.status === 'warning'
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}
                >
                  {sensorData.phosphorus.value}
                </span>
                <span className="text-lg text-gray-500">
                  {sensorData.phosphorus.unit}
                </span>
              </div>
              <div className="h-16">
                <MiniChart
                  data={historicalData}
                  dataKey="phosphorus"
                  color="#f59e0b"
                />
              </div>
              <div className="flex justify-between items-center">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    sensorData.phosphorus.status === 'normal'
                      ? 'bg-green-100 text-green-700'
                      : sensorData.phosphorus.status === 'warning'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {sensorData.phosphorus.status.toUpperCase()}
                </span>
                <span className="text-xs text-gray-400">
                  {sensorData.phosphorus.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Potassium */}
        <Card className="transition-shadow hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Potassium (K)</CardTitle>
            <Wind className="h-5 w-5 text-cyan-600" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span
                  className={`text-3xl font-bold ${
                    sensorData.potassium.status === 'normal'
                      ? 'text-green-600'
                      : sensorData.potassium.status === 'warning'
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}
                >
                  {sensorData.potassium.value}
                </span>
                <span className="text-lg text-gray-500">
                  {sensorData.potassium.unit}
                </span>
              </div>
              <div className="h-16">
                <MiniChart
                  data={historicalData}
                  dataKey="potassium"
                  color="#06b6d4"
                />
              </div>
              <div className="flex justify-between items-center">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    sensorData.potassium.status === 'normal'
                      ? 'bg-green-100 text-green-700'
                      : sensorData.potassium.status === 'warning'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {sensorData.potassium.status.toUpperCase()}
                </span>
                <span className="text-xs text-gray-400">
                  {sensorData.potassium.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Root Temperature */}
        <Card className="transition-shadow hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Root Temperature</CardTitle>
            <Thermometer className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span
                  className={`text-3xl font-bold ${
                    sensorData.temperature.status === 'normal'
                      ? 'text-green-600'
                      : sensorData.temperature.status === 'warning'
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}
                >
                  {sensorData.temperature.value}
                </span>
                <span className="text-lg text-gray-500">
                  {sensorData.temperature.unit}
                </span>
              </div>
              <div className="h-16">
                <MiniChart
                  data={historicalData}
                  dataKey="temperature"
                  color="#ef4444"
                />
              </div>
              <div className="flex justify-between items-center">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    sensorData.temperature.status === 'normal'
                      ? 'bg-green-100 text-green-700'
                      : sensorData.temperature.status === 'warning'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {sensorData.temperature.status.toUpperCase()}
                </span>
                <span className="text-xs text-gray-400">
                  {sensorData.temperature.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Info Section */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-green-900 mb-2">
          About SIBOL Monitoring System
        </h3>
        <p className="text-green-800 text-sm">
          SIBOL monitors soil physico-chemical properties and root-level crop stress
          indicators in real-time. The system evaluates sensor readings against optimal
          thresholds and sends SMS alerts when values require attention. Data updates
          every 5 seconds from the Arduino-based IoT platform.
        </p>
      </div>
    </div>
  );
};
