import React, { useState } from 'react';
import {
  Calendar,
  Dumbbell,
  Utensils,
  Sparkles,
  Flame,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  RefreshCw,
  Zap,
  Video,
} from 'lucide-react';
import { DietPlan, WorkoutPlan, UserProfile } from '../types';
import { WorkoutVideoHub } from './WorkoutVideoHub';

interface DietWorkoutPlansProps {
  userProfile: UserProfile;
  dietPlan: DietPlan | null;
  workoutPlan: WorkoutPlan | null;
  onGenerateDietPlan: () => Promise<void>;
  onGenerateWorkoutPlan: () => Promise<void>;
  onLogWorkoutActivity?: (title: string, caloriesBurned: number) => void;
}

export const DietWorkoutPlans: React.FC<DietWorkoutPlansProps> = ({
  userProfile,
  dietPlan,
  workoutPlan,
  onGenerateDietPlan,
  onGenerateWorkoutPlan,
  onLogWorkoutActivity,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'diet' | 'workout' | 'videos'>('diet');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [isGeneratingDiet, setIsGeneratingDiet] = useState<boolean>(false);
  const [isGeneratingWorkout, setIsGeneratingWorkout] = useState<boolean>(false);

  const handleGenerateDiet = async () => {
    setIsGeneratingDiet(true);
    try {
      await onGenerateDietPlan();
    } finally {
      setIsGeneratingDiet(false);
    }
  };

  const handleGenerateWorkout = async () => {
    setIsGeneratingWorkout(true);
    try {
      await onGenerateWorkoutPlan();
    } finally {
      setIsGeneratingWorkout(false);
    }
  };

  const activeDietDay = dietPlan?.weeklyDays?.[selectedDayIndex];
  const activeWorkoutDay = workoutPlan?.weeklyDays?.[selectedDayIndex];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>AI Nutritionist & Exercise Specialist</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Personalized Diet & Workout Plans
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            Tailored specifically for <strong className="text-emerald-700">{userProfile.goal.replace('_', ' ')}</strong> ({userProfile.dietType} diet, {userProfile.dailyCalorieGoal} kcal/day).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            id="gen-diet-plan-btn"
            onClick={handleGenerateDiet}
            disabled={isGeneratingDiet}
            className="py-2.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
          >
            {isGeneratingDiet ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Generating Meal Plan...</span>
              </>
            ) : (
              <>
                <Utensils className="w-4 h-4" />
                <span>{dietPlan ? 'Regenerate Diet Plan' : 'Generate AI Diet Plan'}</span>
              </>
            )}
          </button>

          <button
            id="gen-workout-plan-btn"
            onClick={handleGenerateWorkout}
            disabled={isGeneratingWorkout}
            className="py-2.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-300 flex items-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {isGeneratingWorkout ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Generating Workouts...</span>
              </>
            ) : (
              <>
                <Dumbbell className="w-4 h-4 text-emerald-600" />
                <span>{workoutPlan ? 'Regenerate Workouts' : 'Generate Workout Routine'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sub Tabs Selector: Diet vs Workout vs Recommended Videos */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4 overflow-x-auto">
        <div className="flex gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 flex-wrap">
          <button
            onClick={() => setActiveSubTab('diet')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeSubTab === 'diet'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>7-Day Diet Plan</span>
          </button>

          <button
            onClick={() => setActiveSubTab('workout')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeSubTab === 'workout'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Dumbbell className="w-4 h-4" />
            <span>7-Day Workout Plan</span>
          </button>

          <button
            onClick={() => setActiveSubTab('videos')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeSubTab === 'videos'
                ? 'bg-rose-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>🎉 Cheer Up & Workout Videos</span>
          </button>
        </div>
      </div>

      {/* Days Selector Tabs (Day 1 - Day 7) - Only for Diet & Workout Plan subtabs */}
      {activeSubTab !== 'videos' && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {Array.from({ length: 7 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedDayIndex(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border cursor-pointer ${
                selectedDayIndex === idx
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Day {idx + 1}
            </button>
          ))}
        </div>
      )}

      {/* VIEW CONTENT */}
      {activeSubTab === 'videos' ? (
        <WorkoutVideoHub onLogWorkoutActivity={onLogWorkoutActivity} />
      ) : activeSubTab === 'diet' ? (
        /* DIET PLAN VIEW */
        !dietPlan ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-4 shadow-sm">
            <Utensils className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-lg font-black text-slate-900">No Diet Plan Generated Yet</h3>
            <p className="text-xs text-slate-500 font-medium max-w-md mx-auto">
              Click the button below to generate a science-backed 7-day meal plan customized with benefits, pros, and clauses per meal.
            </p>
            <button
              onClick={handleGenerateDiet}
              disabled={isGeneratingDiet}
              className="py-3 px-6 rounded-2xl bg-emerald-500 text-white font-bold text-xs inline-flex items-center gap-2 shadow-sm hover:bg-emerald-600 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-white" />
              <span>Generate My 7-Day Diet Plan</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Overview Banner */}
            {dietPlan.overview && (
              <div className="p-4 bg-white border border-slate-200 rounded-2xl text-xs text-slate-700 shadow-sm">
                <span className="font-extrabold text-emerald-700">Diet Overview: </span>
                <span className="font-medium">{dietPlan.overview}</span>
              </div>
            )}

            {/* Daily Meals Breakdown */}
            {activeDietDay ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                  <div>
                    <h2 className="text-base font-black text-slate-900">{activeDietDay.dayName}</h2>
                    <p className="text-xs text-emerald-700 font-bold">Focus: {activeDietDay.focus}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-amber-600">{activeDietDay.dailyTotalCalories}</span>
                    <span className="text-xs text-slate-400 font-bold"> kcal total</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeDietDay.meals.map((meal, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-slate-200 rounded-3xl p-5 space-y-3 shadow-sm hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold capitalize">
                            {meal.category}
                          </span>
                          <h3 className="text-base font-extrabold text-slate-900 mt-1">{meal.title}</h3>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-black text-amber-600">{meal.estimatedCalories}</span>
                          <span className="text-[10px] text-slate-400 font-bold"> kcal</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 font-medium leading-relaxed">{meal.description}</p>

                      {/* Macros Tag Bar */}
                      <div className="flex items-center gap-2 text-[11px] font-bold">
                        <span className="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
                          P: {meal.proteinGrams}g
                        </span>
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                          C: {meal.carbsGrams}g
                        </span>
                        <span className="px-2 py-0.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">
                          F: {meal.fatGrams}g
                        </span>
                      </div>

                      {/* Benefits & Clauses */}
                      <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                        {meal.healthBenefits?.length > 0 && (
                          <div className="space-y-1">
                            <span className="text-[10px] font-black text-emerald-700 uppercase tracking-wider">Health Benefits:</span>
                            {meal.healthBenefits.map((b, i) => (
                              <div key={i} className="flex items-start gap-1.5 text-slate-700 font-medium text-[11px]">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {meal.clausesAndWatchouts?.length > 0 && (
                          <div className="space-y-1 pt-1">
                            <span className="text-[10px] font-black text-amber-700 uppercase tracking-wider">Clauses & Watchouts:</span>
                            {meal.clausesAndWatchouts.map((c, i) => (
                              <div key={i} className="flex items-start gap-1.5 text-slate-600 font-medium text-[11px]">
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                                <span>{c}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )
      ) : (
        /* WORKOUT PLAN VIEW */
        !workoutPlan ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-4 shadow-sm">
            <Dumbbell className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-lg font-black text-slate-900">No Workout Plan Generated Yet</h3>
            <p className="text-xs text-slate-500 font-medium max-w-md mx-auto">
              Generate a science-backed 7-day fitness routine tailored to your activity level and fitness goals.
            </p>
            <button
              onClick={handleGenerateWorkout}
              disabled={isGeneratingWorkout}
              className="py-3 px-6 rounded-2xl bg-emerald-500 text-white font-bold text-xs inline-flex items-center gap-2 shadow-sm hover:bg-emerald-600 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-white" />
              <span>Generate 7-Day Workout Plan</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {workoutPlan.overview && (
              <div className="p-4 bg-white border border-slate-200 rounded-2xl text-xs text-slate-700 shadow-sm">
                <span className="font-extrabold text-emerald-700">Workout Philosophy: </span>
                <span className="font-medium">{workoutPlan.overview}</span>
              </div>
            )}

            {activeWorkoutDay ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                  <div>
                    <h2 className="text-base font-black text-slate-900">{activeWorkoutDay.dayName}</h2>
                    <p className="text-xs text-emerald-700 font-bold">Focus: {activeWorkoutDay.focusArea}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-amber-600">{activeWorkoutDay.totalEstimatedBurn}</span>
                    <span className="text-xs text-slate-400 font-bold"> kcal burn</span>
                  </div>
                </div>

                {/* Warmup / Cooldown Info */}
                <div className="flex gap-4 text-xs bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Warmup: <strong className="text-slate-900">{activeWorkoutDay.warmupMinutes} mins</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                    <Clock className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Cooldown: <strong className="text-slate-900">{activeWorkoutDay.cooldownMinutes} mins</strong></span>
                  </div>
                </div>

                {/* Exercises Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeWorkoutDay.exercises?.map((ex, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-slate-200 rounded-3xl p-4 space-y-2 shadow-sm hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-black text-emerald-700 uppercase tracking-wider">
                            Target: {ex.targetMuscles}
                          </span>
                          <h3 className="text-sm font-extrabold text-slate-900">{ex.name}</h3>
                        </div>
                        <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                          ~{ex.estimatedBurnCalories} kcal
                        </span>
                      </div>

                      <div className="text-xs font-bold text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Sets / Reps: {ex.setsRepsOrDuration}</span>
                      </div>

                      <p className="text-[11px] text-slate-500 font-medium italic">
                        💡 Form Tip: {ex.formTips}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )
      )}
    </div>
  );
};
