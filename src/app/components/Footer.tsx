// View component - Application footer
import React from 'react';
import { Sprout } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-green-600 p-2 rounded-lg">
                <Sprout className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg">SIBOL</span>
            </div>
            <p className="text-sm text-gray-600">
              Smart IoT-Based Biometric Observation for Leveraged Crop Management
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Dashboard</li>
              <li>Soil Assessment</li>
              <li>Crop Stress</li>
              <li>Alerts</li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">System Info</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Arduino IoT Platform</li>
              <li>Real-time Monitoring</li>
              <li>SMS Alert System</li>
              <li>Version 1.0.0</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} SIBOL. Agricultural monitoring system for students,
          farmers, and researchers.
        </div>
      </div>
    </footer>
  );
};
