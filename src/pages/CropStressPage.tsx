// View - Crop Stress Detection page
import React from 'react';
import { useSensorContext } from '@/context/SensorContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { GaugeChart } from '@/app/components/GaugeChart';
import { StatusBadge } from '@/app/components/StatusBadge';
import { SensorChart } from '@/app/components/SensorChart';
import { Thermometer, AlertTriangle, Info } from 'lucide-react';

export const CropStressPage: React.FC = () => {
  const { sensorData, historicalData, thresholds } = useSensorContext();

  const getStressLevel = () => {
    switch (sensorData.temperature.status) {
      case 'normal':
        return { level: 'Low', color: 'text-green-600', bg: 'bg-green-50' };
      case 'warning':
        return { level: 'Moderate', color: 'text-yellow-600', bg: 'bg-yellow-50' };
      case 'critical':
        return { level: 'High', color: 'text-red-600', bg: 'bg-red-50' };
    }
  };

  const stressLevel = getStressLevel();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <Thermometer className="h-8 w-8 text-red-600" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Crop Stress Detection</h2>
            <p className="text-gray-600 mt-1">
              Root zone temperature monitoring for early stress identification
            </p>
          </div>
        </div>
      </div>

      {/* Main Temperature Display */}
      <Card className="mb-6 border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Root Zone Temperature</CardTitle>
            <StatusBadge status={sensorData.temperature.status} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Large Temperature Display */}
            <div className="flex flex-col items-center justify-center py-8">
              <div
                className={`text-7xl font-bold mb-4 ${
                  sensorData.temperature.status === 'normal'
                    ? 'text-green-600'
                    : sensorData.temperature.status === 'warning'
                    ? 'text-yellow-600'
                    : 'text-red-600'
                }`}
              >
                {sensorData.temperature.value}°C
              </div>
              <GaugeChart
                value={sensorData.temperature.value}
                min={0}
                max={40}
                unit="°C"
                status={sensorData.temperature.status}
                label="Current Temperature"
              />
            </div>

            {/* Stress Level Indicator */}
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Crop Stress Level</h4>
                <div
                  className={`${stressLevel.bg} border-2 ${
                    sensorData.temperature.status === 'critical'
                      ? 'border-red-300'
                      : sensorData.temperature.status === 'warning'
                      ? 'border-yellow-300'
                      : 'border-green-300'
                  } rounded-lg p-6 text-center`}
                >
                  <p className={`text-5xl font-bold ${stressLevel.color} mb-2`}>
                    {stressLevel.level}
                  </p>
                  <p className="text-sm text-gray-600">Stress Level</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Optimal Range</h4>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800 mb-2">
                    <span className="font-medium">Normal:</span>{' '}
                    {thresholds.temperature.warningMin}°C -{' '}
                    {thresholds.temperature.warningMax}°C
                  </p>
                  <p className="text-sm text-yellow-800 mb-2">
                    <span className="font-medium">Warning:</span>{' '}
                    {thresholds.temperature.criticalMin}°C -{' '}
                    {thresholds.temperature.warningMin}°C or{' '}
                    {thresholds.temperature.warningMax}°C -{' '}
                    {thresholds.temperature.criticalMax}°C
                  </p>
                  <p className="text-sm text-red-800">
                    <span className="font-medium">Critical:</span> &lt;{' '}
                    {thresholds.temperature.criticalMin}°C or &gt;{' '}
                    {thresholds.temperature.criticalMax}°C
                  </p>
                </div>
              </div>

              {sensorData.temperature.status !== 'normal' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-red-900 mb-1">
                      Attention Required!
                    </h4>
                    <p className="text-sm text-red-800">
                      Root zone temperature is outside optimal range. This may indicate
                      crop stress. Consider irrigation adjustments or shade management.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Temperature Trend */}
      <div className="mb-6">
        <SensorChart
          data={historicalData}
          dataKey="temperature"
          title="Root Zone Temperature - 24 Hour Trend"
          unit="°C"
          color="#ef4444"
        />
      </div>

      {/* Information Section */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-blue-600" />
            <CardTitle className="text-blue-900">
              How Root Temperature Affects Crop Health
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-blue-900">
          <p>
            <strong>Root zone temperature</strong> is a critical indicator of crop stress
            and overall plant health. Temperature directly affects:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <strong>Nutrient Uptake:</strong> Extreme temperatures can inhibit root
              absorption of water and nutrients
            </li>
            <li>
              <strong>Root Growth:</strong> Cold stress slows root development while heat
              stress can damage root tissues
            </li>
            <li>
              <strong>Microbial Activity:</strong> Temperature influences beneficial soil
              microorganisms that support plant health
            </li>
            <li>
              <strong>Water Availability:</strong> High temperatures increase evaporation
              and plant water demand
            </li>
            <li>
              <strong>Disease Susceptibility:</strong> Stressed plants are more vulnerable
              to pathogens and pests
            </li>
          </ul>
          <p className="pt-2">
            <strong>Early detection</strong> of temperature-induced stress allows for
            timely interventions such as irrigation scheduling, mulching, or shade
            provision to protect crops and maintain optimal growing conditions.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
