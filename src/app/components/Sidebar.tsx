// Sidebar navigation component
import React from 'react';
import { 
  LayoutDashboard, 
  Droplets, 
  ThermometerSun, 
  History, 
  Bell, 
  Settings, 
  Activity,
  LogOut,
  Sprout
} from 'lucide-react';
import { Badge } from './ui/badge';
import { useSensorContext } from '@/context/SensorContext';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onExitDashboard: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate, onExitDashboard }) => {
  const { unacknowledgedCount } = useSensorContext();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'soil-assessment', label: 'Soil Assessment', icon: Droplets },
    { id: 'crop-stress', label: 'Crop Stress', icon: ThermometerSun },
    { id: 'history', label: 'History', icon: History },
    { id: 'alerts', label: 'Alerts', icon: Bell, badge: unacknowledgedCount },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-72 bg-gradient-to-b from-gray-50 to-white border-r border-gray-200 h-screen sticky top-0 flex flex-col shadow-lg overflow-hidden">
      {/* Branding Section */}
      <div className="px-6 py-6 border-b border-gray-200 bg-white">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-green-600 to-green-700 p-2.5 rounded-xl shadow-md">
            <Sprout className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl text-gray-900">SIBOL</h1>
            <p className="text-xs text-gray-500 leading-tight">IoT Monitoring System</p>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <div className="flex-1 px-4 py-6 overflow-y-auto">
        <div className="mb-3 px-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Navigation</p>
        </div>
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg shadow-green-600/30'
                    : 'text-gray-700 hover:bg-white hover:shadow-md'
                }`}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-green-300 rounded-r-full" />
                )}
                
                <Icon className={`h-5 w-5 flex-shrink-0 transition-transform duration-200 ${
                  isActive ? '' : 'group-hover:scale-110'
                }`} />
                
                <span className="flex-1 text-left">{item.label}</span>
                
                {item.badge && item.badge > 0 && (
                  <Badge className={`text-xs px-2 py-0.5 font-semibold ${
                    isActive 
                      ? 'bg-white text-green-700' 
                      : 'bg-red-500 text-white'
                  }`}>
                    {item.badge}
                  </Badge>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* System Status Section */}
      <div className="px-4 pb-4">
        <button
          onClick={() => onNavigate('system-status')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
            currentPage === 'system-status'
              ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg shadow-green-600/30'
              : 'text-gray-700 hover:bg-white hover:shadow-md'
          }`}
        >
          {/* Active indicator bar */}
          {currentPage === 'system-status' && (
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-green-300 rounded-r-full" />
          )}
          
          <Activity className={`h-5 w-5 flex-shrink-0 transition-transform duration-200 ${
            currentPage === 'system-status' ? '' : 'group-hover:scale-110'
          }`} />
          
          <span className="flex-1 text-left">System Status</span>
        </button>
      </div>

      {/* Exit Dashboard Section */}
      <div className="p-4 border-t border-gray-200 bg-gradient-to-t from-gray-50 to-transparent">
        <button
          onClick={onExitDashboard}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 hover:shadow-md transition-all duration-200 group border border-transparent hover:border-red-200"
        >
          <LogOut className="h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:-translate-x-1" />
          <span className="font-semibold">Exit Dashboard</span>
        </button>
      </div>
    </aside>
  );
};