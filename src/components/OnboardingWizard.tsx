import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Check, Weight, Ruler, Target, Utensils, Apple } from 'lucide-react';

interface OnboardingWizardProps {
  initialUser: { name: string; email: string; avatar: string };
  onComplete: (profile: any) => void;
}

export function OnboardingWizard({ initialUser, onComplete }: OnboardingWizardProps) {
  const [step, setStep] = useState(1);
  const totalStepsCount = 5;

  const [formData, setFormData] = useState({
    name: initialUser.name,
    dob: '',
    gender: 'Male',
    weight: 75,
    weightUnit: 'kg',
    height: 175,
    heightUnit: 'cm',
    goal: 'Stay Fit',
    targetWeight: 75,
    timeline: '3 months',
    activityLevel: 'Moderate',
    dietaryPrefs: [] as string[],
    allergies: [] as string[],
    waterGoal: 2.5
  });

  const [bmi, setBmi] = useState(0);

  useEffect(() => {
    let weight = formData.weight;
    let height = formData.height;

    // Normalize to kg/cm for calculation
    if (formData.weightUnit === 'lb') weight = weight * 0.453592;
    if (formData.heightUnit === 'ft') height = height * 30.48;

    const bmiValue = weight / ((height / 100) * (height / 100));
    setBmi(parseFloat(bmiValue.toFixed(1)));
  }, [formData.weight, formData.height, formData.weightUnit, formData.heightUnit]);

  const getBmiCategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'bg-blue-500' };
    if (val < 25) return { label: 'Normal', color: 'bg-green-500' };
    if (val < 30) return { label: 'Overweight', color: 'bg-orange-500' };
    return { label: 'Obese', color: 'bg-red-500' };
  };

  const calculateResults = () => {
    let weight = formData.weight;
    let height = formData.height;
    if (formData.weightUnit === 'lb') weight = weight * 0.453592;
    if (formData.heightUnit === 'ft') height = height * 30.48;

    // Age calculation
    const birthYear = formData.dob ? new Date(formData.dob).getFullYear() : 1990;
    const age = new Date().getFullYear() - birthYear;

    // Mifflin-St Jeor Equation
    let bmr = 0;
    if (formData.gender === 'Male') {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    const activityMultipliers: any = {
      'Sedentary': 1.2,
      'Light': 1.375,
      'Moderate': 1.55,
      'Very Active': 1.725,
      'Athlete': 1.9
    };

    let maintenanceCalories = bmr * activityMultipliers[formData.activityLevel];
    let dailyCalories = maintenanceCalories;

    if (formData.goal === 'Lose Weight') dailyCalories -= 500;
    if (formData.goal === 'Gain Weight' || formData.goal === 'Build Muscle') dailyCalories += 300;

    const protein = (dailyCalories * 0.3) / 4;
    const carbs = (dailyCalories * 0.45) / 4;
    const fats = (dailyCalories * 0.25) / 9;

    return {
      ...formData,
      bmi,
      dailyCalories: Math.round(dailyCalories),
      macros: {
        protein: Math.round(protein),
        carbs: Math.round(carbs),
        fats: Math.round(fats)
      }
    };
  };

  const handleNext = () => {
    if (step < totalStepsCount) setStep(step + 1);
    else onComplete(calculateResults());
  };

  const toggleChip = (list: string[], val: string, key: string) => {
    const newList = list.includes(val) ? list.filter(i => i !== val) : [...list, val];
    setFormData({ ...formData, [key]: newList });
  };

  return (
    <div className="min-h-screen bg-app-bg flex flex-col p-4 md:p-10 justify-center items-center">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 px-1">
            <span>Step {step} of {totalStepsCount}</span>
            <span>{Math.round((step / totalStepsCount) * 100)}% Complete</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(step / totalStepsCount) * 100}%` }}
              className="h-full bg-primary-green"
            />
          </div>
        </div>

        <motion.div 
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100"
        >
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-2">The Basics</h2>
              <p className="text-slate-500 mb-8">Let's start with who you are.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-green outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Date of Birth</label>
                  <input 
                    type="date" 
                    value={formData.dob}
                    onChange={e => setFormData({ ...formData, dob: e.target.value })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-green outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Gender</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Male', 'Female', 'Other'].map(g => (
                      <button
                        key={g}
                        onClick={() => setFormData({ ...formData, gender: g })}
                        className={`p-3 rounded-xl border font-bold text-sm transition-all ${formData.gender === g ? 'bg-primary-green text-white border-primary-green' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'}`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-2">Your Body</h2>
              <p className="text-slate-500 mb-8">We use this to calculate your biometrics.</p>
              
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Weight</label>
                    <div className="flex gap-1 p-1 bg-slate-100 rounded-lg">
                      {['kg', 'lb'].map(u => (
                        <button 
                          key={u}
                          onClick={() => setFormData({ ...formData, weightUnit: u })}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${formData.weightUnit === u ? 'bg-white text-dark-navy shadow-sm' : 'text-slate-400'}`}
                        >
                          {u.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input 
                    type="number" 
                    value={formData.weight}
                    onChange={e => setFormData({ ...formData, weight: parseFloat(e.target.value) })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-green outline-none"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Height</label>
                    <div className="flex gap-1 p-1 bg-slate-100 rounded-lg">
                      {['cm', 'ft'].map(u => (
                        <button 
                          key={u}
                          onClick={() => setFormData({ ...formData, heightUnit: u })}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${formData.heightUnit === u ? 'bg-white text-dark-navy shadow-sm' : 'text-slate-400'}`}
                        >
                          {u.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input 
                    type="number" 
                    value={formData.height}
                    onChange={e => setFormData({ ...formData, height: parseFloat(e.target.value) })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-green outline-none"
                  />
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Your BMI</p>
                    <p className="text-4xl font-extrabold text-dark-navy">{bmi}</p>
                  </div>
                  <div className={`px-4 py-2 rounded-full text-white text-xs font-bold ${getBmiCategory(bmi).color}`}>
                    {getBmiCategory(bmi).label}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-2">Your Goal</h2>
              <p className="text-slate-500 mb-8">What are you looking to achieve?</p>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Lose Weight', 'Build Muscle', 'Stay Fit', 'Endurance', 'Gain Weight'].map(g => (
                    <button
                      key={g}
                      onClick={() => setFormData({ ...formData, goal: g })}
                      className={`p-4 rounded-xl border text-sm font-bold text-left transition-all ${formData.goal === g ? 'bg-primary-green text-white border-primary-green' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'}`}
                    >
                      {g}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Target Weight ({formData.weightUnit})</label>
                     <input 
                      type="number" 
                      value={formData.targetWeight}
                      onChange={e => setFormData({ ...formData, targetWeight: parseFloat(e.target.value) })}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-green outline-none"
                    />
                   </div>
                   <div>
                     <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Activity Level</label>
                     <select 
                      value={formData.activityLevel}
                      onChange={e => setFormData({ ...formData, activityLevel: e.target.value })}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-green outline-none appearance-none"
                     >
                       {['Sedentary', 'Light', 'Moderate', 'Very Active', 'Athlete'].map(l => <option key={l} value={l}>{l}</option>)}
                     </select>
                   </div>
                </div>

                <div>
                   <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Timeline</label>
                   <div className="flex flex-wrap gap-2">
                     {['1 month', '3 months', '6 months', '12 months'].map(t => (
                       <button
                         key={t}
                         onClick={() => setFormData({ ...formData, timeline: t })}
                         className={`px-4 py-2 rounded-lg border text-xs font-bold transition-all ${formData.timeline === t ? 'bg-dark-navy text-white border-dark-navy' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'}`}
                       >
                         {t}
                       </button>
                     ))}
                   </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-2">Lifestyle</h2>
              <p className="text-slate-500 mb-8">Personalize your nutritional experience.</p>
              
              <div className="space-y-8">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Dietary Preference</label>
                  <div className="flex flex-wrap gap-2">
                    {['No Preference', 'Vegetarian', 'Vegan', 'Keto', 'Paleo', 'Gluten-Free'].map(p => (
                      <button
                        key={p}
                        onClick={() => toggleChip(formData.dietaryPrefs, p, 'dietaryPrefs')}
                        className={`px-4 py-2 rounded-lg border text-xs font-bold transition-all ${formData.dietaryPrefs.includes(p) ? 'bg-primary-green text-white border-primary-green' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'}`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Allergies</label>
                  <div className="flex flex-wrap gap-2">
                    {['Nuts', 'Dairy', 'Gluten', 'Soy', 'Eggs', 'None'].map(a => (
                      <button
                        key={a}
                        onClick={() => toggleChip(formData.allergies, a, 'allergies')}
                        className={`px-4 py-2 rounded-lg border text-xs font-bold transition-all ${formData.allergies.includes(a) ? 'bg-rose-500 text-white border-rose-500' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'}`}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                   <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Water Goal (L/day)</label>
                    <span className="text-sm font-bold text-blue-500">{formData.waterGoal}L</span>
                   </div>
                   <input 
                    type="range" 
                    min="1" 
                    max="5" 
                    step="0.5"
                    value={formData.waterGoal}
                    onChange={e => setFormData({ ...formData, waterGoal: parseFloat(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-2">Your Plan is Ready!</h2>
              <p className="text-slate-500 mb-8">Here's your personalized AI health baseline.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="bg-slate-900 p-6 rounded-2xl text-white">
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2">Daily Calorie Target</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold">{calculateResults().dailyCalories}</span>
                      <span className="text-xs opacity-60">kcal</span>
                    </div>
                 </div>
                 
                 <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Macro Split (P / C / F)</p>
                    <div className="flex gap-2">
                      <div className="flex-grow text-center p-2 bg-blue-50 rounded-lg">
                        <p className="text-xs font-bold text-blue-600">{calculateResults().macros.protein}g</p>
                      </div>
                      <div className="flex-grow text-center p-2 bg-green-50 rounded-lg">
                        <p className="text-xs font-bold text-green-600">{calculateResults().macros.carbs}g</p>
                      </div>
                      <div className="flex-grow text-center p-2 bg-orange-50 rounded-lg">
                        <p className="text-xs font-bold text-orange-600">{calculateResults().macros.fats}g</p>
                      </div>
                    </div>
                 </div>

                 <div className="md:col-span-2 bg-slate-50 p-6 rounded-2xl">
                    <h4 className="text-xs font-bold uppercase text-slate-400 mb-4 tracking-widest">Summary</h4>
                    <div className="grid grid-cols-2 gap-6 text-sm">
                       <div>
                          <p className="text-slate-400 mb-1">Goal</p>
                          <p className="font-bold">{formData.goal}</p>
                       </div>
                       <div>
                          <p className="text-slate-400 mb-1">Activity</p>
                          <p className="font-bold">{formData.activityLevel}</p>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-12 gap-4">
            <button 
              onClick={() => step > 1 && setStep(step - 1)}
              className={`flex items-center gap-2 p-4 rounded-2xl font-bold text-slate-400 hover:text-dark-navy transition-colors ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}
            >
              <ChevronLeft size={20} />
              Back
            </button>
            <button 
              onClick={handleNext}
              className="flex-grow md:flex-none flex items-center justify-center gap-2 bg-primary-green hover:bg-green-600 text-white py-4 px-10 rounded-2xl font-bold transition-all shadow-xl shadow-primary-green/20 active:scale-95"
            >
              {step === totalStepsCount ? 'Start My Journey' : 'Continue'}
              {step < totalStepsCount && <ChevronRight size={20} />}
              {step === totalStepsCount && <Check size={20} />}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
