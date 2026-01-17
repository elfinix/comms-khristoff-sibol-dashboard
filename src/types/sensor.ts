// Type definitions for SIBOL sensor data

export type SensorStatus = 'normal' | 'warning' | 'critical';

export interface SensorReading {
  value: number;
  unit: string;
  status: SensorStatus;
  timestamp: Date;
}

export interface SensorThreshold {
  min: number;
  max: number;
  warningMin: number;
  warningMax: number;
  criticalMin: number;
  criticalMax: number;
}

export interface SensorData {
  moisture: SensorReading;
  ph: SensorReading;
  nitrogen: SensorReading;
  phosphorus: SensorReading;
  potassium: SensorReading;
  temperature: SensorReading;
}

export interface Alert {
  id: string;
  sensorType: keyof SensorData;
  message: string;
  severity: SensorStatus;
  timestamp: Date;
  acknowledged: boolean;
}

export interface HistoricalDataPoint {
  timestamp: Date;
  moisture: number;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
}
