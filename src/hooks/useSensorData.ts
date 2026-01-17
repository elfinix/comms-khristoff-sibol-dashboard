// Service layer - Data fetching and business logic
import { useState, useEffect } from 'react';
import { SensorData, SensorReading, SensorStatus, SensorThreshold } from '@/types/sensor';

// Sensor thresholds for crop monitoring
const THRESHOLDS: Record<string, SensorThreshold> = {
  moisture: {
    min: 20,
    max: 80,
    warningMin: 25,
    warningMax: 75,
    criticalMin: 15,
    criticalMax: 85,
  },
  ph: {
    min: 5.5,
    max: 7.5,
    warningMin: 6.0,
    warningMax: 7.0,
    criticalMin: 5.0,
    criticalMax: 8.0,
  },
  nitrogen: {
    min: 20,
    max: 100,
    warningMin: 30,
    warningMax: 90,
    criticalMin: 15,
    criticalMax: 110,
  },
  phosphorus: {
    min: 15,
    max: 80,
    warningMin: 20,
    warningMax: 70,
    criticalMin: 10,
    criticalMax: 90,
  },
  potassium: {
    min: 20,
    max: 100,
    warningMin: 30,
    warningMax: 90,
    criticalMin: 15,
    criticalMax: 110,
  },
  temperature: {
    min: 15,
    max: 30,
    warningMin: 18,
    warningMax: 28,
    criticalMin: 10,
    criticalMax: 35,
  },
};

// Evaluate sensor status based on thresholds
const evaluateStatus = (value: number, threshold: SensorThreshold): SensorStatus => {
  if (value <= threshold.criticalMin || value >= threshold.criticalMax) {
    return 'critical';
  }
  if (value <= threshold.warningMin || value >= threshold.warningMax) {
    return 'warning';
  }
  return 'normal';
};

// Generate mock sensor reading
const generateReading = (
  min: number,
  max: number,
  unit: string,
  thresholdKey: string
): SensorReading => {
  const value = parseFloat((Math.random() * (max - min) + min).toFixed(2));
  const threshold = THRESHOLDS[thresholdKey];
  const status = evaluateStatus(value, threshold);
  
  return {
    value,
    unit,
    status,
    timestamp: new Date(),
  };
};

export const useSensorData = () => {
  const [sensorData, setSensorData] = useState<SensorData>({
    moisture: generateReading(15, 85, '%', 'moisture'),
    ph: generateReading(5.0, 8.0, 'pH', 'ph'),
    nitrogen: generateReading(15, 110, 'mg/kg', 'nitrogen'),
    phosphorus: generateReading(10, 90, 'mg/kg', 'phosphorus'),
    potassium: generateReading(15, 110, 'mg/kg', 'potassium'),
    temperature: generateReading(10, 35, '°C', 'temperature'),
  });

  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    // Simulate real-time updates every 5 seconds
    const interval = setInterval(() => {
      setSensorData({
        moisture: generateReading(15, 85, '%', 'moisture'),
        ph: generateReading(5.0, 8.0, 'pH', 'ph'),
        nitrogen: generateReading(15, 110, 'mg/kg', 'nitrogen'),
        phosphorus: generateReading(10, 90, 'mg/kg', 'phosphorus'),
        potassium: generateReading(15, 110, 'mg/kg', 'potassium'),
        temperature: generateReading(10, 35, '°C', 'temperature'),
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return {
    sensorData,
    isConnected,
    thresholds: THRESHOLDS,
  };
};
