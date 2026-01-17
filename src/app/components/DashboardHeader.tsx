// Dashboard header component (simpler than the old header)
import React from 'react';
import { Sprout, Activity } from 'lucide-react';
import { useSensorContext } from '@/context/SensorContext';

export const DashboardHeader: React.FC = () => {
  const { isConnected } = useSensorContext();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="bg-green-600 p-2 rounded-lg">
              <Sprout className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-900">SIBOL</h1>
              <p className="text-xs text-gray-500">Smart IoT Biometric Observation</p>
            </div>
          </div>

          {/* Connection Status */}
          <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-50">
            <Activity
              className={`h-5 w-5 ${isConnected ? 'text-green-500 animate-pulse' : 'text-red-500'}`}
            />
            <div className="flex flex-col">
              <span className={`text-sm font-medium ${isConnected ? 'text-green-700' : 'text-red-700'}`}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
              <span className="text-xs text-gray-500">
                {isConnected ? 'IoT Sensors Active' : 'No Connection'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
