// Main application component
import React, { useState } from 'react';
import { SensorProvider } from '@/context/SensorContext';
import { Header } from './components/Header';
import { DashboardHeader } from './components/DashboardHeader';
import { Sidebar } from './components/Sidebar';
import { ExitConfirmDialog } from './components/ExitConfirmDialog';
import { LoadingScreen } from './components/LoadingScreen';
import { LandingPage } from '@/pages/LandingPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { SoilAssessmentPage } from '@/pages/SoilAssessmentPage';
import { CropStressPage } from '@/pages/CropStressPage';
import { HistoryPage } from '@/pages/HistoryPage';
import { AlertsPage } from '@/pages/AlertsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { SystemStatusPage } from '@/pages/SystemStatusPage';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showExitDialog, setShowExitDialog] = useState<boolean>(false);

  const handleNavigate = (page: string) => {
    // Show loading screen when navigating from landing to any other page
    if (currentPage === 'landing' && page !== 'landing') {
      setIsLoading(true);
      setTimeout(() => {
        setCurrentPage(page);
        setIsLoading(false);
      }, 1500); // 1.5 second loading delay
    } else {
      setCurrentPage(page);
    }
  };

  const handleExitDashboard = () => {
    setShowExitDialog(true);
  };

  const confirmExit = () => {
    setShowExitDialog(false);
    setCurrentPage('landing');
  };

  const cancelExit = () => {
    setShowExitDialog(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'dashboard':
        return <DashboardPage />;
      case 'soil-assessment':
        return <SoilAssessmentPage />;
      case 'crop-stress':
        return <CropStressPage />;
      case 'history':
        return <HistoryPage />;
      case 'alerts':
        return <AlertsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'system-status':
        return <SystemStatusPage />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  // Show loading screen during transition
  if (isLoading) {
    return (
      <SensorProvider>
        <LoadingScreen />
        <Toaster />
      </SensorProvider>
    );
  }

  // Landing page layout (no sidebar)
  if (currentPage === 'landing') {
    return (
      <SensorProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <main className="flex-1">{renderPage()}</main>
          <Toaster />
        </div>
      </SensorProvider>
    );
  }

  // Dashboard layout (with sidebar and header)
  return (
    <SensorProvider>
      <div className="min-h-screen bg-gray-50 flex">
        <Sidebar 
          currentPage={currentPage} 
          onNavigate={handleNavigate}
          onExitDashboard={handleExitDashboard}
        />
        <div className="flex-1 flex flex-col">
          <DashboardHeader />
          <main className="flex-1 overflow-auto">{renderPage()}</main>
        </div>
        <ExitConfirmDialog
          isOpen={showExitDialog}
          onConfirm={confirmExit}
          onCancel={cancelExit}
        />
        <Toaster />
      </div>
    </SensorProvider>
  );
}