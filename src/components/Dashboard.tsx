import React, { useState } from 'react';
import {
  Flame,
  Footprints,
  Plus,
  Camera,
  Trash2,
  ChevronRight,
  Sparkles,
  Droplets,
  Heart,
  TrendingUp,
  AlertTriangle,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  LoggedFoodItem,
  UserProfile,
  DailyStepRecord,
  DailyWaterRecord,
  MealCategory,
} from '../types';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { WaterTracker } from './WaterTracker';
import { DataExportWidget } from './DataExportWidget';

interface DashboardProps {
  userProfile: UserProfile;
  foodLogs: LoggedFoodItem[];
  stepRecord: DailyStepRecord;
  waterRecord: DailyWaterRecord;
  onDeleteLog: (id: string) => void;
  onNavigateScanner: () => void;
  onNavigateCoach: () => void;
  onNavigateSteps: () => void;
  onNavigatePlans: () => void;
  onAddManualMeal: (meal: LoggedFoodItem) => void;
  onAddWater: (amountMl: number) => void;
  onDeleteWaterLog: (id: string) => void;
  onResetWater: () => void;
  onUpdateWaterGoal: (newGoalMl: number) => void;
  onOpenAuth: () => void;
}

const WEEKLY_SUMMARY_DATA = [
  { day: 'Mon', calories: 1820, steps: 9400, target: 1850 },
  { day: 'Tue', calories: 1790, steps: 10200, target: 1850 },
  { day: 'Wed', calories: 1910, steps: 8800, target: 1850 },
  { day: 'Thu', calories: 1840, steps: 11100, target: 1850 },
  { day: 'Fri', calories: 1750, steps: 9800, target: 1850 },
  { day: 'Sat', calories: 1950, steps: 12400, target: 1850 },
  { day: 'Today', calories: 0, steps: 0, target: 1850 }, // Populated dynamically
];

