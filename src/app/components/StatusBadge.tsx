// View component - Status indicator
import React from 'react';
import { SensorStatus } from '@/types/sensor';
import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: SensorStatus;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  const iconSizes = {
    sm: 12,
    md: 16,
    lg: 20,
  };

  const config = {
    normal: {
      bg: 'bg-green-100 border-green-300',
      text: 'text-green-800',
      icon: CheckCircle,
      label: 'Normal',
    },
    warning: {
      bg: 'bg-yellow-100 border-yellow-300',
      text: 'text-yellow-800',
      icon: AlertTriangle,
      label: 'Warning',
    },
    critical: {
      bg: 'bg-red-100 border-red-300',
      text: 'text-red-800',
      icon: AlertCircle,
      label: 'Critical',
    },
  };

  const { bg, text, icon: Icon, label } = config[status];

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border ${bg} ${text} ${sizeClasses[size]} font-medium`}
    >
      <Icon size={iconSizes[size]} />
      <span>{label}</span>
    </div>
  );
};
