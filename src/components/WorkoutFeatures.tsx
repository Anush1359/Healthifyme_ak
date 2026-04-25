import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Clock, 
  Flame, 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw, 
  Trash2, 
  Star, 
  CheckCircle2, 
  Trophy,
  Filter,
  Sparkles,
  Search,
  Calendar,
  History,
  Timer
} from 'lucide-react';
import { EXERCISES, Exercise } from '../data/exercises';

type WorkoutView = 'home' | 'detail' | 'session' | 'planner' | 'history';

interface WorkoutHistoryItem {
  id: string;
  date: string;
  exerciseName: string;
  category: string;
  duration: number;
  calories: number;
  stars: number;
  sets: number;
}

interface WorkoutPlan {
  [key: string]: {
    day: string;
    exercises: Exercise[];
    isRestDay: boolean;
  };
}

export function WorkoutFeatures({ profile: userProfile }: { profile: any }) {
  const [view, setView] = useState<WorkoutView>('home');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [filter, setFilter] = useState<string>('All');
  const [history, setHistory] = useState<WorkoutHistoryItem[]>([]);
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);

  useEffect(() => {
    const savedHistory = localStorage.getItem('workoutHistory');
    if (savedHistory) setHistory(JSON.parse(savedHistory));

    const savedPlan = localStorage.getItem('workoutPlan');
    if (savedPlan) setPlan(JSON.parse(savedPlan));
  }, []);

  const saveHistory = (item: WorkoutHistoryItem) => {
    const newHistory = [item, ...history];
    setHistory(newHistory);
    localStorage.setItem('workoutHistory', JSON.stringify(newHistory));
  };

  const generatePlan = () => {
    if (!userProfile) return;
    
    const goal = userProfile.goal;
    const activity = userProfile.activityLevel;
    
    // Days based on activity
    const activityDays: any = {
      'Sedentary': 3,
      'Light': 3,
      'Moderate': 4,
      'Very Active': 5,
      'Athlete': 6
    };
    const daysToWork = activityDays[activity] || 3;
    
    // Distribution
    let distro = { strength: 0.4, cardio: 0.4, yoga: 0.2, hiit: 0 };
    if (goal === 'Lose Weight') distro = { strength: 0.3, cardio: 0.5, yoga: 0.1, hiit: 0.1 };
    else if (goal === 'Build Muscle') distro = { strength: 0.6, cardio: 0.2, yoga: 0.1, hiit: 0.1 };
    else if (goal === 'Improve Endurance') distro = { strength: 0.2, cardio: 0.6, yoga: 0.1, hiit: 0.1 };
    else if (goal === 'Gain Weight') distro = { strength: 0.7, cardio: 0.2, yoga: 0.1, hiit: 0 };

    const newPlan: WorkoutPlan = {};
    const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    
    // Shuffle exercises
    const strengthEx = EXERCISES.filter(e => e.category === 'Strength');
    const cardioEx = EXERCISES.filter(e => e.category === 'Cardio');
    const yogaEx = EXERCISES.filter(e => e.category === 'Yoga');
    const hiitEx = EXERCISES.filter(e => e.category === 'HIIT');

    weekDays.forEach((day, index) => {
      const isWorkDay = index < daysToWork;
      if (!isWorkDay) {
        newPlan[day] = { day, exercises: [], isRestDay: true };
      } else {
        // Pick 3-4 random exercises based on distro
        const dayEx: Exercise[] = [];
        
        // Simple heuristic for variety
        dayEx.push(strengthEx[Math.floor(Math.random() * strengthEx.length)]);
        dayEx.push(cardioEx[Math.floor(Math.random() * cardioEx.length)]);
        dayEx.push(yogaEx[Math.floor(Math.random() * yogaEx.length)]);
        
        newPlan[day] = { day, exercises: dayEx, isRestDay: false };
      }
    });

    setPlan(newPlan);
    localStorage.setItem('workoutPlan', JSON.stringify(newPlan));
    setView('planner');
  };

  const suggestedExercise = useMemo(() => {
    if (!userProfile) return EXERCISES[0];
    const goal = userProfile.goal;
    if (goal === 'Lose Weight') return EXERCISES.find(e => e.category === 'Cardio' || e.category === 'HIIT') || EXERCISES[0];
    if (goal === 'Build Muscle') return EXERCISES.find(e => e.category === 'Strength') || EXERCISES[0];
    return EXERCISES[Math.floor(Math.random() * EXERCISES.length)];
  }, [userProfile]);

  return (
    <div className="space-y-8">
      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-1">Workouts</h1>
                <p className="text-slate-500 font-medium">Find your flow and track your progress.</p>
              </div>
              <div className="flex gap-3">
                 <button 
                  onClick={() => setView('history')}
                  className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
                 >
                   <History size={20} />
                 </button>
                 <button 
                  onClick={() => setView('planner')}
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                 >
                   <Calendar size={20} className="text-primary-green" />
                   My Plan
                 </button>
                 <button 
                  onClick={generatePlan}
                  className="flex items-center gap-2 px-6 py-3 bg-primary-green text-white rounded-xl font-bold text-sm hover:bg-green-600 transition-all shadow-lg shadow-primary-green/20"
                 >
                   Generate Plan
                 </button>
              </div>
            </div>

            {/* Suggested */}
            <motion.div 
              whileHover={{ scale: 1.01 }}
              onClick={() => { setSelectedExercise(suggestedExercise); setView('detail'); }}
              className="bg-green-50 border-2 border-primary-green/20 rounded-3xl p-8 mb-10 cursor-pointer relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-primary-green font-bold text-xs uppercase tracking-widest mb-3">
                  <Sparkles size={14} />
                  AI Suggested for You
                </div>
                <h2 className="text-2xl font-bold mb-2">Morning {suggestedExercise.name}</h2>
                <p className="text-slate-600 mb-6 max-w-md">Based on your goal to <strong>{userProfile?.goal || 'stay healthy'}</strong>, this exercise will help optimize your metabolic rate.</p>
                <button className="flex items-center gap-2 px-6 py-3 bg-primary-green text-white rounded-xl font-bold text-sm">
                  Start suggested workout <ChevronRight size={16} />
                </button>
              </div>
              {/* Decorative circle */}
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary-green/5 rounded-full" />
            </motion.div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-8">
              {['All', 'Strength', 'Cardio', 'HIIT', 'Yoga'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2.5 rounded-xl font-bold text-xs transition-all ${filter === cat ? 'bg-dark-navy text-white shadow-lg' : 'bg-white text-slate-500 border border-slate-200 hover:border-slate-300'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {EXERCISES.filter(e => filter === 'All' || e.category === filter).map((ex) => (
                <ExerciseCard key={ex.id} exercise={ex} onClick={() => { setSelectedExercise(ex); setView('detail'); }} />
              ))}
            </div>
          </motion.div>
        )}

        {view === 'detail' && selectedExercise && (
          <motion.div key="detail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
             <button onClick={() => setView('home')} className="flex items-center gap-2 text-slate-400 hover:text-dark-navy font-bold text-sm mb-8 transition-colors">
               <ChevronLeft size={18} />
               Back to Library
             </button>
             
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
               <div>
                  <div className="bg-slate-100 rounded-3xl h-[400px] flex items-center justify-center relative overflow-hidden mb-8">
                    {/* Animated Illustration Placeholder */}
                    <div className="relative z-10 w-32 h-32">
                       <motion.div 
                         animate={{ scale: [1, 1.1, 1], y: [0, -5, 0] }}
                         transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                         className="w-full h-full bg-primary-green/20 rounded-full flex items-center justify-center border-4 border-primary-green"
                       >
                         <Play className="text-primary-green fill-primary-green w-10 h-10 ml-1" />
                       </motion.div>
                    </div>
                    {/* Pulsing rings */}
                    <motion.div 
                      animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute w-48 h-48 border-2 border-primary-green/10 rounded-full"
                    />
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-grow bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                       <div className="p-3 bg-green-50 text-primary-green rounded-xl"><Flame size={24} /></div>
                       <div>
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Cals / Min</p>
                         <p className="text-xl font-bold">{selectedExercise.caloriesPerMinute}</p>
                       </div>
                    </div>
                    <div className="flex-grow bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                       <div className="p-3 bg-blue-50 text-blue-500 rounded-xl"><Timer size={24} /></div>
                       <div>
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Target</p>
                         <p className="text-xl font-bold">{selectedExercise.durationOrReps}</p>
                       </div>
                    </div>
                  </div>
               </div>

               <div>
                 <div className="flex items-center gap-2 mb-4">
                   <span className="px-3 py-1 bg-primary-green/10 text-primary-green text-[10px] font-bold uppercase tracking-widest rounded-full">{selectedExercise.category}</span>
                   <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-widest rounded-full">{selectedExercise.difficulty}</span>
                 </div>
                 <h2 className="text-4xl font-bold text-dark-navy mb-4">{selectedExercise.name}</h2>
                 
                 <div className="mb-8">
                   <h3 className="font-bold text-dark-navy mb-3">Muscles Engaged</h3>
                   <div className="flex flex-wrap gap-2">
                     {selectedExercise.targetMuscles.map(m => (
                       <span key={m} className="px-3 py-1.5 bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold">{m}</span>
                     ))}
                   </div>
                 </div>

                 <div className="mb-8">
                   <h3 className="font-bold text-dark-navy mb-4">Instructions</h3>
                   <ul className="space-y-4">
                     {selectedExercise.instructions.map((inst, i) => (
                       <li key={i} className="flex gap-4 p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
                         <span className="w-6 h-6 bg-slate-100 flex-shrink-0 rounded-full flex items-center justify-center text-xs font-bold text-slate-500">{i + 1}</span>
                         <p className="text-sm text-slate-600 leading-relaxed font-medium">{inst}</p>
                       </li>
                     ))}
                   </ul>
                 </div>

                 <div className="bg-green-50 p-6 rounded-2xl border border-primary-green/10 mb-10">
                   <h4 className="font-bold text-primary-green mb-2 flex items-center gap-2">
                     <Trophy size={18} /> Professional Tips
                   </h4>
                   <ul className="space-y-2">
                     {selectedExercise.formTips.map((tip, i) => (
                       <li key={i} className="text-sm text-green-700 flex items-start gap-2">
                         <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0" />
                         {tip}
                       </li>
                     ))}
                   </ul>
                 </div>

                 <button 
                  onClick={() => setView('session')}
                  className="w-full py-5 bg-primary-green text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-xl shadow-primary-green/20 active:scale-[0.98]"
                 >
                   Start Exercise
                 </button>
               </div>
             </div>
          </motion.div>
        )}

        {view === 'session' && selectedExercise && (
          <WorkoutSession 
            exercise={selectedExercise} 
            onCancel={() => setView('home')} 
            onFinish={(results) => {
              saveHistory({
                id: Math.random().toString(36).substr(2, 9),
                date: new Date().toISOString(),
                exerciseName: selectedExercise.name,
                category: selectedExercise.category,
                duration: results.duration,
                calories: results.calories,
                stars: results.stars,
                sets: results.sets
              });
              setView('history');
            }}
          />
        )}

        {view === 'planner' && (
          <motion.div key="planner" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
             <div className="flex items-center justify-between mb-8">
               <div>
                  <h1 className="text-3xl font-bold mb-1">My Weekly Plan</h1>
                  <p className="text-slate-500 font-medium tracking-tight">AI Generated schedule for <strong>{userProfile?.goal || 'General Health'}</strong></p>
               </div>
               <div className="flex gap-2">
                 <button onClick={generatePlan} className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                   <RotateCcw size={18} /> Regenerate
                 </button>
                 <button onClick={() => setView('home')} className="flex items-center gap-2 px-5 py-3 bg-dark-navy text-white rounded-xl font-bold text-sm">
                   Back to Library
                 </button>
               </div>
             </div>

             {!plan ? (
               <div className="flex flex-col items-center justify-center py-20 bg-white border-2 border-dashed border-slate-200 rounded-3xl text-center">
                 <Calendar className="text-slate-200 w-20 h-20 mb-4" />
                 <h3 className="text-xl font-bold mb-2">No Plan Generated Yet</h3>
                 <p className="text-slate-400 mb-8 max-w-sm">Hit the button below and we'll analyze your profile to build a custom routine.</p>
                 <button onClick={generatePlan} className="px-8 py-4 bg-primary-green text-white rounded-2xl font-bold shadow-xl shadow-primary-green/20">Generate Weekly Plan Now</button>
               </div>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                 {Object.values(plan).map((dayPlan: any, idx) => (
                   <div key={idx} className={`flex flex-col ${dayPlan.isRestDay ? 'opacity-60' : ''}`}>
                      <div className="text-center mb-3">
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{dayPlan.day.substring(0, 3)}</p>
                      </div>
                      <div className={`flex-grow p-4 rounded-2xl flex flex-col border ${dayPlan.isRestDay ? 'bg-slate-50 border-slate-100 h-64 justify-center items-center' : 'bg-white border-slate-200 shadow-sm h-[400px]'}`}>
                        {dayPlan.isRestDay ? (
                          <div className="text-center">
                             <div className="p-3 bg-white rounded-full mx-auto mb-2 shadow-sm"><RotateCcw className="text-slate-300" size={20} /></div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Rest Day</p>
                          </div>
                        ) : (
                          <>
                            <div className="space-y-3 flex-grow overflow-y-auto">
                              {dayPlan.exercises.map((ex: Exercise, i: number) => (
                                <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-primary-green/30 cursor-pointer transition-all" onClick={() => { setSelectedExercise(ex); setView('detail'); }}>
                                  <p className="text-[10px] font-bold text-primary-green mb-0.5">{ex.category}</p>
                                  <p className="text-xs font-bold truncate">{ex.name}</p>
                                </div>
                              ))}
                            </div>
                            <button 
                              onClick={() => { setSelectedExercise(dayPlan.exercises[0]); setView('session'); }}
                              className="mt-4 w-full py-3 bg-slate-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors"
                            >
                              Start
                            </button>
                          </>
                        )}
                      </div>
                   </div>
                 ))}
               </div>
             )}
          </motion.div>
        )}

        {view === 'history' && (
          <WorkoutHistory 
            history={history} 
            onBack={() => setView('home')} 
            onClear={() => { setHistory([]); localStorage.removeItem('workoutHistory'); }} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

interface ExerciseCardProps {
  exercise: Exercise;
  onClick: () => void;
  key?: React.Key;
}

function ExerciseCard({ exercise, onClick }: ExerciseCardProps) {
  const diffColors: any = {
    'Beginner': 'bg-green-50 text-green-600',
    'Intermediate': 'bg-orange-50 text-orange-600',
    'Advanced': 'bg-rose-50 text-rose-600'
  };

  return (
    <motion.div 
      whileHover={{ y: -5, shadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      onClick={onClick}
      className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${diffColors[exercise.difficulty]}`}>
          {exercise.difficulty}
        </span>
        <span className="text-slate-300 group-hover:text-primary-green transition-colors font-bold text-[10px] uppercase tracking-widest">{exercise.category}</span>
      </div>
      
      <h3 className="text-lg font-bold text-dark-navy mb-1 group-hover:text-primary-green transition-colors">{exercise.name}</h3>
      <p className="text-slate-400 text-xs font-medium mb-6">{exercise.targetMuscles.slice(0, 2).join(', ')}</p>
      
      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <div className="flex items-center gap-1.5 font-bold text-xs text-dark-navy">
           <Timer size={14} className="text-slate-400" />
           {exercise.durationOrReps}
        </div>
        <div className="flex items-center gap-1.5 font-bold text-xs text-dark-navy">
           <Flame size={14} className="text-orange-500" />
           {exercise.caloriesPerMinute * 10} cal
        </div>
      </div>
    </motion.div>
  );
}

function WorkoutSession({ exercise, onCancel, onFinish }: { exercise: Exercise, onCancel: () => void, onFinish: (results: any) => void }) {
  const isTimed = exercise.durationOrReps.includes('Sec') || exercise.durationOrReps.includes('Min');
  const targetValue = parseInt(exercise.durationOrReps);
  
  const [timeLeft, setTimeLeft] = useState(isTimed ? (exercise.durationOrReps.includes('Min') ? targetValue * 60 : targetValue) : 0);
  const [isRunning, setIsRunning] = useState(false);
  const [reps, setReps] = useState(0);
  const [sets, setSets] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [restTime, setRestTime] = useState(30);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [stars, setStars] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isRunning && !isResting) {
      interval = setInterval(() => {
        if (isTimed) setTimeLeft(prev => Math.max(0, prev - 1));
        setTotalSeconds(prev => prev + 1);
      }, 1000);
    } else if (isRunning && isResting) {
      interval = setInterval(() => {
        setRestTime(prev => {
          if (prev <= 1) {
            setIsResting(false);
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, isResting, isTimed]);

  const caloriesBurned = Math.floor((totalSeconds / 60) * exercise.caloriesPerMinute);

  const completeSet = () => {
    if (sets < 3) {
      setSets(sets + 1);
      setIsResting(true);
    } else {
      setFinished(true);
      setIsRunning(false);
    }
  };

  if (finished) {
    return (
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-md mx-auto text-center py-10">
        <div className="w-24 h-24 bg-green-50 text-primary-green rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold mb-2">Workout Complete!</h2>
        <p className="text-slate-500 mb-10">Amazing effort! You crushed that session.</p>
        
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm mb-10 grid grid-cols-2 gap-6">
           <div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Duration</p>
             <p className="text-2xl font-bold">{Math.floor(totalSeconds / 60)}:{(totalSeconds % 60).toString().padStart(2, '0')}</p>
           </div>
           <div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Calories</p>
             <p className="text-2xl font-bold text-orange-500">{caloriesBurned}</p>
           </div>
           <div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Sets Done</p>
             <p className="text-2xl font-bold">{sets}</p>
           </div>
           <div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Efficiency</p>
             <p className="text-2xl font-bold text-primary-green">98%</p>
           </div>
        </div>

        <div className="mb-10">
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Rate this workout</p>
           <div className="flex justify-center gap-2">
             {[1, 2, 3, 4, 5].map(s => (
               <Star 
                key={s} 
                onClick={() => setStars(s)} 
                className={`cursor-pointer transition-colors ${s <= stars ? 'text-orange-400 fill-orange-400' : 'text-slate-200'}`} 
                size={34} 
               />
             ))}
           </div>
        </div>

        <button 
          onClick={() => onFinish({ duration: totalSeconds, calories: caloriesBurned, stars, sets })}
          className="w-full py-5 bg-primary-green text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary-green/20"
        >
          Finish and Save
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-100 rounded-lg"><Play size={18} className="text-dark-navy" /></div>
          <div>
            <h2 className="font-bold text-dark-navy">{exercise.name}</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Set {sets} of 3</p>
          </div>
        </div>
        <button onClick={onCancel} className="text-slate-400 hover:text-rose-500 font-bold text-xs uppercase tracking-widest p-2">Quit Session</button>
      </div>

      <div className="bg-white p-12 rounded-[40px] shadow-xl border border-slate-50 flex flex-col items-center mb-8">
        {isResting ? (
          <div className="text-center py-10">
            <h3 className="text-2xl font-bold text-blue-500 mb-2">Rest Period</h3>
            <p className="text-slate-400 font-medium mb-12">Get ready for Set {sets}...</p>
            <div className="text-8xl font-black text-dark-navy tabular-nums mb-8">{restTime}</div>
            <div className="flex gap-2 justify-center">
              {[30, 60, 90].map(t => (
                <button key={t} onClick={() => setRestTime(t)} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${restTime === t ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500'}`}>{t}s</button>
              ))}
            </div>
            <button onClick={() => setIsResting(false)} className="mt-12 text-blue-500 font-bold uppercase tracking-widest text-xs">Skip Rest</button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-20 mb-12">
               <div className="text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Duration</p>
                  <p className="text-4xl font-black text-dark-navy tabular-nums">
                    {Math.floor(totalSeconds / 60)}:{(totalSeconds % 60).toString().padStart(2, '0')}
                  </p>
               </div>
               <div className="text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Burned</p>
                  <p className="text-4xl font-black text-orange-500 tabular-nums">{caloriesBurned}</p>
               </div>
            </div>

            {isTimed ? (
              <div className="relative w-72 h-72 flex items-center justify-center mb-12">
                 <div className="text-7xl font-black text-dark-navy tabular-nums">{timeLeft}s</div>
                 <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle cx="144" cy="144" r="130" fill="transparent" stroke="#F1F5F9" strokeWidth="20" />
                    <motion.circle 
                      cx="144" cy="144" r="130" 
                      fill="transparent" stroke="#00C853" strokeWidth="20" 
                      strokeDasharray="816.8" 
                      initial={{ strokeDashoffset: 816.8 }}
                      animate={{ strokeDashoffset: 816.8 * (1 - timeLeft / targetValue) }}
                      strokeLinecap="round" 
                    />
                 </svg>
              </div>
            ) : (
              <div className="flex flex-col items-center mb-12">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 px-6 py-2 bg-slate-50 rounded-full">Target: {exercise.durationOrReps}</p>
                <div className="flex items-center gap-10">
                   <button onClick={() => setReps(Math.max(0, reps - 1))} className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:text-dark-navy transition-colors"><Minus size={32} /></button>
                   <div className="text-9xl font-black text-dark-navy tabular-nums">{reps}</div>
                   <button onClick={() => setReps(reps + 1)} className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:text-dark-navy transition-colors"><Plus size={32} /></button>
                </div>
              </div>
            )}

            <div className="flex gap-4 w-full">
              <button 
                onClick={() => setIsRunning(!isRunning)}
                className={`flex-grow py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${isRunning ? 'bg-white border border-slate-100 text-dark-navy shadow-sm' : 'bg-primary-green text-white shadow-xl shadow-primary-green/20'}`}
              >
                {isRunning ? (
                  <><Timer size={20} /> Pause</>
                ) : (
                  <><Play size={20} /> Start Exercise</>
                )}
              </button>
              {isTimed && <button onClick={() => setTimeLeft(0)} className="px-6 py-5 bg-slate-100 text-slate-500 rounded-2xl font-bold text-xs">Skip</button>}
              <button 
                onClick={completeSet}
                className="px-10 py-5 bg-dark-navy text-white rounded-2xl font-bold shadow-xl shadow-slate-900/20 active:scale-95"
              >
                {sets < 3 ? 'Complete Set' : 'Finish Session'}
              </button>
            </div>
          </>
        )}
      </div>
      
      <div className="flex justify-center gap-6">
         <button onClick={() => setFinished(true)} className="text-slate-400 hover:text-dark-navy font-bold text-xs uppercase tracking-widest transition-colors">Finish Workout</button>
      </div>
    </motion.div>
  );
}

