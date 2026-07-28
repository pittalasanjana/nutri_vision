import React, { useState, useRef } from 'react';
import {
  ScanBarcode,
  Camera,
  Search,
  CheckCircle2,
  AlertCircle,
  Plus,
  Flame,
  Droplets,
  ShieldCheck,
  Sparkles,
  Info,
  RotateCcw,
  Package,
} from 'lucide-react';
import { LoggedFoodItem, MealCategory, FoodNutritionAnalysis } from '../types';

interface BarcodeScannerProps {
  onAddMeal: (meal: LoggedFoodItem) => void;
}

interface BarcodeItem {
  barcode: string;
  name: string;
  brand: string;
  servingSize: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  sodium: number;
  imageUrl: string;
  ingredients: string[];
  healthScore: number;
  pros: string[];
  watchOuts: string[];
}

const BARCODE_DATABASE: Record<string, BarcodeItem> = {
  '070470003016': {
    barcode: '070470003016',
    name: 'Chobani Plain Non-Fat Greek Yogurt',
    brand: 'Chobani',
    servingSize: '1 Container (170g)',
    calories: 90,
    protein: 16,
    carbs: 6,
    fat: 0,
    fiber: 0,
    sugar: 4,
    sodium: 55,
    imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
    ingredients: ['Cultured Pasteurized Nonfat Milk', 'Live Active Cultures (S. Thermophilus, L. Bulgaricus)'],
    healthScore: 95,
    pros: ['High lean protein (16g)', 'Zero added sugar', 'Rich in active probiotics for gut health'],
    watchOuts: ['Slightly tart taste without natural sweeteners'],
  },
  '016000275270': {
    barcode: '016000275270',
    name: 'Nature Valley Oats & Dark Chocolate Granola Bar',
    brand: 'Nature Valley',
    servingSize: '2 Bars (42g)',
    calories: 190,
    protein: 3,
    carbs: 29,
    fat: 7,
    fiber: 2,
    sugar: 11,
    sodium: 140,
    imageUrl: 'https://images.unsplash.com/photo-1622484210800-1122a9eb76a0?auto=format&fit=crop&w=600&q=80',
    ingredients: ['Whole Grain Oats', 'Sugar', 'Canola Oil', 'Dark Chocolate Chunks', 'Honey', 'Rice Flour'],
    healthScore: 72,
    pros: ['Provides 100% whole grain oats', 'Quick convenient energy snack'],
    watchOuts: ['Contains 11g sugar per serving', 'Moderate glycemic index'],
  },
  '041500000251': {
    barcode: '041500000251',
    name: 'Quaker Old Fashioned Whole Grain Rolled Oats',
    brand: 'Quaker',
    servingSize: '1/2 Cup Dry (40g)',
    calories: 150,
    protein: 5,
    carbs: 27,
    fat: 3,
    fiber: 4,
    sugar: 1,
    sodium: 0,
    imageUrl: 'https://images.unsplash.com/photo-1517093157656-b9ecedd173a2?auto=format&fit=crop&w=600&q=80',
    ingredients: ['100% Whole Grain Rolled Oats'],
    healthScore: 98,
    pros: ['Excellent soluble beta-glucan fiber', 'Zero sodium and no preservatives', 'Helps lower cholesterol'],
    watchOuts: ['Requires cooking or soaking overnight'],
  },
  '085239012345': {
    barcode: '085239012345',
    name: 'Fairlife Core Power High Protein Milk Shake',
    brand: 'Fairlife',
    servingSize: '1 Bottle (340ml)',
    calories: 170,
    protein: 26,
    carbs: 6,
    fat: 4.5,
    fiber: 1,
    sugar: 5,
    sodium: 260,
    imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
    ingredients: ['Filtered Ultra-Filtered Skim Milk', 'Alkalized Cocoa', 'Stevia Leaf Extract', 'Lactase Enzyme'],
    healthScore: 92,
    pros: ['26g complete dairy protein', 'Lactose-free & low sugar', 'Ideal post-workout muscle recovery'],
    watchOuts: ['Contains milk allergens'],
  },
  '021000615284': {
    barcode: '021000615284',
    name: 'Kraft Natural Sharp Cheddar Cheese',
    brand: 'Kraft',
    servingSize: '1 Slice (28g)',
    calories: 110,
    protein: 7,
    carbs: 0,
    fat: 9,
    fiber: 0,
    sugar: 0,
    sodium: 180,
    imageUrl: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=600&q=80',
    ingredients: ['Pasteurized Milk', 'Cheese Culture', 'Salt', 'Enzymes', 'Annatto (Color)'],
    healthScore: 80,
    pros: ['Zero carbs & zero sugar', 'Good source of calcium & protein'],
    watchOuts: ['Contains 5g saturated fat'],
  },
  '073852000100': {
    barcode: '073852000100',
    name: 'Wild Planet Albacore Wild Tuna in Sea Salt',
    brand: 'Wild Planet',
    servingSize: '1 Can (85g)',
    calories: 120,
    protein: 22,
    carbs: 0,
    fat: 3,
    fiber: 0,
    sugar: 0,
    sodium: 210,
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    ingredients: ['Wild Albacore Tuna', 'Sea Salt'],
    healthScore: 96,
    pros: ['22g high-density protein', 'Rich in natural Omega-3 fatty acids (EPA & DHA)', '100% pole & line caught'],
    watchOuts: ['Mild sodium content'],
  },
};

