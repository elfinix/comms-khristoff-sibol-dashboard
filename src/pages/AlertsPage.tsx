// View - Alerts and notifications page
import React from 'react';
import { useSensorContext } from '@/context/SensorContext';
import { AlertCard } from '@/app/components/AlertCard';
import { Bell, Smartphone, CheckCircle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent } from '@/app/components/ui/card';

export const AlertsPage: React.FC = () => {
  const { alerts, unacknowledgedCount, acknowledgeAlert, clearAcknowledged } =
    useSensorContext();

  const unacknowledged = alerts.filter((a) => !a.acknowledged);
  const acknowledged = alerts.filter((a) => a.acknowledged);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="h-8 w-8 text-green-600" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Alert Notifications</h2>
              <p className="text-gray-600 mt-1">
                {unacknowledgedCount} unacknowledged alert(s)
              </p>
            </div>
          </div>
          {acknowledged.length > 0 && (
            <Button variant="outline" onClick={clearAcknowledged}>
              Clear Acknowledged
            </Button>
          )}
        </div>
      </div>

      {/* SMS Alert Info */}
      <Card className="mb-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Smartphone className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">SMS Alert System</h3>
              <p className="text-sm text-gray-700">
                Critical and warning alerts are automatically sent via SMS to registered
                contacts. Acknowledge alerts below to mark them as reviewed. The system
                monitors sensor thresholds continuously to ensure crop health.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Unacknowledged Alerts */}
      {unacknowledged.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Active Alerts ({unacknowledged.length})
          </h3>
          <div className="space-y-3">
            {unacknowledged.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onAcknowledge={acknowledgeAlert}
              />
            ))}
          </div>
        </div>
      )}

      {/* Acknowledged Alerts */}
      {acknowledged.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Acknowledged ({acknowledged.length})
          </h3>
          <div className="space-y-3">
            {acknowledged.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onAcknowledge={acknowledgeAlert}
              />
            ))}
          </div>
        </div>
      )}

      {/* No Alerts State */}
      {alerts.length === 0 && (
        <div className="text-center py-12">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No Alerts
          </h3>
          <p className="text-gray-600">
            All sensor readings are within normal parameters. Your crops are healthy!
          </p>
        </div>
      )}
    </div>
  );
};
