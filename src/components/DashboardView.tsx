import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, User, LogOut, Dumbbell, UtensilsCrossed, Sparkles, ChevronRight, PieChart, Star } from 'lucide-react';

interface DashboardViewProps {
  profile: any;
  onBack: () => void;
}

import { WorkoutFeatures } from './WorkoutFeatures';
import { MealFeatures } from './MealFeatures';

type TabType = 'dashboard' | 'workouts' | 'meals' | 'coach' | 'profile';

export function DashboardView({ profile: initialProfile, onBack }: DashboardViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [profile, setProfile] = useState(initialProfile);

  useEffect(() => {
    // Keep internal profile synced if needed, though usually stable
    setProfile(initialProfile);
  }, [initialProfile]);

  const tabs = [
    { id: 'dashboard' as TabType, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'workouts' as TabType, label: 'Workouts', icon: <Dumbbell size={20} /> },
    { id: 'meals' as TabType, label: 'Meals', icon: <UtensilsCrossed size={20} /> },
    { id: 'coach' as TabType, label: 'AI Coach', icon: <Sparkles size={20} /> },
    { id: 'profile' as TabType, label: 'Profile', icon: <User size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-app-bg flex flex-col md:flex-row text-dark-navy">
      {/* Sidebar Nav (Desktop) */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col p-6 h-screen sticky top-0">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-primary-green rounded-lg flex items-center justify-center text-white font-bold">H</div>
          <span className="text-xl font-bold tracking-tight text-dark-navy">Healthify<span className="text-primary-green">You</span></span>
        </div>
        
        <nav className="space-y-1 flex-grow">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-sm ${
                activeTab === tab.id 
                  ? 'bg-primary-green text-white shadow-lg shadow-primary-green/20' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-dark-navy'
              }`}
            >
              {tab.icon}
              {tab.label}
              {activeTab === tab.id && <ChevronRight className="ml-auto w-4 h-4" />}
            </button>
          ))}
        </nav>
        
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-rose-500 transition-colors mt-auto text-sm font-medium"
        >
          <LogOut size={18} />
          <span>Log Out</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-4 md:p-10 pb-24 md:pb-10 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="max-w-5xl mx-auto"
          >
            {activeTab === 'dashboard' && <DashboardContent profile={profile} />}
            {activeTab === 'workouts' && <WorkoutsContent profile={profile} />}
            {activeTab === 'meals' && <MealsContent profile={profile} />}
            {activeTab === 'coach' && <CoachContent profile={profile} />}
            {activeTab === 'profile' && <ProfileContent profile={profile} onBack={onBack} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Tab Bar (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200 flex items-center justify-around px-2 z-50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 min-w-[64px] transition-colors ${
              activeTab === tab.id ? 'text-primary-green' : 'text-slate-400'
            }`}
          >
            {tab.icon}
            <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label.split(' ')[0]}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function PlaceholderCard({ label }: { label: string }) {
  return (
    <div className="border-2 border-dashed border-slate-200 bg-white/50 rounded-2xl h-48 flex items-center justify-center text-slate-400 font-medium p-6 text-center">
      <div>
        <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
          <Sparkles className="w-4 h-4 text-slate-300" />
        </div>
        <p className="text-xs uppercase tracking-widest font-bold opacity-60 mb-1">Coming Soon</p>
        <p className="text-sm font-bold text-slate-600">{label}</p>
      </div>
    </div>
  );
}

function DashboardContent({ profile }: { profile: any }) {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
      <p className="text-slate-500 mb-8 font-medium">Daily health overview and vital statistics.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
          <div className="relative w-32 h-32 flex items-center justify-center mb-6">
             <PieChart className="text-primary-green w-10 h-10" />
             <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle cx="64" cy="64" r="60" fill="transparent" stroke="#F1F5F9" strokeWidth="8" />
                <circle cx="64" cy="64" r="60" fill="transparent" stroke="#00C853" strokeWidth="8" strokeDasharray="377" strokeDashoffset="60" strokeLinecap="round" />
             </svg>
          </div>
          <h3 className="font-bold text-dark-navy mb-1">Calories Remaining</h3>
          <p className="text-2xl font-bold text-primary-green">360 <span className="text-xs text-slate-400 uppercase tracking-widest">Kcal</span></p>
        </div>
        <PlaceholderCard label="Daily Goal Tracker" />
        <PlaceholderCard label="Symptom Monitor" />
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PlaceholderCard label="Sleep Cycle Analysis" />
        <PlaceholderCard label="Stress Level Trends" />
      </div>
    </div>
  );
}

function WorkoutsContent({ profile }: { profile: any }) {
  return <WorkoutFeatures profile={profile} />;
}

function MealsContent({ profile }: { profile: any }) {
  return <MealFeatures profile={profile} />;
}

function CoachContent({ profile }: { profile: any }) {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">AI Coach</h1>
      <p className="text-slate-500 mb-8 font-medium">Conversational health advisory powered by medical ML.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-dark-navy p-8 rounded-2xl text-white shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary-green rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold text-lime-accent uppercase tracking-widest">Always Online</p>
              <h3 className="text-lg font-bold">Healthify Coach</h3>
            </div>
          </div>
          <div className="space-y-4 mb-8">
            <div className="bg-white/10 p-4 rounded-xl text-sm italic opacity-60">"Based on your recent sleep data, I suggest starting your wind-down routine 15 minutes earlier tonight."</div>
          </div>
          <div className="flex gap-2">
            <div className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/40 italic flex items-center leading-none">Ask about my energy levels...</div>
            <button className="bg-primary-green p-3 rounded-xl font-bold text-sm">Send</button>
          </div>
        </div>
        <PlaceholderCard label="Biometric Analysis Summary" />
      </div>
    </div>
  );
}

interface ProfileProps {
  profile: any;
  onBack: () => void;
}

function ProfileContent({ profile, onBack }: ProfileProps) {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Profile</h1>
      <p className="text-slate-500 mb-8 font-medium">Account security and physical profile.</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center border-4 border-white shadow-md relative mb-6">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop" 
              alt="Avatar" 
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <h2 className="text-xl font-bold mb-1">{profile?.name || 'User Name'}</h2>
          <p className="text-slate-400 text-sm mb-6">{profile?.goal || 'General Health'}</p>
          
          <div className="w-full grid grid-cols-2 gap-3 mb-8">
            <div className="bg-slate-50 p-4 rounded-xl text-center border border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Activity</p>
              <p className="text-xs font-bold text-dark-navy leading-none">{profile?.activityLevel || 'N/A'}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl text-center border border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Gender</p>
              <p className="text-xs font-bold text-primary-green leading-none">{profile?.gender || 'N/A'}</p>
            </div>
          </div>
          
          <button 
            onClick={onBack}
            className="w-full py-4 bg-rose-50 text-rose-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-rose-100 transition-colors uppercase text-xs tracking-widest"
          >
            <LogOut size={16} />
            Log Out
          </button>
        </div>
        
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-dark-navy mb-6">Physical Attributes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                 <span className="text-sm font-medium text-slate-500">Height</span>
                 <span className="font-bold">{profile?.height || 0} cm</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                 <span className="text-sm font-medium text-slate-500">Weight</span>
                 <span className="font-bold">{profile?.weight || 0} kg</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                 <span className="text-sm font-medium text-slate-500">Age</span>
                 <span className="font-bold">{profile?.age || 0} years</span>
              </div>
            </div>
          </div>
          <PlaceholderCard label="Privacy & Data Sharing Control" />
        </div>
      </div>
    </div>
  );
}
