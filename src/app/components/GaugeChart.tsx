// View component - Circular gauge for sensor display
import React from 'react';
import { SensorStatus } from '@/types/sensor';

interface GaugeChartProps {
  value: number;
  min: number;
  max: number;
  unit: string;
  status: SensorStatus;
  label: string;
}

export const GaugeChart: React.FC<GaugeChartProps> = ({
  value,
  min,
  max,
  unit,
  status,
  label,
}) => {
  const percentage = ((value - min) / (max - min)) * 100;
  const rotation = (percentage / 100) * 180 - 90;

  const statusColors = {
    normal: '#10b981',
    warning: '#f59e0b',
    critical: '#ef4444',
  };

  const color = statusColors[status];

  return (
    <div className="flex flex-col items-center py-4">
      <div className="relative w-56 h-32">
        {/* Background arc */}
        <svg
          className="absolute inset-0"
          viewBox="0 0 200 110"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 20 90 A 80 80 0 0 1 180 90"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 20 90 A 80 80 0 0 1 180 90"
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${(percentage / 100) * 251.2} 251.2`}
          />
        </svg>

        {/* Center value */}
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-4">
          <div className="text-3xl font-bold" style={{ color }}>
            {value}
          </div>
          <div className="text-sm text-gray-500">{unit}</div>
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-3">{label}</p>
      <p className="text-xs text-gray-400">
        Range: {min} - {max} {unit}
      </p>
    </div>
  );
};