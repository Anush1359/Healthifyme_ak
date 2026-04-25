import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HeartPulse, Chrome } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: { name: string; email: string; avatar: string }) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const handleGuestLogin = () => {
    onLogin({
      name: 'Guest User',
      email: 'guest@healthify.you',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop'
    });
  };

  const handleGoogleLogin = () => {
    // Simulated Google Login
    onLogin({
      name: 'John Doe',
      email: 'john.doe@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-navy to-deep-purple flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-md w-full border border-white/20"
      >
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-16 h-16 bg-primary-green rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-primary-green/20">
            <HeartPulse size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-dark-navy mb-2">Healthify<span className="text-primary-green">You</span></h1>
          <p className="text-slate-500 font-medium">Your AI Health Companion</p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 py-4 px-6 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
          >
            <Chrome className="text-blue-500" />
            Sign in with Google
          </button>
          
          <div className="flex items-center gap-4 py-2">
            <div className="flex-grow h-px bg-slate-100" />
            <span className="text-slate-300 text-xs font-bold uppercase tracking-widest">or</span>
            <div className="flex-grow h-px bg-slate-100" />
          </div>

          <button 
            onClick={handleGuestLogin}
            className="w-full py-4 px-6 rounded-2xl font-bold text-dark-navy hover:bg-slate-50 transition-all active:scale-95 border border-transparent underline underline-offset-4"
          >
            Continue as Guest
          </button>
        </div>

        <p className="mt-10 text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          By signing in, you agree to our Terms & Privacy
        </p>
      </motion.div>
    </div>
  );
}
