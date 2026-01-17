// Loading screen component for page transitions
import React from 'react';
import { Sprout, Loader2 } from 'lucide-react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-500 to-emerald-600 flex items-center justify-center">
      <div className="text-center">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-3xl shadow-2xl border border-white/30 animate-pulse">
            <Sprout className="h-16 w-16 text-white" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-white mb-4">SIBOL</h1>
        
        {/* Loading Spinner */}
        <div className="flex items-center justify-center gap-3 text-white">
          <Loader2 className="h-6 w-6 animate-spin" />
          <p className="text-lg text-green-50">Loading Dashboard...</p>
        </div>

        {/* Progress Indicator */}
        <div className="mt-8 max-w-xs mx-auto">
          <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full animate-loading-bar" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes loading-bar {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
        .animate-loading-bar {
          animation: loading-bar 1.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};
