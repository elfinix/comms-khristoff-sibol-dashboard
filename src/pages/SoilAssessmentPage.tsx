// View - Soil Physico-Chemical Assessment page
import React from 'react';
import { useSensorContext } from '@/context/SensorContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { GaugeChart } from '@/app/components/GaugeChart';
import { StatusBadge } from '@/app/components/StatusBadge';
import { Droplets, FlaskConical, Sprout, Leaf, Zap } from 'lucide-react';

export const SoilAssessmentPage: React.FC = () => {
  const { sensorData, thresholds } = useSensorContext();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Soil Physico-Chemical Assessment
        </h2>
        <p className="text-gray-600 mt-1">
          Detailed analysis of soil properties and nutrient levels
        </p>
      </div>

      {/* Soil Moisture Section */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Droplets className="h-6 w-6 text-blue-600" />
              <CardTitle>Soil Moisture</CardTitle>
            </div>
            <StatusBadge status={sensorData.moisture.status} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex justify-center">
              <GaugeChart
                value={sensorData.moisture.value}
                min={0}
                max={100}
                unit="%"
                status={sensorData.moisture.status}
                label="Water Content"
              />
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Current Value</h4>
                <p className="text-3xl font-bold text-blue-600">
                  {sensorData.moisture.value}%
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Optimal Range</h4>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-sm text-green-800">
                    <span className="font-medium">Normal:</span>{' '}
                    {thresholds.moisture.warningMin}% -{' '}
                    {thresholds.moisture.warningMax}%
                  </p>
                  <p className="text-sm text-yellow-800 mt-1">
                    <span className="font-medium">Warning:</span>{' '}
                    {thresholds.moisture.criticalMin}% -{' '}
                    {thresholds.moisture.warningMin}% or{' '}
                    {thresholds.moisture.warningMax}% -{' '}
                    {thresholds.moisture.criticalMax}%
                  </p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Interpretation</h4>
                <p className="text-sm text-gray-600">
                  Soil moisture indicates the water content available for plant roots.
                  Optimal moisture levels ensure proper nutrient uptake and healthy crop
                  growth. Low moisture can cause drought stress, while excessive
                  moisture can lead to root diseases.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Soil pH Section */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FlaskConical className="h-6 w-6 text-purple-600" />
              <CardTitle>Soil pH Level</CardTitle>
            </div>
            <StatusBadge status={sensorData.ph.status} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex justify-center">
              <GaugeChart
                value={sensorData.ph.value}
                min={4}
                max={9}
                unit="pH"
                status={sensorData.ph.status}
                label="Acidity / Alkalinity"
              />
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Current Value</h4>
                <p className="text-3xl font-bold text-purple-600">
                  {sensorData.ph.value} pH
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Optimal Range</h4>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-sm text-green-800">
                    <span className="font-medium">Normal:</span>{' '}
                    {thresholds.ph.warningMin} - {thresholds.ph.warningMax} pH
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Scale: &lt; 7 = Acidic, 7 = Neutral, &gt; 7 = Alkaline
                  </p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Interpretation</h4>
                <p className="text-sm text-gray-600">
                  Soil pH affects nutrient availability and microbial activity. Most
                  crops prefer slightly acidic to neutral soil (6.0-7.0 pH). Extreme pH
                  levels can lock essential nutrients and inhibit plant growth.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* NPK Section */}
      <Card>
        <CardHeader>
          <CardTitle>Soil NPK Nutrients</CardTitle>
          <p className="text-sm text-gray-600">
            Essential macronutrients for plant growth and development
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Nitrogen */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <Sprout className="h-5 w-5 text-green-600" />
                <h4 className="font-semibold text-gray-900">Nitrogen (N)</h4>
              </div>
              <p className="text-2xl font-bold text-green-600 mb-2">
                {sensorData.nitrogen.value} {sensorData.nitrogen.unit}
              </p>
              <StatusBadge status={sensorData.nitrogen.status} size="sm" />
              <div className="mt-4 bg-gray-50 rounded p-3">
                <p className="text-xs text-gray-600 mb-1">
                  <span className="font-medium">Optimal:</span>{' '}
                  {thresholds.nitrogen.warningMin} -{' '}
                  {thresholds.nitrogen.warningMax} mg/kg
                </p>
                <p className="text-xs text-gray-600">
                  <span className="font-medium">Function:</span> Leaf and stem growth,
                  chlorophyll production
                </p>
              </div>
            </div>

            {/* Phosphorus */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-5 w-5 text-orange-600" />
                <h4 className="font-semibold text-gray-900">Phosphorus (P)</h4>
              </div>
              <p className="text-2xl font-bold text-orange-600 mb-2">
                {sensorData.phosphorus.value} {sensorData.phosphorus.unit}
              </p>
              <StatusBadge status={sensorData.phosphorus.status} size="sm" />
              <div className="mt-4 bg-gray-50 rounded p-3">
                <p className="text-xs text-gray-600 mb-1">
                  <span className="font-medium">Optimal:</span>{' '}
                  {thresholds.phosphorus.warningMin} -{' '}
                  {thresholds.phosphorus.warningMax} mg/kg
                </p>
                <p className="text-xs text-gray-600">
                  <span className="font-medium">Function:</span> Root development,
                  flowering, fruiting
                </p>
              </div>
            </div>

            {/* Potassium */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="h-5 w-5 text-cyan-600" />
                <h4 className="font-semibold text-gray-900">Potassium (K)</h4>
              </div>
              <p className="text-2xl font-bold text-cyan-600 mb-2">
                {sensorData.potassium.value} {sensorData.potassium.unit}
              </p>
              <StatusBadge status={sensorData.potassium.status} size="sm" />
              <div className="mt-4 bg-gray-50 rounded p-3">
                <p className="text-xs text-gray-600 mb-1">
                  <span className="font-medium">Optimal:</span>{' '}
                  {thresholds.potassium.warningMin} -{' '}
                  {thresholds.potassium.warningMax} mg/kg
                </p>
                <p className="text-xs text-gray-600">
                  <span className="font-medium">Function:</span> Disease resistance,
                  water regulation
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};