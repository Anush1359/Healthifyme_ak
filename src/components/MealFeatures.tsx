import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  X, 
  Sunrise, 
  Sun, 
  CloudSun, 
  Moon, 
  Apple, 
  Trash2, 
  Droplets, 
  Heart, 
  Clock, 
  ChevronRight, 
  ChevronLeft,
  ChevronDown,
  Info,
  Calendar,
  Flame,
  Utensils
} from 'lucide-react';
import { Food, FOOD_DATABASE } from '../data/foods';

type MealType = 'breakfast' | 'morningSnack' | 'lunch' | 'eveningSnack' | 'dinner';

interface LoggedFood extends Food {
  portion: number;
  logId: string;
}

interface DayLog {
  breakfast: LoggedFood[];
  morningSnack: LoggedFood[];
  lunch: LoggedFood[];
  eveningSnack: LoggedFood[];
  dinner: LoggedFood[];
  water: number;
}

interface MealHistory {
  [date: string]: DayLog;
}

export function MealFeatures({ profile }: { profile: any }) {
  const [viewDate, setViewDate] = useState(new Date().toISOString().split('T')[0]);
  const [mealHistory, setMealHistory] = useState<MealHistory>({});
  const [customFoods, setCustomFoods] = useState<Food[]>([]);
  const [favoriteFoods, setFavoriteFoods] = useState<string[]>([]);
  const [recentFoods, setRecentFoods] = useState<Food[]>([]);
  const [isWeeklyView, setIsWeeklyView] = useState(false);
  const [showAddModal, setShowAddModal] = useState<{ isOpen: boolean, mealType: MealType | null }>({ isOpen: false, mealType: null });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFoodForPortion, setSelectedFoodForPortion] = useState<Food | null>(null);
  const [portionMultiplier, setPortionMultiplier] = useState(1);
  const [showCustomForm, setShowCustomForm] = useState(false);

  // Targets
  const targets = useMemo(() => {
    const dailyCals = profile?.dailyCalories || 2000;
    // Simple 40/30/30 split if not provided
    const proteinTarget = profile?.macros?.protein || Math.floor((dailyCals * 0.3) / 4);
    const carbsTarget = profile?.macros?.carbs || Math.floor((dailyCals * 0.4) / 4);
    const fatsTarget = profile?.macros?.fats || Math.floor((dailyCals * 0.3) / 9);
    const waterGoal = profile?.waterGoal || 2000;
    return { dailyCals, proteinTarget, carbsTarget, fatsTarget, waterGoal };
  }, [profile]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('mealHistory');
    if (savedHistory) setMealHistory(JSON.parse(savedHistory));

    const savedCustom = localStorage.getItem('customFoods');
    if (savedCustom) setCustomFoods(JSON.parse(savedCustom));

    const savedFavorites = localStorage.getItem('favoriteFoods');
    if (savedFavorites) setFavoriteFoods(JSON.parse(savedFavorites));

    const savedRecent = localStorage.getItem('recentFoods');
    if (savedRecent) setRecentFoods(JSON.parse(savedRecent));
  }, []);

  const currentDayLog: DayLog = mealHistory[viewDate] || {
    breakfast: [],
    morningSnack: [],
    lunch: [],
    eveningSnack: [],
    dinner: [],
    water: 0
  };

  const totals = useMemo(() => {
    const allFoods = [
      ...currentDayLog.breakfast,
      ...currentDayLog.morningSnack,
      ...currentDayLog.lunch,
      ...currentDayLog.eveningSnack,
      ...currentDayLog.dinner
    ];
    return allFoods.reduce((acc, f) => {
      acc.calories += f.calories * f.portion;
      acc.protein += f.protein * f.portion;
      acc.carbs += f.carbs * f.portion;
      acc.fats += f.fats * f.portion;
      acc.fiber += f.fiber * f.portion;
      return acc;
    }, { calories: 0, protein: 0, carbs: 0, fats: 0, fiber: 0 });
  }, [currentDayLog]);

  const updateDayLog = (date: string, newLog: DayLog) => {
    const newHistory = { ...mealHistory, [date]: newLog };
    setMealHistory(newHistory);
    localStorage.setItem('mealHistory', JSON.stringify(newHistory));
  };

  const addFoodToMeal = (food: Food, portion: number, mealType: MealType) => {
    const loggedFood: LoggedFood = {
      ...food,
      portion,
      logId: Math.random().toString(36).substr(2, 9)
    };
    
    const newLog = { ...currentDayLog };
    newLog[mealType] = [...newLog[mealType], loggedFood];
    updateDayLog(viewDate, newLog);
    
    // Recent foods management
    const updatedRecent = [food, ...recentFoods.filter(f => f.id !== food.id)].slice(0, 10);
    setRecentFoods(updatedRecent);
    localStorage.setItem('recentFoods', JSON.stringify(updatedRecent));
    
    setShowAddModal({ isOpen: false, mealType: null });
    setSelectedFoodForPortion(null);
    setSearchQuery('');
  };

  const removeFoodFromMeal = (logId: string, mealType: MealType) => {
    const newLog = { ...currentDayLog };
    newLog[mealType] = newLog[mealType].filter(f => f.logId !== logId);
    updateDayLog(viewDate, newLog);
  };

  const updateWater = (amount: number) => {
    const newLog = { ...currentDayLog, water: currentDayLog.water + amount };
    updateDayLog(viewDate, newLog);
  };

  const toggleFavorite = (foodId: string) => {
    const newFavs = favoriteFoods.includes(foodId) 
      ? favoriteFoods.filter(id => id !== foodId)
      : [...favoriteFoods, foodId];
    setFavoriteFoods(newFavs);
    localStorage.setItem('favoriteFoods', JSON.stringify(newFavs));
  };

  const progressColor = totals.calories > targets.dailyCals ? '#EF4444' : totals.calories > targets.dailyCals * 0.8 ? '#F59E0B' : '#00C853';

  const filteredFoods = useMemo(() => {
    const base = [...FOOD_DATABASE, ...customFoods];
    return base.filter(f => {
      const matchSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCat = selectedCategory === 'All' || f.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [searchQuery, selectedCategory, customFoods]);

  const categories = ['All', 'Indian', 'Protein', 'Grains', 'Fruits', 'Vegetables', 'Beverages', 'Snacks'];

  return (
    <div className="space-y-8">
      {/* Header & Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-1">Meal Tracker</h1>
          <p className="text-slate-500 font-medium">{isWeeklyView ? 'Weekly nutrition trends' : 'Your daily nutritional intake'}</p>
        </div>
        <button 
          onClick={() => setIsWeeklyView(!isWeeklyView)}
          className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <Calendar size={18} className="text-primary-green" />
          {isWeeklyView ? 'Daily View' : 'Weekly View'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!isWeeklyView ? (
          <motion.div key="daily" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-10">
            {/* Progress Overview */}
            <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               <div className="flex flex-col items-center">
                  <div className="relative w-64 h-64 flex items-center justify-center">
                     <svg className="w-full h-full -rotate-90">
                        <circle cx="128" cy="128" r="110" fill="transparent" stroke="#F1F5F9" strokeWidth="18" />
                        <motion.circle 
                          cx="128" cy="128" r="110" 
                          fill="transparent" 
                          stroke={progressColor} 
                          strokeWidth="18" 
                          strokeDasharray="691" 
                          initial={{ strokeDashoffset: 691 }}
                          animate={{ strokeDashoffset: 691 * (1 - Math.min(1, totals.calories / targets.dailyCals)) }}
                          strokeLinecap="round" 
                        />
                     </svg>
                     <div className="absolute text-center">
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Consumed</p>
                        <p className="text-4xl font-black text-dark-navy">{Math.floor(totals.calories)}</p>
                        <div className="h-0.5 w-12 bg-slate-100 mx-auto my-2" />
                        <p className="text-sm font-bold text-slate-500">{targets.dailyCals} kcal</p>
                     </div>
                  </div>
                  <div className="mt-8 text-center">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Remaining</p>
                    <p className={`text-2xl font-black ${totals.calories > targets.dailyCals ? 'text-rose-500' : 'text-primary-green'}`}>
                      {Math.max(0, targets.dailyCals - Math.floor(totals.calories))} kcal
                    </p>
                  </div>
               </div>

               <div className="space-y-8">
                  <h3 className="font-bold text-dark-navy flex items-center gap-2">
                    <PieChartIcon size={20} className="text-primary-green" />
                    Macronutrient Breakdown
                  </h3>
                  <div className="grid grid-cols-3 gap-6">
                     <MacroBar label="Protein" current={totals.protein} target={targets.proteinTarget} color="#3B82F6" unit="g" />
                     <MacroBar label="Carbs" current={totals.carbs} target={targets.carbsTarget} color="#F59E0B" unit="g" />
                     <MacroBar label="Fats" current={totals.fats} target={targets.fatsTarget} color="#EC4899" unit="g" />
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm text-primary-green"><Info size={20} /></div>
                    <p className="text-xs text-slate-500 leading-relaxed">Your body needs fiber too! You've had <strong>{Math.floor(totals.fiber)}g</strong> of your 25g daily target.</p>
                  </div>
               </div>
            </div>

            {/* Meal Sections */}
            <div className="space-y-4">
              <MealSection 
                title="Breakfast" 
                icon={<Sunrise size={20} />} 
                foods={currentDayLog.breakfast} 
                onAdd={() => setShowAddModal({ isOpen: true, mealType: 'breakfast' })}
                onRemove={(id) => removeFoodFromMeal(id, 'breakfast')}
              />
              <MealSection 
                title="Morning Snack" 
                icon={<Apple size={20} />} 
                foods={currentDayLog.morningSnack} 
                onAdd={() => setShowAddModal({ isOpen: true, mealType: 'morningSnack' })}
                onRemove={(id) => removeFoodFromMeal(id, 'morningSnack')}
              />
              <MealSection 
                title="Lunch" 
                icon={<Sun size={20} />} 
                foods={currentDayLog.lunch} 
                onAdd={() => setShowAddModal({ isOpen: true, mealType: 'lunch' })}
                onRemove={(id) => removeFoodFromMeal(id, 'lunch')}
              />
              <MealSection 
                title="Evening Snack" 
                icon={<CloudSun size={20} />} 
                foods={currentDayLog.eveningSnack} 
                onAdd={() => setShowAddModal({ isOpen: true, mealType: 'eveningSnack' })}
                onRemove={(id) => removeFoodFromMeal(id, 'eveningSnack')}
              />
              <MealSection 
                title="Dinner" 
                icon={<Moon size={20} />} 
                foods={currentDayLog.dinner} 
                onAdd={() => setShowAddModal({ isOpen: true, mealType: 'dinner' })}
                onRemove={(id) => removeFoodFromMeal(id, 'dinner')}
              />
            </div>

            {/* Water Tracker */}
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl"><Droplets size={24} /></div>
                    <div>
                      <h3 className="text-xl font-bold text-dark-navy">Water Intake</h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{currentDayLog.water}ml / {targets.waterGoal}ml</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      const amount = prompt('Enter ml:');
                      if (amount) updateWater(parseInt(amount));
                    }}
                    className="px-6 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Add Custom
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-4 justify-center">
                   {[...Array(8)].map((_, i) => {
                     const threshold = (i + 1) * 250;
                     const isFilled = currentDayLog.water >= threshold;
                     return (
                       <motion.div 
                        key={i} 
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateWater(isFilled ? -250 : 250)}
                        className={`w-12 h-16 rounded-xl flex items-end justify-center overflow-hidden cursor-pointer border-2 transition-all ${isFilled ? 'bg-blue-50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}
                       >
                         <motion.div 
                           initial={false}
                           animate={{ height: isFilled ? '100%' : '0%' }}
                           className="w-full bg-blue-400"
                         />
                         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <Droplets size={16} className={isFilled ? 'text-white' : 'text-slate-200'} />
                         </div>
                       </motion.div>
                     );
                   })}
                </div>
            </div>

            {/* Recent / Favorites */}
            {recentFoods.length > 0 && (
              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                <h3 className="font-bold text-dark-navy mb-6">Recently Logged</h3>
                <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar">
                   {recentFoods.map(food => (
                     <div 
                      key={food.id} 
                      onClick={() => {
                        if (showAddModal.isOpen) {
                          addFoodToMeal(food, 1, showAddModal.mealType!);
                        } else {
                          setShowAddModal({ isOpen: true, mealType: 'lunch' });
                          setSelectedFoodForPortion(food);
                        }
                      }}
                      className="flex-shrink-0 w-48 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary-green/30 cursor-pointer transition-all"
                     >
                       <p className="text-[10px] font-bold text-primary-green uppercase tracking-widest mb-1">{food.category}</p>
                       <h4 className="font-bold text-dark-navy text-sm truncate mb-2">{food.name}</h4>
                       <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
                         <span>{food.calories} kcal</span>
                         <span>{food.servingSize}{food.servingUnit}</span>
                       </div>
                     </div>
                   ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div key="weekly" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }}>
             <WeeklyNutritionChart history={mealHistory} target={targets.dailyCals} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Food Modal */}
      <AnimatePresence>
        {showAddModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => { setShowAddModal({ isOpen: false, mealType: null }); setSelectedFoodForPortion(null); }}
              className="absolute inset-0 bg-dark-navy/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-2xl max-h-[90vh] rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
            >
              {!selectedFoodForPortion ? (
                <>
                  <div className="p-8 border-b border-slate-50">
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-2xl font-bold">Add to {showAddModal.mealType}</h2>
                      <button onClick={() => setShowAddModal({ isOpen: false, mealType: null })} className="p-2 text-slate-400 hover:text-dark-navy"><X size={24} /></button>
                    </div>
                    
                    <div className="relative mb-6">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <input 
                        type="text" 
                        placeholder="Search 80+ foods, snacks, beverages..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary-green outline-none font-medium"
                      />
                    </div>

                    <div className="flex overflow-x-auto gap-2 no-scrollbar">
                      {categories.map(cat => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`flex-shrink-0 px-6 py-2 rounded-xl text-xs font-bold transition-all ${selectedCategory === cat ? 'bg-dark-navy text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 flex-grow overflow-y-auto no-scrollbar grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredFoods.map(food => (
                      <div 
                        key={food.id} 
                        onClick={() => setSelectedFoodForPortion(food)}
                        className="group p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-primary-green transition-all cursor-pointer flex justify-between items-center"
                      >
                         <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{food.category}</p>
                            <h4 className="font-bold text-dark-navy group-hover:text-primary-green transition-colors">{food.name}</h4>
                            <p className="text-xs text-slate-500">{food.servingSize} {food.servingUnit} • {food.calories} kcal</p>
                         </div>
                         <div className="flex items-center gap-2">
                           <button 
                            onClick={(e) => { e.stopPropagation(); toggleFavorite(food.id); }}
                            className={`p-2 rounded-lg transition-colors ${favoriteFoods.includes(food.id) ? 'text-rose-500 bg-rose-50' : 'text-slate-200 hover:text-slate-400 bg-slate-50'}`}
                           >
                              <Heart size={18} fill={favoriteFoods.includes(food.id) ? 'currentColor' : 'none'} />
                           </button>
                           <Plus size={20} className="text-primary-green" />
                         </div>
                      </div>
                    ))}
                    {filteredFoods.length === 0 && (
                      <div className="col-span-full py-12 text-center">
                        <Utensils size={48} className="mx-auto text-slate-100 mb-4" />
                        <p className="text-slate-400 font-medium">No results found for "{searchQuery}"</p>
                      </div>
                    )}
                  </div>

                  <div className="p-6 border-t border-slate-50 bg-slate-50/50 flex justify-center">
                     <button onClick={() => setShowCustomForm(true)} className="text-sm font-bold text-primary-green hover:underline">Can't find your food? Add custom</button>
                  </div>
                </>
              ) : (
                <div className="p-10">
                   <button onClick={() => setSelectedFoodForPortion(null)} className="flex items-center gap-2 text-slate-400 hover:text-dark-navy font-bold text-sm mb-10 transition-colors">
                     <ChevronLeft size={18} /> Back to Search
                   </button>
                   
                   <div className="text-center mb-10">
                     <p className="text-xs font-bold text-primary-green uppercase tracking-[0.2em] mb-2">{selectedFoodForPortion.category}</p>
                     <h2 className="text-4xl font-black text-dark-navy mb-4">{selectedFoodForPortion.name}</h2>
                     <div className="flex items-center justify-center gap-6 text-sm font-bold text-slate-400">
                        <span>P: {selectedFoodForPortion.protein}g</span>
                        <span>C: {selectedFoodForPortion.carbs}g</span>
                        <span>F: {selectedFoodForPortion.fats}g</span>
                     </div>
                   </div>

                   <div className="bg-slate-50 p-8 rounded-[32px] border border-slate-100 mb-10">
                      <div className="flex items-center justify-between mb-8">
                         <p className="font-bold text-dark-navy">Portion Multiplier</p>
                         <span className="px-4 py-2 bg-white rounded-xl font-black text-primary-green shadow-sm">{portionMultiplier}x</span>
                      </div>
                      <div className="flex gap-3">
                         {[0.5, 1, 1.5, 2].map(m => (
                           <button 
                            key={m} 
                            onClick={() => setPortionMultiplier(m)}
                            className={`flex-grow py-3 rounded-xl font-bold transition-all ${portionMultiplier === m ? 'bg-primary-green text-white shadow-lg shadow-primary-green/20' : 'bg-white text-slate-500 border border-slate-200'}`}
                           >
                             {m}x
                           </button>
                         ))}
                      </div>
                      <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-2xl flex flex-col items-center">
                           <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Calories</p>
                           <p className="text-xl font-black text-dark-navy">{Math.floor(selectedFoodForPortion.calories * portionMultiplier)}</p>
                        </div>
                        <div className="bg-white p-4 rounded-2xl flex flex-col items-center">
                           <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Serving</p>
                           <p className="text-xl font-black text-dark-navy">{selectedFoodForPortion.servingSize * portionMultiplier}{selectedFoodForPortion.servingUnit}</p>
                        </div>
                      </div>
                   </div>

                   <button 
                    onClick={() => addFoodToMeal(selectedFoodForPortion, portionMultiplier, showAddModal.mealType!)}
                    className="w-full py-5 bg-primary-green text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary-green/20 active:scale-95 transition-all"
                   >
                     Add to {showAddModal.mealType}
                   </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Custom Food Form Modal */}
      <AnimatePresence>
        {showCustomForm && (
           <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
              <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               className="absolute inset-0 bg-dark-navy/80 backdrop-blur-md"
              />
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                className="relative bg-white w-full max-w-md p-10 rounded-[40px] shadow-2xl"
              >
                 <h2 className="text-2xl font-bold mb-8">Add Custom Food</h2>
                 <form onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const food: Food = {
                      id: 'custom-' + Date.now(),
                      name: formData.get('name') as string,
                      category: 'Custom',
                      servingSize: parseInt(formData.get('servingSize') as string),
                      servingUnit: formData.get('servingUnit') as string,
                      calories: parseInt(formData.get('calories') as string),
                      protein: parseInt(formData.get('protein') as string),
                      carbs: parseInt(formData.get('carbs') as string),
                      fats: parseInt(formData.get('fats') as string),
                      fiber: 0
                    };
                    const newCustom = [food, ...customFoods];
                    setCustomFoods(newCustom);
                    localStorage.setItem('customFoods', JSON.stringify(newCustom));
                    setShowCustomForm(false);
                    setSelectedFoodForPortion(food);
                 }} className="space-y-4">
                    <input name="name" placeholder="Food Name" required className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none font-medium" />
                    <div className="grid grid-cols-2 gap-4">
                      <input name="servingSize" placeholder="Serving Size" type="number" required className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none font-medium" />
                      <input name="servingUnit" placeholder="Unit (e.g. g, cup)" required className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none font-medium" />
                    </div>
                    <input name="calories" placeholder="Calories" type="number" required className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none font-medium" />
                    <div className="grid grid-cols-3 gap-4">
                      <input name="protein" placeholder="Prot (g)" type="number" className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none font-medium" />
                      <input name="carbs" placeholder="Carbs (g)" type="number" className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none font-medium" />
                      <input name="fats" placeholder="Fats (g)" type="number" className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none font-medium" />
                    </div>
                    <div className="flex gap-4 pt-4">
                       <button type="button" onClick={() => setShowCustomForm(false)} className="flex-grow py-4 bg-slate-100 text-slate-500 rounded-2xl font-bold">Cancel</button>
                       <button type="submit" className="flex-grow py-4 bg-primary-green text-white rounded-2xl font-bold shadow-lg shadow-primary-green/20">Save Food</button>
                    </div>
                 </form>
              </motion.div>
           </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MacroBar({ label, current, target, color, unit }: { label: string, current: number, target: number, color: string, unit: string }) {
  const percent = Math.min(100, (current / target) * 100);
  return (
    <div className="space-y-3">
       <div className="flex justify-between items-end">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
          <p className="text-xs font-black text-dark-navy">{Math.floor(current)}/{target}{unit}</p>
       </div>
       <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            className="h-full rounded-full"
            style={{ backgroundColor: color }}
          />
       </div>
    </div>
  );
}

function MealSection({ title, icon, foods, onAdd, onRemove }: { title: string, icon: React.ReactNode, foods: LoggedFood[], onAdd: () => void, onRemove: (id: string) => void }) {
  const totalCals = foods.reduce((acc, f) => acc + f.calories * f.portion, 0);
  const [isExpanded, setIsExpanded] = useState(foods.length > 0);

  return (
    <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden transition-all">
       <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-6 flex items-center justify-between cursor-pointer group"
       >
          <div className="flex items-center gap-4">
             <div className="p-3 bg-slate-50 text-dark-navy rounded-2xl group-hover:bg-slate-100 transition-colors">{icon}</div>
             <div>
                <h4 className="font-bold text-dark-navy text-lg">{title}</h4>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {foods.length} items logged • {Math.floor(totalCals)} kcal
                </p>
             </div>
          </div>
          <div className="flex items-center gap-4">
             <button 
              onClick={(e) => { e.stopPropagation(); onAdd(); }}
              className="p-3 bg-primary-green text-white rounded-xl shadow-lg shadow-primary-green/20 hover:scale-105 active:scale-95 transition-all"
             >
               <Plus size={20} />
             </button>
             <ChevronDown size={20} className={`text-slate-300 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          </div>
       </div>

       <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="px-6 pb-6"
            >
               <div className="space-y-2 border-t border-slate-50 pt-6">
                  {foods.length === 0 ? (
                    <div className="py-8 text-center bg-slate-50/50 rounded-2xl border border-dashed border-slate-100">
                       <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No foods logged yet. Tap + to add.</p>
                    </div>
                  ) : (
                    foods.map(food => (
                      <div key={food.logId} className="group p-4 bg-slate-50 hover:bg-white border hover:border-slate-200 rounded-2xl transition-all flex items-center justify-between">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-primary-green text-xs shadow-sm">
                               {Math.floor(food.calories * food.portion)}
                            </div>
                            <div>
                               <h5 className="font-bold text-dark-navy text-sm">{food.name}</h5>
                               <p className="text-xs text-slate-500">{food.portion}x {food.servingSize}{food.servingUnit}</p>
                            </div>
                         </div>
                         <button 
                          onClick={() => onRemove(food.logId)}
                          className="p-2 text-slate-200 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"
                         >
                            <Trash2 size={16} />
                         </button>
                      </div>
                    ))
                  )}
               </div>
            </motion.div>
          )}
       </AnimatePresence>
    </div>
  );
}

function WeeklyNutritionChart({ history, target }: { history: MealHistory, target: number }) {
  const weekData = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const log = history[dateStr];
    const calories = log ? [
      ...log.breakfast, ...log.morningSnack, ...log.lunch, ...log.eveningSnack, ...log.dinner
    ].reduce((acc, f) => acc + f.calories * f.portion, 0) : 0;
    
    return { 
      day: d.toLocaleDateString('en-US', { weekday: 'short' }), 
      calories,
      isToday: i === 0
    };
  }).reverse();

  const maxCals = Math.max(...weekData.map(d => d.calories), target, 2000);

  return (
    <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm">
       <div className="flex justify-between items-center mb-12">
          <h3 className="text-xl font-bold text-dark-navy">Weekly Calorie Consumption</h3>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary-green rounded-full" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target: {target} kcal</span>
          </div>
       </div>

       <div className="relative h-80 flex items-end justify-between gap-4">
          {/* Target Line */}
          <div 
            className="absolute left-0 right-0 border-t-2 border-dashed border-slate-100 z-0" 
            style={{ bottom: `${(target / maxCals) * 100}%` }}
          />
          
          {weekData.map((d, i) => (
            <div key={i} className="flex-grow flex flex-col items-center group z-10">
               <div className="relative w-full flex-grow flex items-end justify-center mb-4">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.calories / maxCals) * 100}%` }}
                    className={`w-full max-w-[50px] rounded-t-2xl transition-all ${d.calories > target ? 'bg-rose-500' : d.isToday ? 'bg-primary-green shadow-xl shadow-primary-green/20' : 'bg-slate-200'}`}
                  />
                  <div className="absolute bottom-full mb-2 bg-dark-navy text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                    {Math.floor(d.calories)} kcal
                  </div>
               </div>
               <span className={`text-xs font-bold ${d.isToday ? 'text-primary-green' : 'text-slate-400'} uppercase tracking-widest`}>{d.day}</span>
            </div>
          ))}
       </div>
    </div>
  );
}

function PieChartIcon({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
      <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
    </svg>
  );
}
