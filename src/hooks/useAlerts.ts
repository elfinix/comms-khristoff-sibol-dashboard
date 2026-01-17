// Service layer - Alert management logic
import { useState, useEffect } from 'react';
import { Alert, SensorData } from '@/types/sensor';

export const useAlerts = (sensorData: SensorData) => {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const newAlerts: Alert[] = [];

    // Check each sensor for warning or critical status
    Object.entries(sensorData).forEach(([sensorType, reading]) => {
      if (reading.status === 'warning' || reading.status === 'critical') {
        const alert: Alert = {
          id: `${sensorType}-${Date.now()}`,
          sensorType: sensorType as keyof SensorData,
          message: generateAlertMessage(sensorType, reading.value, reading.unit, reading.status),
          severity: reading.status,
          timestamp: reading.timestamp,
          acknowledged: false,
        };
        newAlerts.push(alert);
      }
    });

    // Add new alerts, keeping previous acknowledged ones
    setAlerts((prev) => {
      const acknowledged = prev.filter((a) => a.acknowledged);
      return [...acknowledged, ...newAlerts];
    });
  }, [sensorData]);

  const acknowledgeAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id ? { ...alert, acknowledged: true } : alert
      )
    );
  };

  const clearAcknowledged = () => {
    setAlerts((prev) => prev.filter((alert) => !alert.acknowledged));
  };

  return {
    alerts,
    unacknowledgedCount: alerts.filter((a) => !a.acknowledged).length,
    acknowledgeAlert,
    clearAcknowledged,
  };
};

function generateAlertMessage(
  sensorType: string,
  value: number,
  unit: string,
  severity: 'warning' | 'critical'
): string {
  const sensorNames: Record<string, string> = {
    moisture: 'Soil Moisture',
    ph: 'Soil pH',
    nitrogen: 'Nitrogen (N)',
    phosphorus: 'Phosphorus (P)',
    potassium: 'Potassium (K)',
    temperature: 'Root Zone Temperature',
  };

  const name = sensorNames[sensorType] || sensorType;
  const level = severity === 'critical' ? 'CRITICAL' : 'WARNING';

  return `${level}: ${name} is ${value} ${unit}. Immediate attention required.`;
}
