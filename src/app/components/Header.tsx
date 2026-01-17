// View component - Application header
import React from 'react';
import { Sprout, Bell, Activity } from 'lucide-react';
import { Badge } from './ui/badge';
import { useSensorContext } from '@/context/SensorContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const { unacknowledgedCount, isConnected } = useSensorContext();

  const navItems = [
    { id: 'landing', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'soil-assessment', label: 'Soil Assessment' },
    { id: 'crop-stress', label: 'Crop Stress' },
    { id: 'history', label: 'History' },
    { id: 'alerts', label: 'Alerts', badge: unacknowledgedCount },
    { id: 'settings', label: 'Settings' },
    { id: 'system-status', label: 'System' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => onNavigate('landing')}
          >
            <div className="bg-green-600 p-2 rounded-lg">
              <Sprout className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-900">SIBOL</h1>
              <p className="text-xs text-gray-500">Smart IoT Biometric Observation</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {item.label}
                {item.badge && item.badge > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0 min-w-5 h-5 flex items-center justify-center">
                    {item.badge}
                  </Badge>
                )}
              </button>
            ))}
          </nav>

          {/* Connection Status */}
          <div className="flex items-center gap-2">
            <Activity
              className={`h-5 w-5 ${isConnected ? 'text-green-500' : 'text-red-500'}`}
            />
            <span className="text-sm text-gray-600">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};