export const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onAddMeal }) => {
  const [inputCode, setInputCode] = useState<string>('070470003016');
  const [scannedProduct, setScannedProduct] = useState<BarcodeItem | null>(BARCODE_DATABASE['070470003016']);
  const [isScanningCamera, setIsScanningCamera] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<MealCategory>('snack');
  const [notFoundMsg, setNotFoundMsg] = useState<string | null>(null);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  const handleLookup = (code: string) => {
    setNotFoundMsg(null);
    setAddedSuccess(false);
    const cleanCode = code.trim();
    if (BARCODE_DATABASE[cleanCode]) {
      setScannedProduct(BARCODE_DATABASE[cleanCode]);
      setInputCode(cleanCode);
    } else {
      setScannedProduct(null);
      setNotFoundMsg(`Barcode "${cleanCode}" not found in local EAN/UPC database. Try one of the test barcodes below!`);
    }
  };

  const handleStartCamera = async () => {
    setIsScanningCamera(true);
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }
    } catch (e) {
      console.log('Camera access unavailable or denied in iframe preview.');
    }
  };

  const handleStopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
    }
    setIsScanningCamera(false);
  };

  const handleSimulateScan = (code: string) => {
    handleStopCamera();
    handleLookup(code);
  };

  const handleLogMeal = () => {
    if (!scannedProduct) return;

    const loggedItem: LoggedFoodItem = {
      id: `barcode_${Date.now()}`,
      dishName: `${scannedProduct.name} (${scannedProduct.brand})`,
      portionEstimate: scannedProduct.servingSize,
      confidenceScore: 99,
      calories: scannedProduct.calories,
      macros: {
        proteinGrams: scannedProduct.protein,
        carbsGrams: scannedProduct.carbs,
        fatGrams: scannedProduct.fat,
        fiberGrams: scannedProduct.fiber,
        sugarGrams: scannedProduct.sugar,
        sodiumMg: scannedProduct.sodium,
        waterMl: 0,
      },
      micronutrients: [
        { name: 'Calcium', amount: '120mg', percentDV: 10 },
        { name: 'Iron', amount: '1.2mg', percentDV: 6 },
      ],
      healthScore: Math.round(scannedProduct.healthScore / 10),
      glycemicImpact: scannedProduct.carbs > 20 ? 'Medium' : 'Low',
      processingLevel: scannedProduct.ingredients.length > 5 ? 'Processed' : 'Minimally Processed',
      benefits: scannedProduct.pros,
      pros: scannedProduct.pros,
      clausesAndCons: scannedProduct.watchOuts,
      healthTip: `Scanned via package barcode (${scannedProduct.barcode}). Keep tracking for optimal macro balance!`,
      category: selectedCategory,
      timestamp: new Date().toISOString(),
      imageUrl: scannedProduct.imageUrl,
    };

    onAddMeal(loggedItem);
    setAddedSuccess(true);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute -left-12 -top-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-900 text-xs font-bold">
            <ScanBarcode className="w-3.5 h-3.5 text-indigo-600" />
            <span>Instant EAN/UPC Barcode Engine</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Package Barcode Nutrition Lookup
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Scan any packaged food barcode or enter UPC code to retrieve verified nutritional facts, ingredient lists, and instant macro logging.
          </p>
        </div>
      </div>

      {/* Barcode Search & Camera Scanner Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Input & Camera Feed (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-3">
            <label className="block text-xs font-extrabold text-slate-800">
              Enter Barcode Number (UPC / EAN)
            </label>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLookup(inputCode);
              }}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <ScanBarcode className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="e.g. 070470003016"
                  className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <button
                type="submit"
                className="py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer flex items-center gap-1"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
              </button>
            </form>

            <div className="pt-2">
              {!isScanningCamera ? (
                <button
                  onClick={handleStartCamera}
                  className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Camera className="w-4 h-4 text-indigo-400" />
                  <span>Open Live Camera Barcode Scanner</span>
                </button>
              ) : (
                <div className="space-y-2">
                  <div className="relative h-48 bg-slate-950 rounded-xl overflow-hidden border-2 border-indigo-500 flex items-center justify-center">
                    <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                    {/* Scanning Laser Animation */}
                    <div className="absolute inset-0 border-2 border-indigo-400/40 rounded-xl flex items-center justify-center pointer-events-none">
                      <div className="w-3/4 h-32 border-2 border-dashed border-indigo-400/80 rounded-lg relative">
                        <div className="absolute left-0 right-0 h-0.5 bg-rose-500 shadow-lg shadow-rose-500/80 animate-pulse top-1/2" />
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleStopCamera}
                    className="w-full py-2 bg-rose-50 text-rose-700 font-bold text-xs rounded-xl border border-rose-200 cursor-pointer"
                  >
                    Close Camera View
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Preset Test Barcodes */}
          <div>
            <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Quick Test Barcodes (Click to Scan):
            </p>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(BARCODE_DATABASE).map((item) => (
                <button
                  key={item.barcode}
                  onClick={() => handleSimulateScan(item.barcode)}
                  className={`p-2 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                    scannedProduct?.barcode === item.barcode
                      ? 'bg-indigo-50 border-indigo-400 font-bold text-indigo-950 shadow-2xs'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="font-extrabold truncate">{item.name}</div>
                  <div className="text-[10px] text-slate-400 font-mono">UPC: {item.barcode}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Product Result View (7 Cols) */}
        <div className="lg:col-span-7">
          {notFoundMsg && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 text-xs font-medium space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-amber-800">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span>Product Not Found</span>
              </div>
              <p>{notFoundMsg}</p>
            </div>
          )}

          {scannedProduct && (
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-5">
              {/* Top Banner */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img
                  src={scannedProduct.imageUrl}
                  alt={scannedProduct.name}
                  className="w-20 h-20 rounded-2xl object-cover border border-slate-200 shadow-xs flex-shrink-0"
                />
                <div className="space-y-1 flex-1">
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-900 text-[10px] font-extrabold uppercase tracking-wider">
                    <Package className="w-3 h-3 text-indigo-600" />
                    <span>Verified Brand: {scannedProduct.brand}</span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900">{scannedProduct.name}</h3>
                  <div className="text-xs text-slate-500 font-medium">
                    Serving Size: <strong className="text-slate-800">{scannedProduct.servingSize}</strong> | Barcode: <span className="font-mono">{scannedProduct.barcode}</span>
                  </div>
                </div>
              </div>

              {/* Macro Specs Grid */}
              <div className="grid grid-cols-4 gap-2.5 bg-white p-3.5 rounded-2xl border border-slate-200 text-center">
                <div>
                  <div className="text-[10px] text-slate-400 font-extrabold uppercase">Calories</div>
                  <div className="text-lg font-black text-slate-900">{scannedProduct.calories}</div>
                  <div className="text-[10px] text-slate-400">kcal</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-extrabold uppercase">Protein</div>
                  <div className="text-lg font-black text-rose-600">{scannedProduct.protein}g</div>
                  <div className="text-[10px] text-slate-400">lean</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-extrabold uppercase">Carbs</div>
                  <div className="text-lg font-black text-amber-600">{scannedProduct.carbs}g</div>
                  <div className="text-[10px] text-slate-400">energy</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-extrabold uppercase">Fat</div>
                  <div className="text-lg font-black text-indigo-600">{scannedProduct.fat}g</div>
                  <div className="text-[10px] text-slate-400">lipids</div>
                </div>
              </div>

              {/* Ingredients & Health Pros */}
              <div className="space-y-2 text-xs">
                <div className="font-bold text-slate-800">Ingredients Breakdown:</div>
                <div className="bg-white p-3 rounded-xl border border-slate-200 text-slate-600 leading-relaxed font-medium">
                  {scannedProduct.ingredients.join(', ')}
                </div>
              </div>

              {/* Meal Category Select & Log Button */}
              <div className="pt-2 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-bold text-slate-700">Select Category to Log:</label>
                  <div className="flex gap-1.5">
                    {(['breakfast', 'lunch', 'dinner', 'snack'] as MealCategory[]).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`py-1 px-2.5 rounded-lg text-xs font-bold capitalize transition-colors cursor-pointer ${
                          selectedCategory === cat
                            ? 'bg-indigo-600 text-white'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {addedSuccess ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs rounded-2xl flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Meal logged to {selectedCategory} successfully!</span>
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={handleLogMeal}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-2xl shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Log Scanned Item to Today's {selectedCategory.toUpperCase()}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
