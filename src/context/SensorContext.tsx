// Presenter layer - State management
import React, { createContext, useContext, ReactNode } from 'react';
import { useSensorData } from '@/hooks/useSensorData';
import { useAlerts } from '@/hooks/useAlerts';
import { useHistoricalData } from '@/hooks/useHistoricalData';
import { SensorData, Alert, HistoricalDataPoint, SensorThreshold } from '@/types/sensor';

interface SensorContextType {
  sensorData: SensorData;
  isConnected: boolean;
  thresholds: Record<string, SensorThreshold>;
  alerts: Alert[];
  unacknowledgedCount: number;
  acknowledgeAlert: (id: string) => void;
  clearAcknowledged: () => void;
  historicalData: HistoricalDataPoint[];
}

const SensorContext = createContext<SensorContextType | undefined>(undefined);

export const SensorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { sensorData, isConnected, thresholds } = useSensorData();
  const { alerts, unacknowledgedCount, acknowledgeAlert, clearAcknowledged } = useAlerts(sensorData);
  const { historicalData } = useHistoricalData();

  return (
    <SensorContext.Provider
      value={{
        sensorData,
        isConnected,
        thresholds,
        alerts,
        unacknowledgedCount,
        acknowledgeAlert,
        clearAcknowledged,
        historicalData,
      }}
    >
      {children}
    </SensorContext.Provider>
  );
};

export const useSensorContext = () => {
  const context = useContext(SensorContext);
  if (!context) {
    throw new Error('useSensorContext must be used within SensorProvider');
  }
  return context;
};