export const Dashboard: React.FC<DashboardProps> = ({
  userProfile,
  foodLogs,
  stepRecord,
  waterRecord,
  onDeleteLog,
  onNavigateScanner,
  onNavigateCoach,
  onNavigateSteps,
  onNavigatePlans,
  onAddManualMeal,
  onAddWater,
  onDeleteWaterLog,
  onResetWater,
  onUpdateWaterGoal,
  onOpenAuth,
}) => {
  const [showManualModal, setShowManualModal] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualCalories, setManualCalories] = useState('350');
  const [manualProtein, setManualProtein] = useState('20');
  const [manualCarbs, setManualCarbs] = useState('35');
  const [manualFat, setManualFat] = useState('12');
  const [manualCategory, setManualCategory] = useState<MealCategory>('snack');

  // Calculate Today's Totals
  const todayCalories = foodLogs.reduce((acc, item) => acc + item.calories, 0);
  const todayProtein = foodLogs.reduce((acc, item) => acc + (item.macros?.proteinGrams || 0), 0);
  const todayCarbs = foodLogs.reduce((acc, item) => acc + (item.macros?.carbsGrams || 0), 0);
  const todayFat = foodLogs.reduce((acc, item) => acc + (item.macros?.fatGrams || 0), 0);
  const todayFiber = foodLogs.reduce((acc, item) => acc + (item.macros?.fiberGrams || 0), 0);

  // Active Calories burned from steps
  const activeCaloriesBurned = stepRecord.activeCaloriesBurned || Math.round(stepRecord.steps * 0.04);
  const netCalories = todayCalories - activeCaloriesBurned;
  const remainingCalories = userProfile.dailyCalorieGoal - netCalories;

  const chartData = WEEKLY_SUMMARY_DATA.map((d) =>
    d.day === 'Today'
      ? { ...d, calories: todayCalories, steps: stepRecord.steps }
      : d
  );

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle) return;

    const newLog: LoggedFoodItem = {
      id: `manual_${Date.now()}`,
      category: manualCategory,
      timestamp: new Date().toISOString(),
      dishName: manualTitle,
      portionEstimate: 'Custom Serving',
      confidenceScore: 100,
      calories: parseInt(manualCalories) || 0,
      macros: {
        proteinGrams: parseFloat(manualProtein) || 0,
        carbsGrams: parseFloat(manualCarbs) || 0,
        fatGrams: parseFloat(manualFat) || 0,
        fiberGrams: 4,
        sugarGrams: 5,
        sodiumMg: 300,
        waterMl: 100,
      },
      micronutrients: [],
      healthScore: 8,
      glycemicImpact: 'Medium',
      processingLevel: 'Minimally Processed',
      benefits: ['Custom logged food item contributing to daily macro goals.'],
      pros: ['Supports balanced macro intake.'],
      clausesAndCons: ['Manual log - double check serving weights for precision.'],
      healthTip: 'Keep up consistent daily logging for optimal goal tracking!',
      isManual: true,
    };

    onAddManualMeal(newLog);
    setShowManualModal(false);
    setManualTitle('');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Welcome Banner & Goal Hero */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200">
                Daily Nutrition Overview
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Welcome back, {userProfile.name.split(' ')[0]} 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
              Targeting <span className="text-emerald-600 font-bold">{userProfile.goal.replace('_', ' ')}</span> with{' '}
              <span className="text-slate-900 font-bold">{userProfile.dailyCalorieGoal} kcal</span> goal. Log meals with a photo or chat with your AI coach anytime!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              id="dash-scan-photo-btn"
              onClick={onNavigateScanner}
              className="py-3 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-md shadow-emerald-500/20 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Camera className="w-4 h-4 fill-white text-emerald-500" />
              <span>Scan Food Photo</span>
            </button>
            <button
              onClick={() => setShowManualModal(true)}
              className="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm border border-slate-300 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 text-slate-700" />
              <span>Manual Entry</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Calorie Ring & Net Summary */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500/30" />
              <span>Calorie Balance</span>
            </div>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                remainingCalories >= 0
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-100 text-rose-800 border border-rose-200'
              }`}
            >
              {remainingCalories >= 0 ? `${remainingCalories} kcal left` : `${Math.abs(remainingCalories)} kcal over`}
            </span>
          </div>

          <div className="flex items-center justify-around py-2">
            <div className="text-center">
              <div className="text-2xl font-black text-slate-900">{todayCalories}</div>
              <div className="text-[11px] text-slate-500 font-bold uppercase">Consumed</div>
            </div>
            <div className="text-lg font-bold text-slate-300">-</div>
            <div className="text-center">
              <div className="text-2xl font-black text-amber-500">{activeCaloriesBurned}</div>
              <div className="text-[11px] text-slate-500 font-bold uppercase">Burned</div>
            </div>
            <div className="text-lg font-bold text-slate-300">=</div>
            <div className="text-center">
              <div className="text-2xl font-black text-emerald-600">{netCalories}</div>
              <div className="text-[11px] text-slate-500 font-bold uppercase">Net Total</div>
            </div>
          </div>

          {/* Calorie Progress Bar */}
          <div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.round((todayCalories / userProfile.dailyCalorieGoal) * 100))}%`,
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-500 mt-1.5 font-bold">
              <span>Goal: {userProfile.dailyCalorieGoal} kcal</span>
              <span className="text-emerald-600">{Math.round((todayCalories / userProfile.dailyCalorieGoal) * 100)}%</span>
            </div>
          </div>
        </div>

        {/* Card 2: Macro Distributions */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between text-slate-800 font-bold text-sm">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-600" />
              <span>Macro Target Progress</span>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {/* Protein */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-bold">
                <span className="text-slate-700">Protein</span>
                <span className="text-slate-400">
                  <strong className="text-slate-900">{todayProtein}g</strong> / {userProfile.proteinGoalGrams}g
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((todayProtein / userProfile.proteinGoalGrams) * 100))}%`,
                  }}
                />
              </div>
            </div>

            {/* Carbs */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-bold">
                <span className="text-slate-700">Carbohydrates</span>
                <span className="text-slate-400">
                  <strong className="text-slate-900">{todayCarbs}g</strong> / {userProfile.carbsGoalGrams}g
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((todayCarbs / userProfile.carbsGoalGrams) * 100))}%`,
                  }}
                />
              </div>
            </div>

            {/* Fats */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-bold">
                <span className="text-slate-700">Healthy Fats</span>
                <span className="text-slate-400">
                  <strong className="text-slate-900">{todayFat}g</strong> / {userProfile.fatGoalGrams}g
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-rose-500 h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((todayFat / userProfile.fatGoalGrams) * 100))}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Step Counter Widget */}
        <div
          onClick={onNavigateSteps}
          className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4 hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
              <Footprints className="w-4 h-4 text-emerald-500" />
              <span>Daily Movement</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-black text-emerald-600">{stepRecord.steps.toLocaleString()}</div>
              <div className="text-xs font-bold text-slate-400 mt-0.5">
                / {userProfile.dailyStepGoal.toLocaleString()} steps
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-slate-800">{stepRecord.distanceKm} km</div>
              <div className="text-xs font-semibold text-slate-400">{stepRecord.activeMinutes} mins active</div>
            </div>
          </div>

          <div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.round((stepRecord.steps / userProfile.dailyStepGoal) * 100))}%`,
                }}
              />
            </div>
            <p className="text-[11px] text-emerald-700 font-bold mt-2">
              ⚡ Tap to open pedometer & auto-walking simulator!
            </p>
          </div>
        </div>
      </div>

      {/* Dedicated Water Intake Tracker Widget */}
      <WaterTracker
        waterRecord={waterRecord}
        userProfile={userProfile}
        onAddWater={onAddWater}
        onDeleteWaterLog={onDeleteWaterLog}
        onResetWater={onResetWater}
        onUpdateWaterGoal={onUpdateWaterGoal}
      />

      {/* Weekly Nutrition & Activity Export Widget */}
      <DataExportWidget
        userProfile={userProfile}
        foodLogs={foodLogs}
        stepRecord={stepRecord}
        waterRecord={waterRecord}
      />

      {/* Main Grid: Food Diary + AI Recommendations Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Food Diary (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">Today's Logged Meals</h2>
              <p className="text-xs text-slate-500">Detailed nutrition, health pros & clauses per meal</p>
            </div>
            <button
              onClick={onNavigateScanner}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 bg-emerald-100 px-3 py-1.5 rounded-xl border border-emerald-200"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Scan Photo</span>
            </button>
          </div>

          {foodLogs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-3 shadow-sm">
              <Flame className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm text-slate-800 font-bold">No meals logged for today yet</p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Snap a food picture or use manual entry to start tracking your macros and health benefits.
              </p>
              <button
                onClick={onNavigateScanner}
                className="inline-flex items-center gap-2 py-2.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-md shadow-emerald-500/20"
              >
                <Camera className="w-3.5 h-3.5 fill-white" />
                <span>Scan Food Now</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {foodLogs.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.dishName}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                        />
                      ) : (
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-600 flex-shrink-0 font-bold text-xl">
                          🥗
                        </div>
                      )}

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider">
                            {item.category}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-400">
                            {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <h3 className="text-base font-extrabold text-slate-900 leading-tight">{item.dishName}</h3>
                        <p className="text-xs font-semibold text-slate-500">{item.portionEstimate}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="text-right">
                        <div className="text-lg font-black text-emerald-600">{item.calories} <span className="text-xs font-semibold text-slate-400">kcal</span></div>
                        <div className="text-[10px] font-bold text-slate-500">
                          P: {item.macros?.proteinGrams}g | C: {item.macros?.carbsGrams}g | F: {item.macros?.fatGrams}g
                        </div>
                      </div>

                      <button
                        onClick={() => onDeleteLog(item.id)}
                        className="text-slate-400 hover:text-rose-600 p-1.5 rounded-xl hover:bg-rose-50 transition-colors"
                        title="Delete entry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Highlights Pill Badges: Pros & Clauses */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                    {item.benefits?.[0] && (
                      <div className="flex items-center gap-1.5 text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span className="truncate">{item.benefits[0]}</span>
                      </div>
                    )}
                    {item.clausesAndCons?.[0] && (
                      <div className="flex items-center gap-1.5 text-amber-800 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200 font-medium">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                        <span className="truncate">{item.clausesAndCons[0]}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar: Weekly Chart & AI Coach Assistant Banner (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* AI Coach Banner */}
          <div className="bg-indigo-600 rounded-3xl p-5 text-white shadow-md flex flex-col space-y-3">
            <div className="flex items-center gap-2 font-bold text-sm">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span>AI Coach Assistant</span>
            </div>
            <p className="text-xs text-indigo-100 leading-relaxed bg-white/10 p-3.5 rounded-2xl border border-white/10">
              "Great macro distribution today! You're currently at {todayProtein}g protein out of {userProfile.proteinGoalGrams}g. Pair your next meal with complex carbs to optimize energy for evening recovery."
            </p>
            <button
              id="dash-chat-coach-btn"
              onClick={onNavigateCoach}
              className="w-full py-2.5 px-3 rounded-2xl bg-white hover:bg-slate-100 text-indigo-700 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <span>Chat with AI Coach</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Nav Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div
              onClick={onNavigatePlans}
              className="bg-white border border-slate-100 hover:border-emerald-300 p-4 rounded-3xl cursor-pointer transition-all space-y-1 shadow-sm"
            >
              <div className="text-emerald-700 font-extrabold text-xs">AI Diet Plan</div>
              <p className="text-[11px] font-medium text-slate-500">Personalized 7-day meal schedules</p>
            </div>
            <div
              onClick={onNavigatePlans}
              className="bg-white border border-slate-100 hover:border-indigo-300 p-4 rounded-3xl cursor-pointer transition-all space-y-1 shadow-sm"
            >
              <div className="text-indigo-600 font-extrabold text-xs">Workout Plan</div>
              <p className="text-[11px] font-medium text-slate-500">Exercises, sets, reps & burn</p>
            </div>
          </div>

          {/* Weekly Calorie Trend Bar Chart */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <span>Weekly Calorie Trend</span>
              </div>
              <span className="text-[10px] text-slate-400">Goal: 1,850</span>
            </div>

            <div className="h-44 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} width={30} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '11px', color: '#0f172a' }}
                  />
                  <Bar dataKey="calories" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Entry Modal */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-lg font-black text-slate-900">Log Manual Meal</h3>
            <form onSubmit={handleManualSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Meal Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Greek Yogurt with Honey"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Category</label>
                  <select
                    value={manualCategory}
                    onChange={(e) => setManualCategory(e.target.value as MealCategory)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2.5 text-slate-900 font-medium"
                  >
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Calories (kcal)</label>
                  <input
                    type="number"
                    value={manualCalories}
                    onChange={(e) => setManualCalories(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2.5 text-slate-900 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Protein (g)</label>
                  <input
                    type="number"
                    value={manualProtein}
                    onChange={(e) => setManualProtein(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 text-slate-900 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Carbs (g)</label>
                  <input
                    type="number"
                    value={manualCarbs}
                    onChange={(e) => setManualCarbs(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 text-slate-900 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Fat (g)</label>
                  <input
                    type="number"
                    value={manualFat}
                    onChange={(e) => setManualFat(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 text-slate-900 font-medium"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="flex-1 py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-2xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-colors shadow-md shadow-emerald-500/20"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
