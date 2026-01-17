// Service layer - Historical data management
import { useState, useEffect } from 'react';
import { HistoricalDataPoint } from '@/types/sensor';

export const useHistoricalData = () => {
  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>([]);

  useEffect(() => {
    // Generate mock historical data for the last 24 hours
    const data: HistoricalDataPoint[] = [];
    const now = new Date();

    for (let i = 24; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
      data.push({
        timestamp,
        moisture: parseFloat((Math.random() * 30 + 40).toFixed(2)),
        ph: parseFloat((Math.random() * 1.5 + 6.0).toFixed(2)),
        nitrogen: parseFloat((Math.random() * 40 + 50).toFixed(2)),
        phosphorus: parseFloat((Math.random() * 30 + 35).toFixed(2)),
        potassium: parseFloat((Math.random() * 40 + 50).toFixed(2)),
        temperature: parseFloat((Math.random() * 8 + 20).toFixed(2)),
      });
    }

    setHistoricalData(data);

    // Update with new data point every minute
    const interval = setInterval(() => {
      setHistoricalData((prev) => {
        const newPoint: HistoricalDataPoint = {
          timestamp: new Date(),
          moisture: parseFloat((Math.random() * 30 + 40).toFixed(2)),
          ph: parseFloat((Math.random() * 1.5 + 6.0).toFixed(2)),
          nitrogen: parseFloat((Math.random() * 40 + 50).toFixed(2)),
          phosphorus: parseFloat((Math.random() * 30 + 35).toFixed(2)),
          potassium: parseFloat((Math.random() * 40 + 50).toFixed(2)),
          temperature: parseFloat((Math.random() * 8 + 20).toFixed(2)),
        };
        return [...prev.slice(1), newPoint];
      });
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return { historicalData };
};
