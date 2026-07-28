import React, { useState } from 'react';
import { User, X, Check, Calculator, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
}) => {
  const [formData, setFormData] = useState<UserProfile>(profile);

  if (!isOpen) return null;

  // Auto-calculate recommended BMR / TDEE calories
  const handleAutoCalculate = () => {
    let bmr = 10 * formData.weightKg + 6.25 * formData.heightCm - 5 * formData.age;
    bmr = formData.gender === 'female' ? bmr - 161 : bmr + 5;

    let multiplier = 1.375; // moderately active
    if (formData.activityLevel === 'sedentary') multiplier = 1.2;
    if (formData.activityLevel === 'lightly_active') multiplier = 1.375;
    if (formData.activityLevel === 'moderately_active') multiplier = 1.55;
    if (formData.activityLevel === 'very_active') multiplier = 1.725;

    let tdee = Math.round(bmr * multiplier);

    if (formData.goal === 'weight_loss') tdee -= 400;
    if (formData.goal === 'muscle_gain') tdee += 300;

    const protein = Math.round(formData.weightKg * 2.0); // 2g per kg
    const fat = Math.round((tdee * 0.25) / 9);
    const carbs = Math.round((tdee - protein * 4 - fat * 9) / 4);

    setFormData({
      ...formData,
      dailyCalorieGoal: tdee,
      proteinGoalGrams: protein,
      carbsGoalGrams: Math.max(50, carbs),
      fatGoalGrams: fat,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 my-8">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">User Health & Goal Profile</h2>
              <p className="text-xs text-slate-500 font-medium">Configure your target calories, macros, and diet preference</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-bold mb-1">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-slate-700 font-bold mb-1">Age</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 25 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-bold mb-1">Weight (kg)</label>
              <input
                type="number"
                value={formData.weightKg}
                onChange={(e) => setFormData({ ...formData, weightKg: parseFloat(e.target.value) || 70 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-bold mb-1">Height (cm)</label>
              <input
                type="number"
                value={formData.heightCm}
                onChange={(e) => setFormData({ ...formData, heightCm: parseInt(e.target.value) || 175 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 font-bold mb-1">Primary Fitness Goal</label>
              <select
                value={formData.goal}
                onChange={(e) => setFormData({ ...formData, goal: e.target.value as any })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900 font-medium capitalize focus:outline-none focus:border-emerald-500"
              >
                <option value="weight_loss">Weight Loss & Fat Reduction</option>
                <option value="muscle_gain">Muscle Gain & Hypertrophy</option>
                <option value="maintenance">Maintenance & Lean Tone</option>
                <option value="endurance">Endurance & Stamina</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Diet Type</label>
              <select
                value={formData.dietType}
                onChange={(e) => setFormData({ ...formData, dietType: e.target.value as any })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900 font-medium capitalize focus:outline-none focus:border-emerald-500"
              >
                <option value="balanced">Balanced Whole Food</option>
                <option value="high_protein">High Protein</option>
                <option value="keto">Keto Low Carb</option>
                <option value="vegan">Vegan / Plant-Based</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="mediterranean">Mediterranean</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1">🌍 Country Food & Cuisine Preference</label>
            <select
              value={formData.countryDietPreference || 'Mediterranean'}
              onChange={(e) => setFormData({ ...formData, countryDietPreference: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
            >
              <option value="Mediterranean">🇲🇩 Mediterranean (Greece & Cyprus)</option>
              <option value="Indian">🇮🇳 India (North & South Regional Healthy)</option>
              <option value="Japanese">🇯🇵 Japan (Okinawan Longevity & Washoku)</option>
              <option value="Mexican">🇲🇽 Mexico & Central America (Clean Latin)</option>
              <option value="Middle Eastern">🇱🇧 Middle East & Levant (Lebanon & Jordan)</option>
              <option value="Korean">🇰🇷 Korea (Hanguk Fermented & Clean)</option>
              <option value="Nordic">🇸🇪 Nordic / Scandinavian (Sweden & Norway)</option>
              <option value="Thai">🇹🇭 Thailand & Southeast Asia</option>
              <option value="American">🇺🇸 American / Western Whole-Food Clean</option>
              <option value="Italian">🇮🇹 Italy (Authentic Mediterranean)</option>
              <option value="Global Variety">🌍 Global Multi-Country Variety</option>
            </select>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleAutoCalculate}
              className="w-full py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold border border-emerald-200 flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Calculator className="w-4 h-4 text-emerald-600" />
              <span>Auto-Calculate Target Calories & Macros (BMR/TDEE)</span>
            </button>
          </div>

          {/* Targets Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            <div>
              <label className="block text-slate-500 text-[10px] uppercase font-bold mb-1">Calories (kcal)</label>
              <input
                type="number"
                value={formData.dailyCalorieGoal}
                onChange={(e) => setFormData({ ...formData, dailyCalorieGoal: parseInt(e.target.value) || 2000 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-900 font-black text-sm"
              />
            </div>
            <div>
              <label className="block text-slate-500 text-[10px] uppercase font-bold mb-1">Protein (g)</label>
              <input
                type="number"
                value={formData.proteinGoalGrams}
                onChange={(e) => setFormData({ ...formData, proteinGoalGrams: parseInt(e.target.value) || 120 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-900 font-black text-sm"
              />
            </div>
            <div>
              <label className="block text-slate-500 text-[10px] uppercase font-bold mb-1">Carbs (g)</label>
              <input
                type="number"
                value={formData.carbsGoalGrams}
                onChange={(e) => setFormData({ ...formData, carbsGoalGrams: parseInt(e.target.value) || 200 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-900 font-black text-sm"
              />
            </div>
            <div>
              <label className="block text-slate-500 text-[10px] uppercase font-bold mb-1">Fat (g)</label>
              <input
                type="number"
                value={formData.fatGoalGrams}
                onChange={(e) => setFormData({ ...formData, fatGoalGrams: parseInt(e.target.value) || 60 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-900 font-black text-sm"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold cursor-pointer shadow-sm"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
