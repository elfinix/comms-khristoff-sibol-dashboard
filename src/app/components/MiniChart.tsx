// View component - Small inline chart for cards
import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { HistoricalDataPoint } from '@/types/sensor';

interface MiniChartProps {
  data: HistoricalDataPoint[];
  dataKey: keyof Omit<HistoricalDataPoint, 'timestamp'>;
  color?: string;
}

export const MiniChart: React.FC<MiniChartProps> = ({
  data,
  dataKey,
  color = '#10b981',
}) => {
  const chartData = data.slice(-12).map((point) => ({
    value: point[dataKey],
  }));

  return (
    <ResponsiveContainer width="100%" height={60}>
      <LineChart data={chartData}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
