import React, { useState, useEffect } from 'react';
import {
  Footprints,
  Flame,
  Play,
  Square,
  Plus,
  Compass,
  Clock,
  TrendingUp,
  Activity,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { DailyStepRecord, ActivityLog, UserProfile } from '../types';

interface StepTrackerProps {
  stepRecord: DailyStepRecord;
  onUpdateStepRecord: (record: DailyStepRecord) => void;
  userProfile: UserProfile;
}

export const StepTracker: React.FC<StepTrackerProps> = ({
  stepRecord,
  onUpdateStepRecord,
  userProfile,
}) => {
  const [isSimulatingWalk, setIsSimulatingWalk] = useState(false);
  const [showAddActivityModal, setShowAddActivityModal] = useState(false);
  const [actType, setActType] = useState<ActivityLog['type']>('running');
  const [actDuration, setActDuration] = useState('30');
  const [actCalories, setActCalories] = useState('220');

  // Auto-step simulation timer
  useEffect(() => {
    let interval: any = null;
    if (isSimulatingWalk) {
      interval = setInterval(() => {
        const addSteps = Math.floor(Math.random() * 8) + 12; // 12-20 steps per interval
        const addedKm = parseFloat((addSteps * 0.00075).toFixed(3));
        const addedCal = Math.round(addSteps * 0.045);

        onUpdateStepRecord({
          ...stepRecord,
          steps: stepRecord.steps + addSteps,
          distanceKm: parseFloat((stepRecord.distanceKm + addedKm).toFixed(2)),
          activeCaloriesBurned: stepRecord.activeCaloriesBurned + addedCal,
          activeMinutes: stepRecord.activeMinutes + (Math.random() > 0.8 ? 1 : 0),
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isSimulatingWalk, stepRecord, onUpdateStepRecord]);

  const handleAddActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const duration = parseInt(actDuration) || 0;
    const calories = parseInt(actCalories) || 0;

    const newActivity: ActivityLog = {
      id: `act_${Date.now()}`,
      type: actType,
      durationMinutes: duration,
      caloriesBurned: calories,
      timestamp: new Date().toISOString(),
    };

    const updatedActivities = [newActivity, ...(stepRecord.activities || [])];
    onUpdateStepRecord({
      ...stepRecord,
      activeCaloriesBurned: stepRecord.activeCaloriesBurned + calories,
      activeMinutes: stepRecord.activeMinutes + duration,
      activities: updatedActivities,
    });

    setShowAddActivityModal(false);
  };

  const progressPercent = Math.min(
    100,
    Math.round((stepRecord.steps / userProfile.dailyStepGoal) * 100)
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <Footprints className="w-3.5 h-3.5 text-emerald-600" />
            <span>Pedometer & Active Motion Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Step Counter & Activity Tracker
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl">
            Track real-time steps, distance walked, active calories burned, and log extra workouts.
          </p>
        </div>

        <button
          id="toggle-walk-sim-btn"
          onClick={() => setIsSimulatingWalk(!isSimulatingWalk)}
          className={`py-3 px-5 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all cursor-pointer ${
            isSimulatingWalk
              ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse'
              : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20'
          }`}
        >
          {isSimulatingWalk ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              <span>Pause Auto-Walking Simulation</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>Start Auto-Walking Simulator</span>
            </>
          )}
        </button>
      </div>

      {/* Main Step Stats Circle Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left Step Counter & Circle (7 cols) */}
        <div className="md:col-span-7 flex flex-col items-center justify-center space-y-4 text-center">
          <div className="relative w-56 h-56 flex items-center justify-center">
            {/* SVG Progress Circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="112"
                cy="112"
                r="96"
                stroke="currentColor"
                strokeWidth="14"
                className="text-slate-100"
                fill="transparent"
              />
              <circle
                cx="112"
                cy="112"
                r="96"
                stroke="currentColor"
                strokeWidth="14"
                className="text-emerald-500 transition-all duration-500"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 96}
                strokeDashoffset={2 * Math.PI * 96 * (1 - progressPercent / 100)}
                strokeLinecap="round"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-1">
              <Footprints className="w-7 h-7 text-emerald-600 animate-bounce" />
              <div className="text-3xl font-black text-slate-900 tracking-tight">
                {stepRecord.steps.toLocaleString()}
              </div>
              <div className="text-xs font-bold text-slate-400">
                / {userProfile.dailyStepGoal.toLocaleString()} steps
              </div>
            </div>
          </div>

          <div className="text-xs font-bold text-emerald-700">
            {progressPercent}% of Daily Goal Completed
          </div>
        </div>

        {/* Right Active Metrics (5 cols) */}
        <div className="md:col-span-5 space-y-4 border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-8">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Distance Covered</span>
              <div className="text-2xl font-black text-slate-900 mt-0.5">{stepRecord.distanceKm} <span className="text-xs font-bold text-slate-400">km</span></div>
            </div>
            <Compass className="w-8 h-8 text-indigo-500 opacity-80" />
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Active Calories Burned</span>
              <div className="text-2xl font-black text-amber-600 mt-0.5">{stepRecord.activeCaloriesBurned} <span className="text-xs font-bold text-slate-400">kcal</span></div>
            </div>
            <Flame className="w-8 h-8 text-amber-500 opacity-80" />
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Active Duration</span>
              <div className="text-2xl font-black text-emerald-600 mt-0.5">{stepRecord.activeMinutes} <span className="text-xs font-bold text-slate-400">mins</span></div>
            </div>
            <Clock className="w-8 h-8 text-emerald-500 opacity-80" />
          </div>
        </div>
      </div>

      {/* Activity Log Section */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-black text-slate-900">Today's Logged Activities</h2>
            <p className="text-xs text-slate-500 font-medium">Extra workouts contributing to calorie burn</p>
          </div>

          <button
            onClick={() => setShowAddActivityModal(true)}
            className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 text-emerald-600" />
            <span>Log Extra Activity</span>
          </button>
        </div>

        {stepRecord.activities?.length === 0 ? (
          <p className="text-xs text-slate-400 italic font-medium">No extra activities logged today yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {stepRecord.activities.map((act) => (
              <div
                key={act.id}
                className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center font-bold uppercase text-xs">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 capitalize">{act.type}</h3>
                    <p className="text-[11px] text-slate-500 font-medium">{act.durationMinutes} minutes active</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-sm font-black text-amber-600">+{act.caloriesBurned}</span>
                  <span className="text-[10px] text-slate-400 font-bold"> kcal</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Activity Modal */}
      {showAddActivityModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-xl">
            <h3 className="text-base font-black text-slate-900">Log Extra Activity</h3>
            <form onSubmit={handleAddActivitySubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Activity Type</label>
                <select
                  value={actType}
                  onChange={(e) => setActType(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
                >
                  <option value="running">Running / Jogging</option>
                  <option value="cycling">Cycling</option>
                  <option value="swimming">Swimming</option>
                  <option value="hiit">HIIT Cardio</option>
                  <option value="gym">Weight Lifting</option>
                  <option value="yoga">Yoga / Stretching</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Duration (Minutes)</label>
                <input
                  type="number"
                  value={actDuration}
                  onChange={(e) => setActDuration(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Calories Burned (kcal)</label>
                <input
                  type="number"
                  value={actCalories}
                  onChange={(e) => setActCalories(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddActivityModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold cursor-pointer shadow-sm"
                >
                  Save Activity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
