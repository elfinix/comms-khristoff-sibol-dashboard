// View component - Individual sensor display
import React from 'react';
import { SensorReading } from '@/types/sensor';
import { StatusBadge } from './StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LucideIcon } from 'lucide-react';

interface SensorCardProps {
  title: string;
  icon: LucideIcon;
  reading: SensorReading;
  description?: string;
}

export const SensorCard: React.FC<SensorCardProps> = ({
  title,
  icon: Icon,
  reading,
  description,
}) => {
  const statusColors = {
    normal: 'text-green-600',
    warning: 'text-yellow-600',
    critical: 'text-red-600',
  };

  return (
    <Card className="transition-shadow hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-5 w-5 text-gray-500" />
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <div className={`text-3xl font-bold ${statusColors[reading.status]}`}>
              {reading.value} <span className="text-lg">{reading.unit}</span>
            </div>
            {description && (
              <p className="text-xs text-gray-500 mt-1">{description}</p>
            )}
          </div>
          <div className="flex items-center justify-between">
            <StatusBadge status={reading.status} size="sm" />
            <span className="text-xs text-gray-400">
              {reading.timestamp.toLocaleTimeString()}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
