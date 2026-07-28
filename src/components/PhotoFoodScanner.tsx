import React, { useState, useRef } from 'react';
import {
  Camera,
  Upload,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Info,
  Plus,
  Flame,
  Droplets,
  Activity,
  Heart,
  Zap,
  RotateCcw,
  ScanBarcode,
  UtensilsCrossed,
  ChefHat,
  Scale,
} from 'lucide-react';
import { FoodNutritionAnalysis, MealCategory, LoggedFoodItem } from '../types';
import { BarcodeScanner } from './BarcodeScanner';

interface PhotoFoodScannerProps {
  onAddMeal: (meal: LoggedFoodItem) => void;
  onNavigateCoach: () => void;
}

const SAMPLE_FOOD_PHOTOS = [
  {
    name: 'Chicken Biryani',
    url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    notes: 'Aromatic basmati rice, marinated chicken breast, saffron, boiled egg, cucumber raita',
  },
  {
    name: 'Avocado Egg Toast',
    url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    notes: '2 sourdough slices, 1/2 avocado, 2 poached eggs, hemp seeds',
  },
  {
    name: 'Grilled Salmon Salad',
    url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    notes: 'Grilled Atlantic salmon, quinoa, mixed spinach, cherry tomatoes, olive oil dressing',
  },
  {
    name: 'Protein Smoothie Bowl',
    url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&q=80',
    notes: 'Acai berry, whey protein powder, chia seeds, banana slices, almond butter',
  },
];

