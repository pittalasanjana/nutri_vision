import React, { useState } from 'react';
import {
  Droplets,
  Plus,
  Trash2,
  RotateCcw,
  Sparkles,
  Check,
  Award,
  Info,
  Clock,
  Settings2,
} from 'lucide-react';
import { DailyWaterRecord, UserProfile } from '../types';

interface WaterTrackerProps {
  waterRecord: DailyWaterRecord;
  userProfile: UserProfile;
  onAddWater: (amountMl: number) => void;
  onDeleteWaterLog: (id: string) => void;
  onResetWater: () => void;
  onUpdateWaterGoal?: (newGoalMl: number) => void;
}

const PRESET_AMOUNTS = [
  { label: '+1 Glass', value: 250, icon: '🥛', desc: 'Standard Glass (250ml)' },
  { label: '+1 Bottle', value: 500, icon: '🧴', desc: 'Sports Bottle (500ml)' },
  { label: '+1 Flask', value: 750, icon: '🧃', desc: 'Insulated Flask (750ml)' },
  { label: '+1 Jug', value: 1000, icon: '🫙', desc: 'Hydration Jug (1000ml)' },
];

export const WaterTracker: React.FC<WaterTrackerProps> = ({
  waterRecord,
  userProfile,
  onAddWater,
  onDeleteWaterLog,
  onResetWater,
  onUpdateWaterGoal,
}) => {
  const [customMl, setCustomMl] = useState<string>('300');
  const [showCustomInput, setShowCustomInput] = useState<boolean>(false);
  const [showGoalEdit, setShowGoalEdit] = useState<boolean>(false);
  const [goalInput, setGoalInput] = useState<string>(userProfile.waterGoalMl.toString());

  const waterGoal = userProfile.waterGoalMl || 2500;
  const currentTotal = waterRecord.totalWaterMl || 0;
  const progressPercent = Math.min(100, Math.round((currentTotal / waterGoal) * 100));
  const remainingMl = Math.max(0, waterGoal - currentTotal);
  const totalCups = Math.ceil(waterGoal / 250);
  const currentCups = Math.floor(currentTotal / 250);

  const handleCustomAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(customMl);
    if (!isNaN(val) && val > 0) {
      onAddWater(val);
      setShowCustomInput(false);
    }
  };

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(goalInput);
    if (!isNaN(val) && val >= 500 && onUpdateWaterGoal) {
      onUpdateWaterGoal(val);
      setShowGoalEdit(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 relative overflow-hidden">
      {/* Decorative Background Glow */}
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 relative z-10">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-bold">
            <Droplets className="w-3.5 h-3.5 text-cyan-600 fill-cyan-600/30" />
            <span>Daily Hydration Tracker</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Water Intake & Hydration Log
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Optimal fluid balance aids fat metabolism, digestion, and cognitive focus.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowGoalEdit(!showGoalEdit)}
            className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Customize Daily Water Goal"
          >
            <Settings2 className="w-3.5 h-3.5 text-slate-500" />
            <span>Target: {waterGoal} ml</span>
          </button>
          <button
            onClick={onResetWater}
            className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 text-xs font-bold border border-slate-200 flex items-center gap-1 transition-colors cursor-pointer"
            title="Reset Today's Water"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Goal Edit Popup */}
      {showGoalEdit && (
        <form onSubmit={handleGoalSubmit} className="bg-cyan-50 border border-cyan-200 rounded-2xl p-4 flex items-center gap-3 text-xs">
          <div className="flex-1">
            <label className="block text-cyan-900 font-bold mb-1">Set Daily Water Target (ml):</label>
            <input
              type="number"
              step="50"
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              className="w-full bg-white border border-cyan-300 rounded-xl px-3 py-1.5 text-slate-900 font-bold focus:outline-none focus:border-cyan-500"
            />
          </div>
          <button
            type="submit"
            className="mt-5 py-2 px-4 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-xl shadow-sm cursor-pointer"
          >
            Update Goal
          </button>
        </form>
      )}

      {/* Hydration Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left Visual Cup / Meter (5 cols) */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-50 rounded-3xl border border-slate-200 relative">
          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r="82"
                stroke="currentColor"
                strokeWidth="16"
                className="text-slate-200"
                fill="transparent"
              />
              <circle
                cx="100"
                cy="100"
                r="82"
                stroke="currentColor"
                strokeWidth="16"
                className="text-cyan-500 transition-all duration-700"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 82}
                strokeDashoffset={2 * Math.PI * 82 * (1 - progressPercent / 100)}
                strokeLinecap="round"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-0.5 text-center">
              <Droplets className="w-8 h-8 text-cyan-500 fill-cyan-500/20 animate-bounce" />
              <div className="text-3xl font-black text-slate-900 tracking-tight">
                {(currentTotal / 1000).toFixed(2)} <span className="text-xs font-bold text-slate-500">L</span>
              </div>
              <div className="text-xs font-bold text-slate-400">
                / {(waterGoal / 1000).toFixed(1)} L Goal
              </div>
            </div>
          </div>

          <div className="mt-4 text-center space-y-1">
            <div className="text-xs font-black text-cyan-700">
              {progressPercent}% Completed
            </div>
            {remainingMl > 0 ? (
              <p className="text-[11px] text-slate-500 font-medium">
                Drink <strong className="text-cyan-700">{remainingMl} ml</strong> more to reach your daily hydration goal!
              </p>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>Hydration Goal Met! 🎉</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Quick Add Buttons & Visual Cup Grid (7 cols) */}
        <div className="md:col-span-7 space-y-5">
          <div>
            <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Quick Log Fluid Intake
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PRESET_AMOUNTS.map((preset) => (
                <button
                  key={preset.value}
                  onClick={() => onAddWater(preset.value)}
                  className="bg-slate-50 hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 p-3 rounded-2xl flex flex-col items-center justify-center space-y-1 transition-all cursor-pointer group shadow-2xs"
                >
                  <span className="text-xl group-hover:scale-110 transition-transform">{preset.icon}</span>
                  <span className="text-xs font-black text-slate-900 group-hover:text-cyan-800">{preset.label}</span>
                  <span className="text-[10px] font-semibold text-slate-400">{preset.value} ml</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom ml logger toggle */}
          {!showCustomInput ? (
            <button
              onClick={() => setShowCustomInput(true)}
              className="w-full py-2.5 px-4 rounded-2xl bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-bold text-xs border border-cyan-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 text-cyan-600" />
              <span>Log Custom Water Amount</span>
            </button>
          ) : (
            <form onSubmit={handleCustomAdd} className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl flex items-center gap-2 text-xs">
              <input
                type="number"
                step="10"
                placeholder="Enter ml (e.g. 350)"
                value={customMl}
                onChange={(e) => setCustomMl(e.target.value)}
                className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-bold focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="py-2 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold cursor-pointer"
              >
                Log ML
              </button>
              <button
                type="button"
                onClick={() => setShowCustomInput(false)}
                className="py-2 px-3 rounded-xl bg-slate-200 text-slate-700 font-bold cursor-pointer"
              >
                Cancel
              </button>
            </form>
          )}

          {/* Cup Grid Representation */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Daily Glasses Progress ({currentCups} / {totalCups} Glasses)</span>
              <span className="text-[11px] text-slate-400 font-normal">1 glass = 250ml</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-50 p-3 rounded-2xl border border-slate-200">
              {Array.from({ length: totalCups }).map((_, idx) => {
                const isFilled = idx < currentCups;
                return (
                  <div
                    key={idx}
                    className={`w-7 h-9 rounded-lg border flex items-center justify-center text-xs transition-all ${
                      isFilled
                        ? 'bg-cyan-500 border-cyan-600 text-white shadow-xs scale-105'
                        : 'bg-white border-slate-200 text-slate-300'
                    }`}
                    title={`Glass ${idx + 1}: ${(idx + 1) * 250} ml`}
                  >
                    🥛
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Hydration History Logs */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-cyan-600" />
            <span>Today's Hydration Log History</span>
          </h3>
          <span className="text-xs text-slate-400 font-semibold">{waterRecord.logs?.length || 0} entries today</span>
        </div>

        {!waterRecord.logs || waterRecord.logs.length === 0 ? (
          <p className="text-xs text-slate-400 italic font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
            No water entries logged today yet. Tap any preset button above to track your first glass!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {waterRecord.logs.map((log) => (
              <div
                key={log.id}
                className="bg-slate-50 border border-slate-200 p-3 rounded-2xl flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-xs">
                    💧
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">{log.amountMl} ml</div>
                    <div className="text-[10px] text-slate-400 font-semibold">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteWaterLog(log.id)}
                  className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 transition-colors"
                  title="Remove log"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Hydration Health Tip */}
      <div className="p-3.5 bg-cyan-50/80 border border-cyan-200/80 rounded-2xl text-xs text-cyan-950 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="font-extrabold text-cyan-900">Hydration Insight: </strong>
          <span>Drinking 500ml of water 30 minutes before main meals can improve metabolic rate by up to 24% and naturally suppress overeating.</span>
        </div>
      </div>
    </div>
  );
};
