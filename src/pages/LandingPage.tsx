// View - Landing/Overview page
import React from 'react';
import { Sprout, Droplets, Thermometer, Bell, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { FeatureCard } from '@/app/components/FeatureCard';
import { Footer } from '@/app/components/Footer';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about-section');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features-section');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Landing Page Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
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

            {/* Navigation Buttons */}
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={scrollToAbout}
                className="text-gray-700 hover:text-green-600"
              >
                About
              </Button>
              <Button
                variant="ghost"
                onClick={scrollToFeatures}
                className="text-gray-700 hover:text-green-600"
              >
                Features
              </Button>
              <Button
                onClick={() => onNavigate('dashboard')}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Launch App
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-700 via-green-600 to-emerald-700 text-white py-24 pb-40 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Icon */}
            <div className="flex justify-center mb-8">
              <div className="bg-white/20 backdrop-blur-sm p-6 rounded-3xl shadow-2xl border border-white/30">
                <Sprout className="h-20 w-20 text-white" />
              </div>
            </div>

            {/* Main Title */}
            <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
              SIBOL
            </h1>
            
            {/* Subtitle */}
            <div className="max-w-3xl mx-auto mb-4">
              <p className="text-2xl md:text-3xl font-semibold text-green-50">
                Smart IoT-Based Biometric Observation
              </p>
              <p className="text-2xl md:text-3xl font-semibold text-green-50">
                for Leveraged Crop Management
              </p>
            </div>

            {/* Description */}
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-12 text-green-50 leading-relaxed">
              A web-based agricultural monitoring system integrated with Arduino IoT
              platform. Monitor soil physico-chemical properties and root-level crop
              stress indicators in real-time for optimized farming decisions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                onClick={() => onNavigate('dashboard')}
                className="bg-white text-green-600 hover:bg-green-50 shadow-lg hover:shadow-xl transition-all text-lg px-8 py-6 group"
              >
                View Dashboard
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onNavigate('system-status')}
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-600 shadow-lg hover:shadow-xl transition-all text-lg px-8 py-6"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 -mb-1">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="block">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Target Users */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-gray-700">
            Designed for{' '}
            <span className="font-bold text-green-600 text-xl">Students</span>,{' '}
            <span className="font-bold text-green-600 text-xl">Farmers</span>,{' '}
            <span className="font-bold text-green-600 text-xl">Researchers</span>, and{' '}
            <span className="font-bold text-green-600 text-xl">
              Agricultural Technicians
            </span>
          </p>
        </div>
      </section>

      {/* Feature Highlights */}
      <section id="about-section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Monitoring Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real-time data collection and analysis for informed agricultural decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={Droplets}
              title="Soil Physico-Chemical Monitoring"
              description="Track moisture, pH levels, and NPK nutrients in real-time"
              color="text-blue-600"
            />
            <FeatureCard
              icon={Thermometer}
              title="Crop Stress Detection"
              description="Monitor root zone temperature to identify crop stress early"
              color="text-red-600"
            />
            <FeatureCard
              icon={Bell}
              title="SMS Alert Notifications"
              description="Instant alerts when sensor values exceed critical thresholds"
              color="text-yellow-600"
            />
            <FeatureCard
              icon={TrendingUp}
              title="Historical Data Analysis"
              description="Visualize trends and patterns for predictive insights"
              color="text-green-600"
            />
          </div>
        </div>
      </section>

      {/* What We Monitor */}
      <section id="features-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What We Monitor
            </h2>
            <p className="text-xl text-gray-600">
              Six critical parameters for optimal crop health
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { label: 'Soil Moisture', desc: 'Water content percentage', icon: Droplets, color: 'bg-blue-50 border-blue-200 text-blue-600' },
              { label: 'Soil pH', desc: 'Acidity/alkalinity balance', icon: Thermometer, color: 'bg-purple-50 border-purple-200 text-purple-600' },
              { label: 'Nitrogen (N)', desc: 'Essential macronutrient', icon: Sprout, color: 'bg-green-50 border-green-200 text-green-600' },
              { label: 'Phosphorus (P)', desc: 'Root development', icon: Sprout, color: 'bg-orange-50 border-orange-200 text-orange-600' },
              { label: 'Potassium (K)', desc: 'Disease resistance', icon: Sprout, color: 'bg-cyan-50 border-cyan-200 text-cyan-600' },
              { label: 'Root Temperature', desc: 'Stress indicator', icon: Thermometer, color: 'bg-red-50 border-red-200 text-red-600' },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`${item.color} p-6 rounded-xl border-2 text-center hover:shadow-lg transition-shadow`}
              >
                <div className="flex justify-center mb-3">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{item.label}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">6</div>
              <div className="text-xl text-green-50">Sensor Parameters</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-xl text-green-50">Real-Time Monitoring</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">5s</div>
              <div className="text-xl text-green-50">Data Update Interval</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-10">
            Begin monitoring your crops with real-time IoT sensor data
          </p>
          <Button
            size="lg"
            onClick={() => onNavigate('dashboard')}
            className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all text-lg px-10 py-6 group"
          >
            Launch Dashboard
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};