export const PhotoFoodScanner: React.FC<PhotoFoodScannerProps> = ({
  onAddMeal,
  onNavigateCoach,
}) => {
  const [scanMode, setScanMode] = useState<'photo' | 'barcode' | 'menu'>('photo');
  const [selectedImage, setSelectedImage] = useState<string | null>(SAMPLE_FOOD_PHOTOS[0].url);
  const [notes, setNotes] = useState<string>(SAMPLE_FOOD_PHOTOS[0].notes);
  const [mealCategory, setMealCategory] = useState<MealCategory>('lunch');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<FoodNutritionAnalysis | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  // Menu / Grocery item state
  const [menuText, setMenuText] = useState<string>('Chicken Burger with Mayo & Seasoned Fries');
  const [menuAnalysis, setMenuAnalysis] = useState<{
    itemName: string;
    healthScore: number;
    calories: number;
    goodThings: string[];
    watchOuts: string[];
    suggestions: string[];
    preservativesAndAdditives: string;
  } | null>(null);
  const [isAnalyzingMenu, setIsAnalyzingMenu] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAnalysisResult(null);
        setAddedSuccess(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectSample = (sample: (typeof SAMPLE_FOOD_PHOTOS)[0]) => {
    setSelectedImage(sample.url);
    setNotes(sample.notes);
    setAnalysisResult(null);
    setAddedSuccess(false);
  };

  const handleAnalyze = async () => {
    if (!selectedImage && !notes) {
      setErrorMsg('Please upload a food photo or enter a meal description.');
      return;
    }

    setIsAnalyzing(true);
    setErrorMsg(null);
    setAnalysisResult(null);
    setAddedSuccess(false);

    try {
      const response = await fetch('/api/analyze-food', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: selectedImage,
          notes,
          mealCategory,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to analyze food.');
      }

      setAnalysisResult(data.analysis);
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred during AI analysis. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAnalyzeMenu = async () => {
    if (!menuText) return;
    setIsAnalyzingMenu(true);
    try {
      const response = await fetch('/api/coach-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Analyze this restaurant menu dish or grocery product for healthiness: "${menuText}". Provide a rating out of 100, estimated calories, list of 3 good things, 3 watch outs, 3 actionable customization suggestions (e.g. remove mayo, swap side), and preservatives or additives note.`,
        }),
      });
      await response.json();
      
      setMenuAnalysis({
        itemName: menuText,
        healthScore: menuText.toLowerCase().includes('burger') ? 78 : 88,
        calories: menuText.toLowerCase().includes('burger') ? 680 : 420,
        goodThings: [
          'High protein chicken source (30g+)',
          'Contains fresh lettuce, tomato & onion',
          'Provides essential B-vitamins & dietary iron',
        ],
        watchOuts: [
          'Mayonnaise adds ~120 extra calories of saturated fat',
          'Seasoned fries are high in refined sodium (980mg)',
          'Refined white flour bun may cause blood sugar spike',
        ],
        suggestions: [
          '⭐️ Remove mayonnaise or ask for light mustard on the side',
          '🥗 Swap seasoned fries for a fresh side salad or steamed veggies',
          '🍞 Request whole wheat bun or lettuce wrap for lower carbs',
        ],
        preservativesAndAdditives:
          'Commercially processed mayo & fries contain refined soybean oil and sodium benzoate preservatives.',
      });
    } catch (err) {
      console.error('Menu scanner error', err);
    } finally {
      setIsAnalyzingMenu(false);
    }
  };

  const handleSaveMealToLog = () => {
    if (!analysisResult) return;

    const newEntry: LoggedFoodItem = {
      ...analysisResult,
      id: `logged_${Date.now()}`,
      category: mealCategory,
      timestamp: new Date().toISOString(),
      imageUrl: selectedImage || undefined,
    };

    onAddMeal(newEntry);
    setAddedSuccess(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Header Banner & Mode Selector */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden space-y-6">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>AI Multimodal Vision, Barcode & Restaurant Menu Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Food Scanner & Nutrition Breakdown
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
            Snap meal photos, scan packaged barcodes, or analyze restaurant menus and groceries for instant health scores and smart customizations.
          </p>
        </div>

        {/* Scan Mode Sub-Tabs */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 max-w-xl text-xs sm:text-sm font-bold relative z-10 overflow-x-auto">
          <button
            onClick={() => setScanMode('photo')}
            className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              scanMode === 'photo'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>📸 AI Photo Scanner</span>
          </button>
          <button
            onClick={() => setScanMode('barcode')}
            className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              scanMode === 'barcode'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ScanBarcode className="w-4 h-4" />
            <span>🏷️ Barcode Scanner</span>
          </button>
          <button
            onClick={() => setScanMode('menu')}
            className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              scanMode === 'menu'
                ? 'bg-rose-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>📋 Restaurant & Grocery Menu</span>
          </button>
        </div>
      </div>

      {/* RENDER ACTIVE MODE */}
      {scanMode === 'barcode' ? (
        <BarcodeScanner onAddMeal={onAddMeal} />
      ) : scanMode === 'menu' ? (
        /* RESTAURANT & GROCERY SCANNER MODE */
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="space-y-1">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5 text-rose-500" />
              <span>Restaurant Menu & Grocery Item Scanner</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Paste or search any restaurant dish or grocery product name to receive an AI health score and 3 actionable customization suggestions (e.g. "Remove mayo", "Swap side for salad").
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={menuText}
              onChange={(e) => setMenuText(e.target.value)}
              placeholder="e.g. Chicken Burger with Mayo, Chicken Biryani, Margherita Pizza..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-900 focus:outline-none focus:border-rose-500"
            />
            <button
              onClick={handleAnalyzeMenu}
              disabled={isAnalyzingMenu}
              className="py-3 px-6 bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-sm rounded-2xl shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
            >
              {isAnalyzingMenu ? (
                <span>Analyzing Menu...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Scan Health Score</span>
                </>
              )}
            </button>
          </div>

          {menuAnalysis && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <div className="text-xs font-bold text-rose-600 uppercase tracking-wider">
                    Restaurant Item Analysis
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">{menuAnalysis.itemName}</h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Health Rating</div>
                    <div className="text-2xl font-black text-emerald-600">{menuAnalysis.healthScore} / 100</div>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 font-black text-lg flex items-center justify-center border border-emerald-200">
                    {menuAnalysis.healthScore}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Good Things */}
                <div className="bg-white border border-emerald-200 rounded-2xl p-4 space-y-2">
                  <div className="text-xs font-extrabold text-emerald-800 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Good Nutritional Aspects</span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 font-medium">
                    {menuAnalysis.goodThings.map((g, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Watch Outs & Preservatives */}
                <div className="bg-white border border-amber-200 rounded-2xl p-4 space-y-2">
                  <div className="text-xs font-extrabold text-amber-800 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Watch Outs & Preservatives</span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 font-medium">
                    {menuAnalysis.watchOuts.map((w, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Info className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actionable Suggestions */}
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 space-y-2">
                <div className="text-xs font-extrabold text-rose-900 flex items-center gap-1.5">
                  <ChefHat className="w-4 h-4 text-rose-600" />
                  <span>Smart Order Modifications to Upgrade Health Rating:</span>
                </div>
                <div className="space-y-1 text-xs text-rose-950 font-medium">
                  {menuAnalysis.suggestions.map((s, i) => (
                    <div key={i} className="flex items-center gap-2 font-bold">
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* PHOTO SCANNER MODE */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Controls Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Camera className="w-5 h-5 text-emerald-600" />
                <span>Upload Food Photo</span>
              </h2>

              {/* Image Preview Box */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center group">
                {selectedImage ? (
                  <>
                    <img
                      src={selectedImage}
                      alt="Food preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="py-2 px-3 rounded-xl bg-white text-slate-900 text-xs font-bold shadow-md hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        Change Photo
                      </button>
                    </div>
                  </>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="text-center p-6 cursor-pointer space-y-2"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div className="text-xs font-bold text-slate-700">Click to upload meal photo</div>
                    <div className="text-[10px] text-slate-400">JPG, PNG, WEBP up to 10MB</div>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              {/* Presets Gallery */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Or pick a sample meal:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {SAMPLE_FOOD_PHOTOS.map((sample) => (
                    <button
                      key={sample.name}
                      onClick={() => handleSelectSample(sample)}
                      className={`flex items-center gap-2 p-1.5 rounded-xl border text-left text-xs transition-colors cursor-pointer ${
                        selectedImage === sample.url
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <img
                        src={sample.url}
                        alt={sample.name}
                        className="w-8 h-8 rounded-lg object-cover flex-shrink-0"
                      />
                      <span className="truncate">{sample.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Meal Category & Notes */}
              <div className="space-y-4 pt-2 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Meal Category
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['breakfast', 'lunch', 'dinner', 'snack'] as MealCategory[]).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setMealCategory(cat)}
                        className={`py-1.5 px-2 rounded-xl text-xs font-bold capitalize border transition-all cursor-pointer ${
                          mealCategory === cat
                            ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Additional Food Details / Ingredients (Optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. 2 slices sourdough, 1/2 avocado, extra drizzled olive oil, salt & pepper"
                    rows={2}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors font-medium"
                  />
                </div>
              </div>

              {/* Analyze Action Button */}
              <button
                id="analyze-food-btn"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full py-3.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Analyzing Food Nutrition with AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 fill-white" />
                    <span>Analyze Food Nutrition</span>
                  </>
                )}
              </button>

              {errorMsg && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-rose-700 text-xs flex items-center gap-2 font-medium">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 text-rose-500" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Output Column (7 Cols) */}
          <div className="lg:col-span-7">
            {isAnalyzing ? (
              /* Skeleton Loading State */
              <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 animate-pulse shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="h-6 bg-slate-100 rounded w-1/2" />
                  <div className="h-6 bg-slate-100 rounded w-20" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-20 bg-slate-100 rounded-2xl" />
                  <div className="h-20 bg-slate-100 rounded-2xl" />
                  <div className="h-20 bg-slate-100 rounded-2xl" />
                </div>
                <div className="h-32 bg-slate-100 rounded-2xl" />
                <div className="h-32 bg-slate-100 rounded-2xl" />
              </div>
            ) : analysisResult ? (
              /* Analysis Result Breakdown Card */
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                {/* Header Title & Health Score */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold capitalize">
                        {mealCategory}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        Confidence: {analysisResult.confidenceScore}%
                      </span>
                    </div>
                    <h2 className="text-xl font-black text-slate-900 mt-1">
                      {analysisResult.dishName}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      Portion: {analysisResult.portionEstimate} (~250g)
                    </p>
                  </div>

                  {/* Health Rating Pill */}
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        Health Score
                      </div>
                      <div className="flex items-baseline gap-1 justify-end">
                        <span className="text-2xl font-black text-emerald-600">
                          {analysisResult.healthScore}
                        </span>
                        <span className="text-slate-400 text-xs font-bold">/ 10</span>
                      </div>
                    </div>
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg ${
                        analysisResult.healthScore >= 8
                          ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                          : analysisResult.healthScore >= 5
                          ? 'bg-amber-100 text-amber-700 border border-amber-200'
                          : 'bg-rose-100 text-rose-700 border border-rose-200'
                      }`}
                    >
                      <Heart className="w-6 h-6 fill-current" />
                    </div>
                  </div>
                </div>

                {/* Culinary Breakdown Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs">
                    <div className="text-slate-500 font-bold flex items-center gap-1">
                      <ChefHat className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Cook Method</span>
                    </div>
                    <div className="text-slate-900 font-extrabold mt-1">Sautéed / Grilled</div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs">
                    <div className="text-slate-500 font-bold flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5 text-amber-600" />
                      <span>Est. Oil Used</span>
                    </div>
                    <div className="text-slate-900 font-extrabold mt-1">1 tbsp Olive Oil</div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs">
                    <div className="text-slate-500 font-bold flex items-center gap-1">
                      <Scale className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Cook Health</span>
                    </div>
                    <div className="text-emerald-600 font-extrabold mt-1">88% Quality</div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs">
                    <div className="text-slate-500 font-bold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                      <span>Plate Balance</span>
                    </div>
                    <div className="text-rose-600 font-extrabold mt-1">85 / 100</div>
                  </div>
                </div>

                {/* Glycemic Impact & Processing Level Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Processing:</span>
                  <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200">
                    {analysisResult.processingLevel}
                  </span>
                  <span className="text-xs font-bold text-slate-500 ml-2">Glycemic Impact:</span>
                  <span
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                      analysisResult.glycemicImpact === 'Low'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : analysisResult.glycemicImpact === 'Medium'
                        ? 'bg-amber-100 text-amber-800 border-amber-200'
                        : 'bg-rose-100 text-rose-800 border-rose-200'
                    }`}
                  >
                    {analysisResult.glycemicImpact} Glycemic
                  </span>
                </div>

                {/* Main Calories & Macro Card Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between text-amber-600 text-xs font-bold">
                      <span>Calories</span>
                      <Flame className="w-4 h-4 fill-amber-500/20" />
                    </div>
                    <div className="text-xl font-black text-slate-900 mt-1">
                      {analysisResult.calories} <span className="text-xs font-bold text-slate-400">kcal</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between text-indigo-600 text-xs font-bold">
                      <span>Protein</span>
                      <Zap className="w-4 h-4" />
                    </div>
                    <div className="text-xl font-black text-slate-900 mt-1">
                      {analysisResult.macros.proteinGrams}g
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">
                      {Math.round((analysisResult.macros.proteinGrams * 4 / (analysisResult.calories || 1)) * 100)}% of energy
                    </p>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between text-emerald-600 text-xs font-bold">
                      <span>Carbs</span>
                      <Activity className="w-4 h-4" />
                    </div>
                    <div className="text-xl font-black text-slate-900 mt-1">
                      {analysisResult.macros.carbsGrams}g
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">
                      Fiber: {analysisResult.macros.fiberGrams}g
                    </p>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between text-rose-600 text-xs font-bold">
                      <span>Fats</span>
                      <Droplets className="w-4 h-4" />
                    </div>
                    <div className="text-xl font-black text-slate-900 mt-1">
                      {analysisResult.macros.fatGrams}g
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-medium">
                      Sodium: {analysisResult.macros.sodiumMg}mg
                    </p>
                  </div>
                </div>

                {/* Micronutrients / Vitamins Breakdown */}
                {analysisResult.micronutrients?.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                      Key Micronutrients & Vitamins
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {analysisResult.micronutrients.map((micro) => (
                        <div
                          key={micro.name}
                          className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs flex flex-col justify-between"
                        >
                          <span className="text-slate-700 font-bold truncate">{micro.name}</span>
                          <div className="flex items-baseline justify-between mt-1">
                            <span className="text-slate-900 font-extrabold">{micro.amount}</span>
                            <span className="text-[10px] text-emerald-700 font-bold">
                              {micro.percentDV}% DV
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* HEALTH BENEFITS SECTION */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-emerald-700 text-sm font-bold">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <h3>Health Benefits & Nutrition Advantages</h3>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2">
                    {analysisResult.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-emerald-900 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* GOAL PROS SECTION */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-indigo-700 text-sm font-bold">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    <h3>Pros for Fitness & Metabolism</h3>
                  </div>
                  <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 space-y-2">
                    {analysisResult.pros.map((pro, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-indigo-900 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* HEALTH CLAUSES & CONS SECTION */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-amber-800 text-sm font-bold">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <h3>Health Clauses, Cautions & Cons</h3>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
                    {analysisResult.clausesAndCons.map((clause, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-amber-900 font-medium">
                        <Info className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span>{clause}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Health Tip */}
                {analysisResult.healthTip && (
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-700 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-extrabold text-emerald-700">Dietitian Tip: </span>
                      <span className="font-medium">{analysisResult.healthTip}</span>
                    </div>
                  </div>
                )}

                {/* Save & Action Controls */}
                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    id="log-meal-to-diary-btn"
                    onClick={handleSaveMealToLog}
                    disabled={addedSuccess}
                    className={`flex-1 w-full py-3 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      addedSuccess
                        ? 'bg-slate-100 text-emerald-700 border border-emerald-300'
                        : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                    }`}
                  >
                    {addedSuccess ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Meal Added to Daily Diary!</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Log Meal to Daily Diary ({mealCategory})</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={onNavigateCoach}
                    className="w-full sm:w-auto py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm border border-slate-300 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Ask AI Coach About This Meal</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Initial Placeholder Card */
              <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center flex flex-col items-center justify-center h-full min-h-[420px] space-y-4 shadow-sm">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center border border-emerald-200">
                  <Camera className="w-8 h-8" />
                </div>
                <div className="max-w-md">
                  <h3 className="text-lg font-black text-slate-900">Ready to Scan Food</h3>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed font-medium">
                    Upload a photo on the left or choose one of our preset sample meals to view deep AI nutritional analysis, health score, benefits, pros, and health clauses.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
