/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, Hero, Features, HowItWorks, Pricing, Testimonials, CTABanner, Footer } from './components/LandingPage';
import { DashboardView } from './components/DashboardView';
import { LoginScreen } from './components/LoginScreen';
import { OnboardingWizard } from './components/OnboardingWizard';

type ViewType = 'landing' | 'login' | 'onboarding' | 'app';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [user, setUser] = useState<{ name: string; email: string; avatar: string } | null>(null);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfile(parsed);
      setUser({ name: parsed.name, email: 'user@gmail.com', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop' });
      setCurrentView('app');
    }
  }, []);

  const handleStartLanding = () => {
    setCurrentView('login');
    window.scrollTo(0, 0);
  };

  const handleLogin = (userInfo: { name: string; email: string; avatar: string }) => {
    setUser(userInfo);
    setCurrentView('onboarding');
  };

  const handleOnboardingComplete = (completedProfile: any) => {
    localStorage.setItem('userProfile', JSON.stringify(completedProfile));
    setProfile(completedProfile);
    setCurrentView('app');
  };

  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    setProfile(null);
    setUser(null);
    setCurrentView('landing');
  };

  return (
    <div className="min-h-screen font-sans">
      <AnimatePresence mode="wait">
        {currentView === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <Navbar onGetStarted={handleStartLanding} />
            <main>
              <Hero onGetStarted={handleStartLanding} />
              <Features />
              <HowItWorks />
              <Pricing onGetStarted={handleStartLanding} />
              <Testimonials />
              <CTABanner onGetStarted={handleStartLanding} />
            </main>
            <Footer />
          </motion.div>
        )}

        {currentView === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LoginScreen onLogin={handleLogin} />
          </motion.div>
        )}

        {currentView === 'onboarding' && user && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <OnboardingWizard initialUser={user} onComplete={handleOnboardingComplete} />
          </motion.div>
        )}

        {currentView === 'app' && profile && (
          <motion.div
            key="app"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
          >
            <DashboardView profile={profile} onBack={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

