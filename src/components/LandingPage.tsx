import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeartPulse, Check, ArrowRight, Star, Quote, PlayCircle, Zap, Tablet, Smartphone, Bell, BarChart3, Bot, Calendar, Utensils, Menu, X } from 'lucide-react';

interface NavbarProps {
  onGetStarted: () => void;
}

export function Navbar({ onGetStarted }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 h-16 flex items-center">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-green rounded-lg flex items-center justify-center text-white font-bold">H</div>
          <span className="text-xl font-bold tracking-tight text-dark-navy">Healthify<span className="text-primary-green">You</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-primary-green transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-primary-green transition-colors">How it Works</a>
          <a href="#pricing" className="hover:text-primary-green transition-colors">Pricing</a>
          <a href="#testimonials" className="hover:text-primary-green transition-colors">Reviews</a>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={onGetStarted}
            className="hidden sm:block px-5 py-2 bg-primary-green text-white rounded-full hover:bg-green-600 transition-colors font-medium shadow-sm active:scale-95"
          >
            Get Started
          </button>
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-16 left-0 right-0 bg-white border-b border-slate-200 md:hidden overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4 text-slate-600 font-medium">
              <a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>How it Works</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)}>Pricing</a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <button 
                onClick={onGetStarted}
                className="w-full py-3 bg-primary-green text-white rounded-xl font-bold"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Hero({ onGetStarted }: NavbarProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-dark-navy to-deep-purple text-white">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-green/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-lime-accent/5 rounded-full blur-[100px]" />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-primary-green/20 text-lime-accent text-xs font-bold uppercase tracking-wider mb-6 border border-primary-green/30">
              Hackathon Edition v1.0
            </span>
            <h1 className="text-4xl md:text-7xl font-extrabold leading-tight mb-6 text-slate-200">
              Your AI-Powered <br/><span className="text-primary-green">Health Companion</span>
            </h1>
            <p className="text-white/70 text-lg max-w-lg mb-8 leading-relaxed">
              Optimize your wellness journey with real-time biometric tracking, personalized AI workout plans, and comprehensive nutritional insights.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={onGetStarted}
                className="w-full sm:w-auto px-8 py-4 bg-primary-green text-white rounded-xl font-bold hover:bg-green-500 shadow-xl shadow-primary-green/20 transition-all hover:-translate-y-1"
              >
                Launch Dashboard
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl font-semibold hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                <PlayCircle className="w-5 h-5 text-lime-accent" />
                Watch Demo
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" 
                 alt="App Dashboard Preview" 
                 className="w-full h-auto rounded-xl opacity-90"
               />
            </div>
            
            <div className="absolute -top-10 -right-10 bg-white p-4 rounded-xl shadow-2xl border border-slate-100 flex items-center gap-3">
              <div className="p-2 bg-primary-green/10 text-primary-green rounded-lg">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Daily Health Score</p>
                <p className="text-sm font-bold text-dark-navy">94 / 100</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    title: "Workout Planner",
    desc: "AI-driven routine generator based on your specific health goals.",
    icon: "📊",
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Calorie Tracker",
    desc: "Snap a photo of food for instant logging and nutritional breakdown.",
    icon: "🍎",
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Smart Dashboard",
    desc: "A consolidated view of all your health metrics in one place.",
    icon: "📱",
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "AI Coach Sync",
    desc: "Direct integration with FitBit, Apple Watch & other wearables.",
    icon: "⌚",
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Progress Analytics",
    desc: "Deep-dive into trend lines and biometrics for peak performance.",
    icon: "📈",
    color: "bg-cyan-100 text-cyan-600"
  },
  {
    title: "Email Reports",
    desc: "Weekly performance digests designed for sharing with your doctor.",
    icon: "✉️",
    color: "bg-rose-100 text-rose-600"
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Professional Health Management</h2>
          <p className="text-slate-500 text-lg">Sophisticated tools designed for those serious about their wellness.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white p-8 rounded-xl border border-slate-200 hover:border-green-300 transition-all hover:shadow-md group"
            >
              <div className={`w-10 h-10 rounded flex items-center justify-center text-xl mb-4 ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Connect", desc: "Sync your wearable devices or start tracking manually in seconds." },
  { title: "Analyze", desc: "Our AI processes your data to understand your unique physiology." },
  { title: "Optimize", desc: "Receive personalized plans for movement, nutrition, and recovery." },
  { title: "Succeed", desc: "Watch your health score climb as you hit your personalized targets." }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h4 className="text-xs font-bold uppercase text-slate-400 tracking-widest mb-2">The Process</h4>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">A simple, effective journey</h2>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line for desktop */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-200 -z-10 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  className="w-10 h-10 rounded-full bg-green-600 text-white font-bold flex items-center justify-center text-sm shadow-lg mb-4 border-4 border-white"
                >
                  {idx + 1}
                </motion.div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">{step.title}</h3>
                <p className="text-[11px] text-slate-500 px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const tiers = [
  {
    name: "Basic",
    price: "$0",
    desc: "For those getting started",
    features: ["Standard Workout Plans", "Nutritional Tracking", "Basic Dashboard"],
    cta: "Join Free",
    popular: false
  },
  {
    name: "Pro",
    price: "$19",
    desc: "Best for active health seekers",
    features: ["AI Workout Planner", "Smart Calorie Tracker", "Advanced Analytics", "Wearable Device Sync"],
    cta: "Start Pro Trial",
    popular: true
  },
  {
    name: "Elite",
    price: "$49",
    desc: "Full performance optimization",
    features: ["Everything in Pro", "AI Coach Live Chat", "Weekly MD Consultation", "Custom Meal Prep AI"],
    cta: "Go Elite",
    popular: false
  }
];

export function Pricing({ onGetStarted }: NavbarProps) {
  return (
    <section id="pricing" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Membership Tiers</h2>
          <p className="text-slate-400 text-lg">Invest in your longevity with precision health.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-10 rounded-2xl border transition-all ${tier.popular ? 'bg-green-600 border-green-400 shadow-2xl scale-105 z-10' : 'bg-white/10 border-white/10'}`}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                   <h3 className="text-xs font-bold uppercase tracking-widest mb-1 opacity-60">{tier.name}</h3>
                   <div className="flex items-baseline gap-1">
                     <span className="text-4xl font-extrabold">{tier.price}</span>
                     <span className="text-xs opacity-60">/mo</span>
                   </div>
                </div>
                {tier.popular && (
                  <span className="px-2 py-1 bg-white text-green-700 text-[10px] font-bold rounded uppercase">Popular</span>
                )}
              </div>
              
              <p className={`text-sm mb-8 ${tier.popular ? 'text-green-100' : 'text-slate-400'}`}>{tier.desc}</p>
              
              <ul className="space-y-4 mb-10 text-sm">
                {tier.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className={`w-4 h-4 ${tier.popular ? 'text-white' : 'text-green-500'}`} />
                    <span className="opacity-90">{f}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={onGetStarted}
                className={`w-full py-4 rounded-xl font-bold transition-all text-sm ${tier.popular ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white text-slate-900 hover:bg-slate-100'}`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  { name: "Sarah K.", content: "Changed my morning routine entirely! The tracking is seamless.", rating: 5 },
  { name: "James M.", content: "The AI coach is surprisingly smart. It pushes me just enough.", rating: 5 },
  { name: "Elena R.", content: "My doctor loved the PDF reports. It made our consult so much more efficient.", rating: 5 }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Trusted by Professionals</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-slate-200 p-6 rounded-xl hover:shadow-sm transition-shadow"
            >
              <div className="flex text-yellow-500 text-xs mb-3">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-sm italic text-slate-700 leading-relaxed mb-4">&quot;{t.content}&quot;</p>
              <p className="text-[10px] font-bold text-slate-900 uppercase tracking-wider">- {t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTABanner({ onGetStarted }: NavbarProps) {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8">Start your transformation today.</h2>
        <button 
          onClick={onGetStarted}
          className="bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl shadow-green-100 flex items-center gap-3 mx-auto active:scale-95"
        >
          Get Started Now
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 p-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
          <div>
            <p className="text-[10px] font-bold uppercase text-slate-400 mb-4 tracking-widest">Company</p>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="hover:text-green-600 cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-green-600 cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-green-600 cursor-pointer transition-colors">Blog</li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-slate-400 mb-4 tracking-widest">Resources</p>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="hover:text-green-600 cursor-pointer transition-colors">Health Blog</li>
              <li className="hover:text-green-600 cursor-pointer transition-colors">Help Center</li>
              <li className="hover:text-green-600 cursor-pointer transition-colors">Community</li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-slate-400 mb-4 tracking-widest">Legal</p>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="hover:text-green-600 cursor-pointer transition-colors">Privacy</li>
              <li className="hover:text-green-600 cursor-pointer transition-colors">HIPAA Compliance</li>
              <li className="hover:text-green-600 cursor-pointer transition-colors">Terms</li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-slate-400 mb-4 tracking-widest">Social</p>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="hover:text-green-600 cursor-pointer transition-colors">Twitter</li>
              <li className="hover:text-green-600 cursor-pointer transition-colors">Instagram</li>
              <li className="hover:text-green-600 cursor-pointer transition-colors">LinkedIn</li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-slate-100 pt-8 text-[11px] text-slate-400">
          <p>© 2024 HealthifyYou Inc. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Made with ❤️ for your heart.</p>
        </div>
      </div>
    </footer>
  );
}
