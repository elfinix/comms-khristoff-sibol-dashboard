// View - Settings/Threshold Configuration page
import React, { useState } from 'react';
import { useSensorContext } from '@/context/SensorContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import { Switch } from '@/app/components/ui/switch';
import { Settings, Save, Bell, Smartphone } from 'lucide-react';
import { toast } from 'sonner';

export const SettingsPage: React.FC = () => {
  const { thresholds } = useSensorContext();

  // SMS Alert Settings
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [mobileNumber, setMobileNumber] = useState('+63 912 345 6789');

  // Threshold States
  const [moistureMin, setMoistureMin] = useState(thresholds.moisture.warningMin);
  const [moistureMax, setMoistureMax] = useState(thresholds.moisture.warningMax);
  const [phMin, setPhMin] = useState(thresholds.ph.warningMin);
  const [phMax, setPhMax] = useState(thresholds.ph.warningMax);
  const [nitrogenMin, setNitrogenMin] = useState(thresholds.nitrogen.warningMin);
  const [nitrogenMax, setNitrogenMax] = useState(thresholds.nitrogen.warningMax);
  const [phosphorusMin, setPhosphorusMin] = useState(thresholds.phosphorus.warningMin);
  const [phosphorusMax, setPhosphorusMax] = useState(thresholds.phosphorus.warningMax);
  const [potassiumMin, setPotassiumMin] = useState(thresholds.potassium.warningMin);
  const [potassiumMax, setPotassiumMax] = useState(thresholds.potassium.warningMax);
  const [temperatureMin, setTemperatureMin] = useState(
    thresholds.temperature.warningMin
  );
  const [temperatureMax, setTemperatureMax] = useState(
    thresholds.temperature.warningMax
  );

  const handleSaveChanges = () => {
    // In a real app, this would update the backend configuration
    toast.success('Settings saved successfully!', {
      description: 'Threshold configurations have been updated.',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex items-center gap-3">
        <Settings className="h-8 w-8 text-green-600" />
        <div>
          <h2 className="text-2xl font-bold text-gray-900">System Settings</h2>
          <p className="text-gray-600 mt-1">
            Configure sensor thresholds and notification preferences
          </p>
        </div>
      </div>

      {/* SMS Alert Configuration */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-green-600" />
            <CardTitle>SMS Alert Notifications</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-gray-500" />
              <div>
                <Label className="text-base font-medium">Enable SMS Alerts</Label>
                <p className="text-sm text-gray-500">
                  Receive notifications when sensors exceed thresholds
                </p>
              </div>
            </div>
            <Switch checked={smsEnabled} onCheckedChange={setSmsEnabled} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mobile">Mobile Number</Label>
            <Input
              id="mobile"
              type="tel"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="+63 912 345 6789"
              disabled={!smsEnabled}
            />
            <p className="text-xs text-gray-500">
              Format: +[Country Code] [Number] (e.g., +63 912 345 6789)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Threshold Configuration */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Sensor Threshold Configuration</CardTitle>
          <p className="text-sm text-gray-600">
            Set optimal ranges for each sensor parameter
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Soil Moisture */}
            <div className="border-b pb-6">
              <h4 className="font-semibold text-gray-900 mb-4">Soil Moisture (%)</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="moisture-min">Minimum Threshold</Label>
                  <Input
                    id="moisture-min"
                    type="number"
                    value={moistureMin}
                    onChange={(e) => setMoistureMin(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="moisture-max">Maximum Threshold</Label>
                  <Input
                    id="moisture-max"
                    type="number"
                    value={moistureMax}
                    onChange={(e) => setMoistureMax(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>

            {/* Soil pH */}
            <div className="border-b pb-6">
              <h4 className="font-semibold text-gray-900 mb-4">Soil pH</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ph-min">Minimum Threshold</Label>
                  <Input
                    id="ph-min"
                    type="number"
                    step="0.1"
                    value={phMin}
                    onChange={(e) => setPhMin(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ph-max">Maximum Threshold</Label>
                  <Input
                    id="ph-max"
                    type="number"
                    step="0.1"
                    value={phMax}
                    onChange={(e) => setPhMax(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>

            {/* Nitrogen */}
            <div className="border-b pb-6">
              <h4 className="font-semibold text-gray-900 mb-4">Nitrogen (mg/kg)</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nitrogen-min">Minimum Threshold</Label>
                  <Input
                    id="nitrogen-min"
                    type="number"
                    value={nitrogenMin}
                    onChange={(e) => setNitrogenMin(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nitrogen-max">Maximum Threshold</Label>
                  <Input
                    id="nitrogen-max"
                    type="number"
                    value={nitrogenMax}
                    onChange={(e) => setNitrogenMax(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>

            {/* Phosphorus */}
            <div className="border-b pb-6">
              <h4 className="font-semibold text-gray-900 mb-4">
                Phosphorus (mg/kg)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phosphorus-min">Minimum Threshold</Label>
                  <Input
                    id="phosphorus-min"
                    type="number"
                    value={phosphorusMin}
                    onChange={(e) => setPhosphorusMin(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phosphorus-max">Maximum Threshold</Label>
                  <Input
                    id="phosphorus-max"
                    type="number"
                    value={phosphorusMax}
                    onChange={(e) => setPhosphorusMax(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>

            {/* Potassium */}
            <div className="border-b pb-6">
              <h4 className="font-semibold text-gray-900 mb-4">Potassium (mg/kg)</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="potassium-min">Minimum Threshold</Label>
                  <Input
                    id="potassium-min"
                    type="number"
                    value={potassiumMin}
                    onChange={(e) => setPotassiumMin(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="potassium-max">Maximum Threshold</Label>
                  <Input
                    id="potassium-max"
                    type="number"
                    value={potassiumMax}
                    onChange={(e) => setPotassiumMax(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>

            {/* Root Temperature */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">
                Root Zone Temperature (°C)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="temperature-min">Minimum Threshold</Label>
                  <Input
                    id="temperature-min"
                    type="number"
                    value={temperatureMin}
                    onChange={(e) => setTemperatureMin(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="temperature-max">Maximum Threshold</Label>
                  <Input
                    id="temperature-max"
                    type="number"
                    value={temperatureMax}
                    onChange={(e) => setTemperatureMax(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-4">
        <Button variant="outline" onClick={() => window.location.reload()}>
          Reset to Defaults
        </Button>
        <Button onClick={handleSaveChanges} className="bg-green-600 hover:bg-green-700">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
};
