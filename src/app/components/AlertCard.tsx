// View component - Alert notification card
import React from 'react';
import { Alert } from '@/types/sensor';
import { AlertCircle, AlertTriangle, CheckCircle, Check } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';

interface AlertCardProps {
  alert: Alert;
  onAcknowledge: (id: string) => void;
}

export const AlertCard: React.FC<AlertCardProps> = ({ alert, onAcknowledge }) => {
  const config = {
    normal: {
      bg: 'bg-green-50 border-green-200',
      icon: CheckCircle,
      iconColor: 'text-green-600',
    },
    warning: {
      bg: 'bg-yellow-50 border-yellow-200',
      icon: AlertTriangle,
      iconColor: 'text-yellow-600',
    },
    critical: {
      bg: 'bg-red-50 border-red-200',
      icon: AlertCircle,
      iconColor: 'text-red-600',
    },
  };

  const { bg, icon: Icon, iconColor } = config[alert.severity];

  return (
    <Card className={`${bg} border ${alert.acknowledged ? 'opacity-60' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Icon className={`h-5 w-5 ${iconColor} flex-shrink-0 mt-0.5`} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900">{alert.message}</p>
            <p className="text-xs text-gray-500 mt-1">
              {alert.timestamp.toLocaleString()}
            </p>
            {alert.acknowledged && (
              <p className="text-xs text-green-600 mt-1 font-medium">
                ✓ Acknowledged
              </p>
            )}
          </div>
          {!alert.acknowledged && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onAcknowledge(alert.id)}
              className="flex-shrink-0 hover:bg-white hover:shadow-sm"
            >
              <Check className="h-4 w-4 text-green-600" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};