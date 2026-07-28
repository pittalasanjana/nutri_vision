import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Info,
  Flame,
  Heart,
  CheckCircle2,
  Zap,
  Globe,
} from 'lucide-react';
import { FoodNutritionAnalysis, LoggedFoodItem, UserProfile } from '../types';
import { GlobalCountryDiets } from './GlobalCountryDiets';

const POPULAR_SEARCH_PRESETS = [
  'Chia Seeds',
  'Wild Salmon',
  'Greek Yogurt',
  'Matcha Green Tea',
  'Avocado',
  'Sourdough Bread',
  'Fried Chicken',
  'Dark Chocolate 85%',
];

interface FoodLibraryProps {
  userProfile?: UserProfile;
  onAddMeal?: (meal: LoggedFoodItem) => void;
  onSaveProfile?: (profile: UserProfile) => void;
}

export const FoodLibrary: React.FC<FoodLibraryProps> = ({
  userProfile,
  onAddMeal,
  onSaveProfile,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'country_diets' | 'ingredient_inspector'>('country_diets');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [foodNutrition, setFoodNutrition] = useState<FoodNutritionAnalysis | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSearch = async (queryToSearch?: string) => {
    const q = (queryToSearch || searchQuery).trim();
    if (!q) return;

    setIsSearching(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/food-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to fetch food nutrition.');
      }

      setFoodNutrition(data.nutrition);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error looking up food nutrition.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Sub Tabs Navigation Header */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-2">
        <button
          onClick={() => setActiveSubTab('country_diets')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === 'country_diets'
              ? 'bg-emerald-500 text-white shadow-sm'
              : 'bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>🌍 Country Diets & Global Meal Schedules</span>
        </button>

        <button
          onClick={() => setActiveSubTab('ingredient_inspector')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === 'ingredient_inspector'
              ? 'bg-emerald-500 text-white shadow-sm'
              : 'bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>🔍 AI Food & Ingredient Inspector</span>
        </button>
      </div>

      {activeSubTab === 'country_diets' ? (
        <GlobalCountryDiets
          userProfile={userProfile}
          onAddMeal={onAddMeal}
          onSaveProfile={onSaveProfile}
        />
      ) : (
        <>
          {/* Banner */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold">
              <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
              <span>AI Food & Nutrition Encyclopedia</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Food Nutrition, Benefits, Pros & Clauses Explorer
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-2xl leading-relaxed">
              Search any food item or ingredient to inspect its comprehensive macro profile, key vitamins, health score, glycemic index, functional benefits, goal pros, and crucial health clauses or watchouts.
            </p>

        {/* Search Bar */}
        <div className="pt-2">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-2 focus-within:border-emerald-500 transition-colors">
            <Search className="w-5 h-5 text-slate-400 ml-2" />
            <input
              id="food-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search any food (e.g. Chia Seeds, Wild Salmon, Oatmeal, Fried Wings)..."
              className="flex-1 bg-transparent text-xs sm:text-sm text-slate-900 font-medium placeholder-slate-400 focus:outline-none"
            />
            <button
              id="food-search-submit-btn"
              onClick={() => handleSearch()}
              disabled={isSearching || !searchQuery.trim()}
              className="py-2.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              {isSearching ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 fill-white" />
                  <span>Inspect Nutrition</span>
                </>
              )}
            </button>
          </div>

          {/* Preset Chips */}
          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mr-1">Popular:</span>
            {POPULAR_SEARCH_PRESETS.map((preset) => (
              <button
                key={preset}
                onClick={() => {
                  setSearchQuery(preset);
                  handleSearch(preset);
                }}
                className="text-[11px] bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-semibold px-2.5 py-1 rounded-xl border border-slate-200 transition-colors cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-700 text-xs flex items-center gap-2 font-medium">
          <AlertTriangle className="w-4 h-4 flex-shrink-0 text-rose-500" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* RESULT DISPLAY */}
      {isSearching ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 animate-pulse shadow-sm">
          <div className="h-6 bg-slate-100 rounded w-1/3" />
          <div className="grid grid-cols-4 gap-3">
            <div className="h-20 bg-slate-100 rounded-2xl" />
            <div className="h-20 bg-slate-100 rounded-2xl" />
            <div className="h-20 bg-slate-100 rounded-2xl" />
            <div className="h-20 bg-slate-100 rounded-2xl" />
          </div>
          <div className="h-32 bg-slate-100 rounded-2xl" />
        </div>
      ) : foodNutrition ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          {/* Title Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <h2 className="text-2xl font-black text-slate-900">{foodNutrition.dishName}</h2>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Serving Size: {foodNutrition.portionEstimate}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  Health Score
                </div>
                <div className="text-2xl font-black text-emerald-600">
                  {foodNutrition.healthScore} <span className="text-xs text-slate-400 font-bold">/ 10</span>
                </div>
              </div>
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg ${
                  foodNutrition.healthScore >= 8
                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                    : foodNutrition.healthScore >= 5
                    ? 'bg-amber-100 text-amber-700 border border-amber-200'
                    : 'bg-rose-100 text-rose-700 border border-rose-200'
                }`}
              >
                <Heart className="w-6 h-6 fill-current" />
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-slate-500">Processing:</span>
            <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-800 font-bold border border-slate-200">
              {foodNutrition.processingLevel}
            </span>
            <span className="font-bold text-slate-500 ml-2">Glycemic Impact:</span>
            <span className="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800 font-bold border border-emerald-200">
              {foodNutrition.glycemicImpact} Glycemic
            </span>
          </div>

          {/* Macro Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div className="text-amber-600 text-xs font-bold flex items-center justify-between">
                <span>Calories</span>
                <Flame className="w-4 h-4 fill-amber-500/20" />
              </div>
              <div className="text-xl font-black text-slate-900 mt-1">
                {foodNutrition.calories} <span className="text-xs font-bold text-slate-400">kcal</span>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div className="text-indigo-600 text-xs font-bold flex items-center justify-between">
                <span>Protein</span>
                <Zap className="w-4 h-4" />
              </div>
              <div className="text-xl font-black text-slate-900 mt-1">
                {foodNutrition.macros.proteinGrams}g
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div className="text-emerald-600 text-xs font-bold">Carbohydrates</div>
              <div className="text-xl font-black text-slate-900 mt-1">
                {foodNutrition.macros.carbsGrams}g
              </div>
              <p className="text-[10px] text-slate-500 font-medium mt-0.5">Fiber: {foodNutrition.macros.fiberGrams}g</p>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div className="text-rose-600 text-xs font-bold">Fats</div>
              <div className="text-xl font-black text-slate-900 mt-1">
                {foodNutrition.macros.fatGrams}g
              </div>
              <p className="text-[10px] text-slate-500 font-medium mt-0.5">Sodium: {foodNutrition.macros.sodiumMg}mg</p>
            </div>
          </div>

          {/* Micronutrients */}
          {foodNutrition.micronutrients?.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                Vitamins & Micronutrients
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {foodNutrition.micronutrients.map((micro) => (
                  <div
                    key={micro.name}
                    className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs flex justify-between items-center"
                  >
                    <span className="text-slate-700 font-bold">{micro.name}</span>
                    <span className="text-emerald-700 font-black">{micro.percentDV}% DV</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HEALTH BENEFITS */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 text-sm font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <h3>Key Health Benefits</h3>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2 text-xs">
              {foodNutrition.benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-2 text-emerald-900 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* GOAL PROS */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-700 text-sm font-bold">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <h3>Pros for Performance & Goal</h3>
            </div>
            <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 space-y-2 text-xs">
              {foodNutrition.pros.map((p, i) => (
                <div key={i} className="flex items-start gap-2 text-indigo-900 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>

          {/* HEALTH CLAUSES & CONS */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-800 text-sm font-bold">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <h3>Important Clauses, Cautions & Cons</h3>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2 text-xs">
              {foodNutrition.clausesAndCons.map((c, i) => (
                <div key={i} className="flex items-start gap-2 text-amber-900 font-medium">
                  <Info className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Health Tip */}
          {foodNutrition.healthTip && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-700 flex items-start gap-3">
              <Info className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold text-emerald-700">Dietitian Recommendation: </span>
                <span className="font-medium">{foodNutrition.healthTip}</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center flex flex-col items-center justify-center space-y-3 shadow-sm">
          <BookOpen className="w-12 h-12 text-slate-400" />
          <h3 className="text-base font-black text-slate-900">Search any Food or Ingredient</h3>
          <p className="text-xs text-slate-500 font-medium max-w-sm">
            Type in any food above to analyze its macros, micronutrients, health score, pros, and clauses.
          </p>
        </div>
      )}
        </>
      )}
    </div>
  );
};