function Plus({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}

function Minus({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}

function WorkoutHistory({ history, onBack, onClear }: { history: WorkoutHistoryItem[], onBack: () => void, onClear: () => void }) {
  const stats = useMemo(() => {
    const totalCals = history.reduce((acc, h) => acc + h.calories, 0);
    const thisMonth = history.filter(h => new Date(h.date).getMonth() === new Date().getMonth()).length;
    
    // Simple streak logic
    let streak = 0;
    const sorted = [...history].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    if (sorted.length > 0) {
      const today = new Date().toISOString().split('T')[0];
      const lastWorkout = sorted[0].date.split('T')[0];
      if (lastWorkout === today) streak = 1; // Basic for now
    }

    return { totalCals, thisMonth, streak };
  }, [history]);

  // Chart Data
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayStr = d.toISOString().split('T')[0];
    const cals = history
      .filter(h => h.date.split('T')[0] === dayStr)
      .reduce((acc, h) => acc + h.calories, 0);
    return { day: d.toLocaleDateString('en-US', { weekday: 'short' }), cals };
  }).reverse();

  const maxCals = Math.max(...last7Days.map(d => d.cals), 500);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
       <div className="flex items-center justify-between mb-10">
         <div>
            <h1 className="text-3xl font-bold mb-1">Your Journey</h1>
            <p className="text-slate-500 font-medium">Tracking your sweat equity, sessions, and streaks.</p>
         </div>
         <div className="flex gap-2">
            <button onClick={onClear} className="p-3 text-slate-300 hover:text-rose-500 transition-colors"><Trash2 size={24} /></button>
            <button onClick={onBack} className="flex items-center gap-2 px-6 py-3 bg-dark-navy text-white rounded-xl font-bold text-sm">Back to Workouts</button>
         </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
             <div className="flex justify-between items-center mb-8">
               <h3 className="font-bold text-dark-navy">Weekly Calorie Burn</h3>
               <span className="text-xs font-bold text-slate-400">PAST 7 DAYS</span>
             </div>
             <div className="flex items-end justify-between h-56 gap-2">
                {last7Days.map((d, i) => (
                  <div key={i} className="flex-grow flex flex-col items-center group">
                     <div className="relative w-full flex-grow flex items-end justify-center mb-3">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${(d.cals / maxCals) * 100}%` }}
                          className={`w-full max-w-[40px] rounded-t-lg transition-all ${d.cals > 0 ? 'bg-primary-green' : 'bg-slate-50'}`}
                        />
                        <div className="absolute bottom-full mb-2 bg-dark-navy text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">{d.cals} cal</div>
                     </div>
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{d.day}</span>
                  </div>
                ))}
             </div>
          </div>

          <div className="space-y-4">
             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Burnt</p>
                   <p className="text-2xl font-bold text-orange-500">{stats.totalCals}</p>
                </div>
                <div className="p-3 bg-orange-50 text-orange-500 rounded-xl"><Flame size={24} /></div>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Workouts Month</p>
                   <p className="text-2xl font-bold text-dark-navy">{stats.thisMonth}</p>
                </div>
                <div className="p-3 bg-slate-50 text-dark-navy rounded-xl"><Dumbbell size={24} /></div>
             </div>
             <div className="bg-green-600 p-6 rounded-2xl shadow-xl shadow-green-600/20 flex items-center justify-between text-white">
                <div>
                   <p className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-70">Current Streak</p>
                   <p className="text-2xl font-bold">{stats.streak} DAYS</p>
                </div>
                <div className="p-3 bg-white/20 rounded-xl"><Sparkles size={24} /></div>
             </div>
          </div>
       </div>

       <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50">
             <h3 className="font-bold text-dark-navy">Session History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <th className="px-6 py-4">Exercise</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Duration</th>
                  <th className="px-6 py-4">Calories</th>
                  <th className="px-6 py-4">Rating</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {history.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">No workouts recorded yet. Time to sweat!</td>
                  </tr>
                ) : (
                  history.map((h) => (
                    <tr key={h.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-sm text-dark-navy">{h.exerciseName}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-bold uppercase tracking-widest">{h.category}</span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-600">
                        {Math.floor(h.duration / 60)}m {h.duration % 60}s
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-orange-500">{h.calories}</td>
                      <td className="px-6 py-4 text-sm text-slate-400">
                        <div className="flex gap-0.5">
                           {[...Array(5)].map((_, i) => (
                             <Star key={i} size={14} className={i < h.stars ? 'text-orange-400 fill-orange-400' : 'text-slate-100'} />
                           ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[10px] font-bold text-slate-400 tracking-wider">
                        {new Date(h.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
       </div>
    </motion.div>
  );
}

function Dumbbell({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14.4 14.4 9.6 9.6"></path>
      <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"></path>
      <path d="M10.24 9.4 6 5.16a2 2 0 0 0-2.83 2.83L7.4 12.24"></path>
      <path d="M21.17 13.76 13.76 21.17a1 1 0 0 1-1.41 0L5.23 14.05a1 1 0 0 1 0-1.41L12.64 5.23a1 1 0 0 1 1.41 0l7.12 7.12a1 1 0 0 1 0 1.41z"></path>
    </svg>
  );
}
