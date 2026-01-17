// View - System Status / Device Info page
import React from 'react';
import { useSensorContext } from '@/context/SensorContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import {
  Activity,
  Wifi,
  HardDrive,
  Cpu,
  CheckCircle,
  AlertCircle,
  Clock,
  Zap,
} from 'lucide-react';

export const SystemStatusPage: React.FC = () => {
  const { isConnected, sensorData } = useSensorContext();

  const lastSync = new Date();

  // Mock sensor availability
  const sensorStatus = {
    moisture: true,
    ph: true,
    nitrogen: true,
    phosphorus: true,
    potassium: true,
    temperature: true,
  };

  const allSensorsOperational = Object.values(sensorStatus).every((status) => status);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex items-center gap-3">
        <Activity className="h-8 w-8 text-green-600" />
        <div>
          <h2 className="text-2xl font-bold text-gray-900">System Status</h2>
          <p className="text-gray-600 mt-1">
            Arduino IoT platform and sensor health monitoring
          </p>
        </div>
      </div>

      {/* Connection Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Device Status</p>
                <p
                  className={`text-2xl font-bold ${
                    isConnected ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {isConnected ? 'Online' : 'Offline'}
                </p>
              </div>
              <div
                className={`p-3 rounded-full ${
                  isConnected ? 'bg-green-100' : 'bg-red-100'
                }`}
              >
                <Wifi
                  className={`h-6 w-6 ${
                    isConnected ? 'text-green-600' : 'text-red-600'
                  }`}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Last Sync</p>
                <p className="text-lg font-bold text-gray-900">
                  {lastSync.toLocaleTimeString()}
                </p>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Sensors</p>
                <p className="text-2xl font-bold text-green-600">6 / 6</p>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">System Health</p>
                <p className="text-2xl font-bold text-green-600">Excellent</p>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Device Information */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-green-600" />
            <CardTitle>Arduino Device Information</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-600">Device Model</span>
                <span className="text-sm font-medium">Arduino Uno R3</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-600">Firmware Version</span>
                <span className="text-sm font-medium">v2.1.0</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-600">Board ID</span>
                <span className="text-sm font-medium">SIBOL-ARD-001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Connection Type</span>
                <span className="text-sm font-medium">WiFi (2.4GHz)</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-600">Uptime</span>
                <span className="text-sm font-medium">5 days, 12 hours</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-600">Data Rate</span>
                <span className="text-sm font-medium">Every 5 seconds</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-600">Storage Used</span>
                <span className="text-sm font-medium">24 / 32 KB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Power Status</span>
                <span className="text-sm font-medium text-green-600">Stable</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sensor Availability */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <HardDrive className="h-5 w-5 text-green-600" />
            <CardTitle>Sensor Availability</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(sensorStatus).map(([sensor, status]) => (
              <div
                key={sensor}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  status
                    ? 'bg-green-50 border-green-200'
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div>
                  <p className="font-medium text-gray-900 capitalize">
                    {sensor.replace(/([A-Z])/g, ' $1').trim()}
                  </p>
                  <p className="text-xs text-gray-600">
                    {status ? 'Operational' : 'Offline'}
                  </p>
                </div>
                {status ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-600" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Diagnostic Summary */}
      <Card className={allSensorsOperational ? 'bg-green-50' : 'bg-yellow-50'}>
        <CardHeader>
          <CardTitle
            className={allSensorsOperational ? 'text-green-900' : 'text-yellow-900'}
          >
            Diagnostic Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {allSensorsOperational ? (
              <>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-green-900">
                    All sensors are operational and transmitting data normally
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-green-900">
                    Device connection is stable with no packet loss detected
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-green-900">
                    Power supply is within normal operating range
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-green-900">
                    No firmware updates required at this time
                  </p>
                </div>
              </>
            ) : (
              <div className="flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-yellow-900">
                  Some sensors are offline. Please check device connections.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
