import React, { useState } from 'react';
import {
  Globe,
  Utensils,
  Plus,
  CheckCircle2,
  Sparkles,
  Heart,
  Flame,
  ShieldCheck,
  Search,
  BookOpen,
  Coffee,
  Sun,
  Moon,
  Apple,
} from 'lucide-react';
import { LoggedFoodItem, MealCategory, UserProfile } from '../types';

interface GlobalCountryDietsProps {
  userProfile?: UserProfile;
  onAddMeal?: (meal: LoggedFoodItem) => void;
  onSaveProfile?: (profile: UserProfile) => void;
}

export interface CountryDietData {
  id: string;
  countryName: string;
  flag: string;
  region: string;
  philosophy: string;
  superfoods: string[];
  breakfast: {
    title: string;
    description: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    benefits: string[];
  };
  lunch: {
    title: string;
    description: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    benefits: string[];
  };
  dinner: {
    title: string;
    description: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    benefits: string[];
  };
  snack: {
    title: string;
    description: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    benefits: string[];
  };
}

export const COUNTRY_DIETS_DIRECTORY: CountryDietData[] = [
  {
    id: 'mediterranean',
    countryName: 'Mediterranean (Greece & Cyprus)',
    flag: '🇲🇩',
    region: 'Southern Europe',
    philosophy: 'Centered around extra virgin olive oil, wild leafy greens, fresh sea fish, legumes, and goat milk cheese for heart longevity.',
    superfoods: ['Extra Virgin Olive Oil', 'Greek Yogurt', 'Wild Oregano', 'Capres & Olives', 'Lentils'],
    breakfast: {
      title: 'Authentic Greek Yogurt with Thyme Honey & Walnuts',
      description: 'Strained 0% Greek yogurt topped with raw organic thyme honey, crushed raw walnuts, and fresh figs.',
      calories: 320,
      protein: 22,
      carbs: 28,
      fat: 12,
      benefits: ['Probiotic rich for gut microbiome', 'Sustained lean protein', 'Omega-3 fatty acids from walnuts'],
    },
    lunch: {
      title: 'Wild Oregano Grilled Sea Bass & Greek Salad',
      description: 'Fresh grilled sea bass drizzled with lemon olive oil, paired with cucumbers, tomatoes, kalamata olives, and feta.',
      calories: 520,
      protein: 42,
      carbs: 18,
      fat: 28,
      benefits: ['High EPA/DHA Omega-3 for cardiovascular health', 'Rich in polyphenol antioxidants'],
    },
    dinner: {
      title: 'Traditional Aegean Lentil & Tomato Stew (Fakes)',
      description: 'Slow-simmered brown lentils cooked with bay leaves, garlic, ripe tomatoes, and red wine vinegar.',
      calories: 410,
      protein: 24,
      carbs: 58,
      fat: 9,
      benefits: ['High soluble fiber for cholesterol reduction', 'Iron and folate dense'],
    },
    snack: {
      title: 'Kalamata Olives & Handful of Roasted Almonds',
      description: 'Cured whole kalamata olives served with unsalted almonds and wild mountain sage tea.',
      calories: 190,
      protein: 6,
      carbs: 8,
      fat: 16,
      benefits: ['Oleic acid healthy monounsaturated fats', 'Satiating afternoon snack'],
    },
  },
  {
    id: 'indian',
    countryName: 'India (Ayurvedic & Regional Healthy)',
    flag: '🇮🇳',
    region: 'South Asia',
    philosophy: 'Ayurvedic balance utilizing anti-inflammatory spices (turmeric, cumin, ginger), plant protein pulses, and whole grains.',
    superfoods: ['Turmeric (Curcumin)', 'Moong Dal', 'Ragi (Finger Millet)', 'Sprouted Seeds', 'Amla (Gooseberry)'],
    breakfast: {
      title: 'Vegetable Oats Upma & Boiled Egg / Sprouts',
      description: 'Rolled oats tempered with mustard seeds, curry leaves, green peas, carrots, turmeric, and fresh ginger.',
      calories: 340,
      protein: 16,
      carbs: 48,
      fat: 8,
      benefits: ['High beta-glucan fiber', 'Anti-inflammatory curcumin absorption', 'Stable blood glucose'],
    },
    lunch: {
      title: 'Palak Moong Dal & Ragi Roti with Cucumber Raita',
      description: 'Yellow split lentils stewed with spinach, garlic, and cumin, served with finger millet flatbread and probiotic curd.',
      calories: 490,
      protein: 26,
      carbs: 68,
      fat: 11,
      benefits: ['Complete amino acid profile from grain + legume', 'Calcium & iron boost from ragi and spinach'],
    },
    dinner: {
      title: 'Grilled Tandoori Paneer / Fish Tikka & Mint Salad',
      description: 'Yogurt and spice marinated cottage cheese or fresh fish grilled with onions, bell peppers, and fresh coriander mint dip.',
      calories: 380,
      protein: 28,
      carbs: 14,
      fat: 22,
      benefits: ['High casein protein for overnight recovery', 'Digestive boost from fresh mint and cumin'],
    },
    snack: {
      title: 'Roasted Masala Chana & Golden Turmeric Milk',
      description: 'Dry roasted chickpeas seasoned with black salt & pepper, paired with warm almond milk infused with turmeric & cardamom.',
      calories: 210,
      protein: 11,
      carbs: 26,
      fat: 6,
      benefits: ['Joint protection from curcumin', 'High satiety plant protein'],
    },
  },
  {
    id: 'japanese',
    countryName: 'Japan (Okinawan Longevity & Washoku)',
    flag: '🇯🇵',
    region: 'East Asia',
    philosophy: 'Principles of Hara Hachi Bu (eat until 80% full), fermented miso, ocean seaweeds, steamed fish, and green matcha.',
    superfoods: ['Miso Paste', 'Wakame Seaweed', 'Okinawan Purple Sweet Potato', 'Matcha Green Tea', 'Edamame'],
    breakfast: {
      title: 'Traditional Washoku Breakfast: Miso Soup, Salmon & Rice',
      description: 'Warm dashi miso soup with tofu and wakame, steamed rice, broiled salted salmon, and pickled radish.',
      calories: 410,
      protein: 28,
      carbs: 46,
      fat: 12,
      benefits: ['Fermented probiotics for gut lining', 'Natural iodine from seaweed for thyroid balance'],
    },
    lunch: {
      title: 'Okinawan Purple Sweet Potato & Soba Noodle Bowl',
      description: 'Buckwheat soba noodles in warm kombu broth topped with steamed purple sweet potato, edamame, and scallions.',
      calories: 460,
      protein: 20,
      carbs: 72,
      fat: 6,
      benefits: ['Anthocyanin antioxidant powerhouse', 'Gluten-conscious buckwheat protein'],
    },
    dinner: {
      title: 'Steamed Cod with Ginger Shiitake Mushrooms & Bok Choy',
      description: 'Delicate Pacific cod fillet steamed over ginger, umami shiitake mushrooms, and crisp baby bok choy.',
      calories: 330,
      protein: 36,
      carbs: 12,
      fat: 5,
      benefits: ['Ultra-lean easy digestion before sleep', 'Immune modulation from shiitake beta-glucans'],
    },
    snack: {
      title: 'Ceremonial Matcha Tea & Warm Salted Edamame',
      description: 'Whisked Japanese green tea antioxidant bowl served with steamed young soybeans in the pod.',
      calories: 150,
      protein: 12,
      carbs: 10,
      fat: 5,
      benefits: ['L-theanine calm mental focus', 'Catechin EGCG fat oxidation booster'],
    },
  },
  {
    id: 'mexican',
    countryName: 'Mexico & Central America (Clean Latin)',
    flag: '🇲🇽',
    region: 'Latin America',
    philosophy: 'Ancient Aztec & Mayan staples combining nixtamalized corn tortillas, fiber-rich black beans, fresh avocado, and chilis.',
    superfoods: ['Hass Avocado', 'Black Beans', 'Fresh Pico de Gallo', 'Chipotle Chili', 'Chia Seeds'],
    breakfast: {
      title: 'Huevos Rancheros on Warm Corn Tortilla with Avocado',
      description: 'Two poached eggs over warm nixtamalized corn tortillas, topped with fresh tomato salsa, black beans, and sliced avocado.',
      calories: 390,
      protein: 20,
      carbs: 36,
      fat: 18,
      benefits: ['Potassium & monounsaturated fats from avocado', 'High bioavailability choline from egg yolks'],
    },
    lunch: {
      title: 'Grilled Chipotle Chicken & Black Bean Power Bowl',
      description: 'Marinated chicken breast, warm black beans, brown rice, fresh cilantro lime cabbage slaw, and pico de gallo.',
      calories: 540,
      protein: 44,
      carbs: 52,
      fat: 14,
      benefits: ['Capsaicin metabolic stimulation from chipotle', 'High dietary fiber for gut health'],
    },
    dinner: {
      title: 'Charbroiled Mahi-Mahi Fish Tacos with Jicama Slaw',
      description: 'Grilled white fish in soft corn tortillas topped with crunchy jicama, shredded cabbage, fresh lime juice, and salsa verde.',
      calories: 380,
      protein: 32,
      carbs: 38,
      fat: 9,
      benefits: ['Lean white fish protein', 'Inulin prebiotic fiber from raw jicama'],
    },
    snack: {
      title: 'Fresh Papaya Spears with Lime Juice & Tajin',
      description: 'Chilled ripe papaya slices sprinkled with fresh lime juice and chili powder, served with iced hibiscus Jamaica tea.',
      calories: 120,
      protein: 2,
      carbs: 28,
      fat: 0,
      benefits: ['Papain enzyme digestive aid', 'Rich in Vitamin C'],
    },
  },
  {
    id: 'middle_eastern',
    countryName: 'Middle East & Levant (Lebanon & Jordan)',
    flag: '🇱🇧',
    region: 'Middle East',
    philosophy: 'Abundant fresh herbs (parsley, mint), za’atar, tahini, lean grilled meats, chickpeas, and pomegranate seeds.',
    superfoods: ['Za’atar Herb Blend', 'Tahini Sesame Butter', 'Chickpeas / Hummus', 'Pomegranate', 'Cucumber Labneh'],
    breakfast: {
      title: 'Traditional Shakshuka & Whole Wheat Pita with Labneh',
      description: 'Eggs poached in a spiced tomato, bell pepper, and cumin sauce, served with labneh yogurt dip and za’atar pita.',
      calories: 410,
      protein: 22,
      carbs: 38,
      fat: 18,
      benefits: ['Lycopene antioxidant absorption from cooked tomatoes', 'High protein satiety'],
    },
    lunch: {
      title: 'Lebanese Chicken Shawarma Salad & Hummus Bowl',
      description: 'Spiced chicken breast over fresh parsley tabbouleh, cucumber, pomegranate seeds, and 2 tbsp creamy chickpea hummus.',
      calories: 510,
      protein: 42,
      carbs: 32,
      fat: 22,
      benefits: ['Sesame lignans from tahini', 'Nitrate-rich greens for blood circulation'],
    },
    dinner: {
      title: 'Baked Herb Falafel with Cucumber Mint Yogurt',
      description: 'Oven-baked chickpea falafel patties packed with fresh coriander & parsley, served over warm quinoa and roasted eggplant.',
      calories: 420,
      protein: 18,
      carbs: 56,
      fat: 14,
      benefits: ['Plant-based iron and magnesium', 'Polyphenols from roasted eggplant'],
    },
    snack: {
      title: 'Sliced Cucumber with Za’atar Dip & Mint Tea',
      description: 'Crisp cucumber wedges dipped in extra virgin olive oil and wild za’atar, accompanied by hot cardamom mint tea.',
      calories: 140,
      protein: 3,
      carbs: 8,
      fat: 11,
      benefits: ['Hydrating electrolyte balance', 'Thyme thymol antimicrobial benefits'],
    },
  },
  {
    id: 'korean',
    countryName: 'Korea (Hanguk Fermented & Clean)',
    flag: '🇰🇷',
    region: 'East Asia',
    philosophy: 'Fermented kimchi for gut health, multi-grain purple rice (heukmi-bap), mountain herbs, and steamed lean proteins.',
    superfoods: ['Aged Napa Kimchi', 'Purple Black Rice', 'Ginseng', 'Tojang Miso', 'Roasted Seaweed (Gim)'],
    breakfast: {
      title: 'Warm Kimchi & Tofu Stew (Kimchi-Jjigae) with Brown Rice',
      description: 'Gut-healing stew made with well-aged fermented kimchi, soft tofu, scallions, and a side of steamed purple multigrain rice.',
      calories: 360,
      protein: 22,
      carbs: 48,
      fat: 8,
      benefits: ['Lactobacillus probiotics for gut digestion', 'Isoflavones from soft tofu'],
    },
    lunch: {
      title: 'Authentic Vegetable Bibimbap with Poached Egg',
      description: 'Steamed purple rice topped with sauteed spinach, bean sprouts, shiitake mushrooms, carrots, poached egg, and gochujang.',
      calories: 490,
      protein: 21,
      carbs: 68,
      fat: 14,
      benefits: ['Phytochemical diversity across 5 color vegetables', 'Balanced sustained energy'],
    },
    dinner: {
      title: 'Steamed Pork Bossam / Tofu Wraps with Garlic & Sesame',
      description: 'Lean tender steamed pork or tofu wrapped in fresh red leaf lettuce with pickled radish, garlic, and ssamjang paste.',
      calories: 420,
      protein: 38,
      carbs: 18,
      fat: 20,
      benefits: ['High collagen & B-vitamins for skin health', 'Garlic allicin immune protection'],
    },
    snack: {
      title: 'Crispy Roasted Seaweed Sheets & Roasted Barley Tea (Bori-cha)',
      description: 'Lightly salted oven-roasted gim sheets served with warm digestive roasted barley tea.',
      calories: 80,
      protein: 4,
      carbs: 6,
      fat: 4,
      benefits: ['Iodine & trace ocean minerals', 'Zero caffeine stomach calming tea'],
    },
  },
  {
    id: 'nordic',
    countryName: 'Nordic / Scandinavian (Sweden & Norway)',
    flag: '🇸🇪',
    region: 'Northern Europe',
    philosophy: 'Focus on cold-water oily fish (salmon, trout), dark rye crispbread, wild forest berries (lingonberry/blueberry), and root veggies.',
    superfoods: ['Cold Smoked Salmon', 'Whole Grain Rye Crispbread', 'Lingonberries', 'Beetroot', 'Wild Bilberries'],
    breakfast: {
      title: 'Scandinavian Whole Rye Toast with Smoked Trout & Dill',
      description: 'Dense dark rye bread topped with quark cheese, cold-smoked trout, fresh dill, and sliced boiled eggs.',
      calories: 370,
      protein: 26,
      carbs: 32,
      fat: 14,
      benefits: ['High lignan rye fiber', 'EPA/DHA omega-3 fatty acids for cognitive performance'],
    },
    lunch: {
      title: 'Swedish Meatballs (Lean Turkey) with Beetroot & Cucumber',
      description: 'Oven-baked lean turkey meatballs served with steamed baby potatoes, pickled cucumber ribbons, and wild lingonberry sauce.',
      calories: 520,
      protein: 38,
      carbs: 54,
      fat: 16,
      benefits: ['Dietary nitrates from beetroot for blood pressure', 'Vitamin C from lingonberries'],
    },
    dinner: {
      title: 'Pan-Seared Arctic Char Fillet with Dill Roasted Carrots',
      description: 'Wild Arctic char fish seared skin-on, served alongside roasted rainbow carrots, parsnips, and lemon herb emulsion.',
      calories: 440,
      protein: 36,
      carbs: 22,
      fat: 22,
      benefits: ['Astaxanthin powerful antioxidant in pink fish', 'Root vegetable prebiotic fiber'],
    },
    snack: {
      title: 'Icelandic Skyr Yogurt with Wild Blueberries & Cardamom',
      description: 'High-protein Icelandic Skyr blended with frozen wild berries and a touch of fragrant cardamom.',
      calories: 170,
      protein: 19,
      carbs: 18,
      fat: 1,
      benefits: ['Ultra-high protein per calorie ratio', 'Anthocyanin brain health protection'],
    },
  },
  {
    id: 'thai',
    countryName: 'Thailand & Southeast Asia',
    flag: '🇹🇭',
    region: 'Southeast Asia',
    philosophy: 'Harmonizing lemongrass, galangal, lime leaves, fresh herbs, steamed seafood, and light broths for digestive vitality.',
    superfoods: ['Lemongrass', 'Galangal Ginger', 'Fresh Thai Basil', 'Lime Leaf', 'Papaya (Som Tum)'],
    breakfast: {
      title: 'Thai Jasmine Brown Rice Congee (Jok) with Poached Egg',
      description: 'Soothing slow-cooked brown rice porridge infused with ginger julienne, spring onions, lean chicken meatballs, and egg.',
      calories: 330,
      protein: 20,
      carbs: 45,
      fat: 7,
      benefits: ['Exceptionally soothing for morning stomach lining', 'Gingerol digestive warming'],
    },
    lunch: {
      title: 'Spicy Green Papaya Salad (Som Tum) & Grilled Lemongrass Chicken',
      description: 'Shredded green papaya tossed with lime juice, chili, tomatoes, and peanuts, served with tender lemongrass chicken skewer.',
      calories: 460,
      protein: 38,
      carbs: 38,
      fat: 16,
      benefits: ['Natural digestive enzymes from green papaya', 'High metabolic stimulation'],
    },
    dinner: {
      title: 'Clear Herb Tom Yum Soup with Prawns & Mushrooms',
      description: 'Fragrant lemongrass, galangal, kaffir lime, and chili clear broth boiled with tiger prawns, oyster mushrooms, and cilantro.',
      calories: 310,
      protein: 32,
      carbs: 16,
      fat: 5,
      benefits: ['Immune boosting herbal broth', 'Ultra-low fat lean seafood protein'],
    },
    snack: {
      title: 'Fresh Dragonfruit Slices & Cold Unsweetened Coconut Water',
      description: 'Chilled white dragonfruit cubes paired with 100% natural coconut water.',
      calories: 130,
      protein: 2,
      carbs: 29,
      fat: 0,
      benefits: ['Natural potassium electrolytes', 'Prebiotic dragonfruit fiber'],
    },
  },
  {
    id: 'american',
    countryName: 'American Clean & Organic Whole Food',
    flag: '🇺🇸',
    region: 'North America',
    philosophy: 'Focus on whole organic unrefined ingredients: sprouted grain breads, pasture-raised eggs, wild salmon, avocados, and green smoothies.',
    superfoods: ['Wild Alaska Salmon', 'Organic Kale', 'Sprouted Ezekiel Bread', 'Pasture Eggs', 'Chia Pudding'],
    breakfast: {
      title: 'Avocado & Pasture Egg Toast on Sprouted Grain Bread',
      description: 'Two slices of sprouted Ezekiel toast topped with mashed avocado, chili flakes, and two poached pasture-raised eggs.',
      calories: 420,
      protein: 22,
      carbs: 34,
      fat: 22,
      benefits: ['Sprouted grains reduce phytic acid for maximum nutrient absorption', 'Choline for brain function'],
    },
    lunch: {
      title: 'Wild Alaska Salmon & Quinoa Power Bowl',
      description: 'Pan-roasted wild salmon over warm quinoa, massaged kale, roasted sweet potato cubes, and tahini lemon dressing.',
      calories: 560,
      protein: 40,
      carbs: 48,
      fat: 22,
      benefits: ['Complete plant + ocean protein', 'Sulforaphane antioxidant protection from kale'],
    },
    dinner: {
      title: 'Grilled Organic Turkey Breast with Roasted Asparagus',
      description: 'Herb-crusted turkey breast paired with grilled asparagus spears and baked acorn squash.',
      calories: 390,
      protein: 44,
      carbs: 26,
      fat: 10,
      benefits: ['Tryptophan for restful sleep preparation', 'Glutathione antioxidant from asparagus'],
    },
    snack: {
      title: 'Chia Seed Pudding with Fresh Organic Strawberries',
      description: 'Chia seeds soaked in unsweetened almond milk, topped with fresh sliced organic strawberries and hemp seeds.',
      calories: 180,
      protein: 7,
      carbs: 18,
      fat: 9,
      benefits: ['High soluble fiber forming gut gel', 'Plant-based Omega-3 ALA'],
    },
  },
  {
    id: 'italian',
    countryName: 'Italy (Authentic Tuscan & Mediterranean)',
    flag: '🇮🇹',
    region: 'Southern Europe',
    philosophy: 'Simplicity of farm-fresh ingredients: vine tomatoes, fresh basil, farro ancient grains, lean veal/fish, and balsamic vinegar.',
    superfoods: ['Vine Tomatoes (Lycopene)', 'Farro Ancient Grain', 'Fresh Basil', 'Aged Balsamic Vinegar', 'Lemon Sea Bass'],
    breakfast: {
      title: 'Tuscan Caprese Frittata with Tomatoes & Fresh Basil',
      description: 'Fluffy baked egg frittata with cherry tomatoes, fresh basil, a touch of ricotta cheese, and whole grain sourdough slice.',
      calories: 350,
      protein: 21,
      carbs: 24,
      fat: 18,
      benefits: ['Lycopene absorption boosted by egg fats', 'Easy digestible sourdough fermentation'],
    },
    lunch: {
      title: 'Farro Grain Salad with Roasted Vegetables & Grilled Lemon Chicken',
      description: 'Nutty Tuscan farro grain tossed with grilled zucchini, bell peppers, extra virgin olive oil, lemon, and sliced chicken breast.',
      calories: 510,
      protein: 38,
      carbs: 52,
      fat: 16,
      benefits: ['Ancient farro grain fiber avoids sugar spikes', 'High zinc and magnesium'],
    },
    dinner: {
      title: 'Pan-Roasted Lemon Herb Sea Bass & Sauteed Tuscan Kale',
      description: 'Fillet of Mediterranean sea bass cooked with lemon, capers, and white wine vinegar, over garlic-sauteed black kale.',
      calories: 390,
      protein: 38,
      carbs: 12,
      fat: 20,
      benefits: ['Polyphenol rich greens', 'Light digestible protein for restorative night sleep'],
    },
    snack: {
      title: 'Fresh Italian Figs with Handful of Raw Pistachios',
      description: 'Ripe sweet Italian figs served alongside unsalted raw Sicilian pistachios.',
      calories: 160,
      protein: 5,
      carbs: 22,
      fat: 7,
      benefits: ['Fiber and natural potassium', 'Arginine for blood vessel health'],
    },
  },
];

export const GlobalCountryDiets: React.FC<GlobalCountryDietsProps> = ({
  userProfile,
  onAddMeal,
  onSaveProfile,
}) => {
  const [selectedCountryId, setSelectedCountryId] = useState<string>('mediterranean');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [addedSuccessMsg, setAddedSuccessMsg] = useState<string | null>(null);
  const [preferenceSavedMsg, setPreferenceSavedMsg] = useState<string | null>(null);

  const activeCountry =
    COUNTRY_DIETS_DIRECTORY.find((c) => c.id === selectedCountryId) || COUNTRY_DIETS_DIRECTORY[0];

  const filteredCountries = COUNTRY_DIETS_DIRECTORY.filter(
    (c) =>
      c.countryName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.philosophy.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.superfoods.some((s) => s.toLowerCase().includes(searchFilter.toLowerCase()))
  );

  const handleLogMeal = (mealTitle: string, mealData: any, category: MealCategory) => {
    if (!onAddMeal) return;

    const newLoggedMeal: LoggedFoodItem = {
      id: `country_meal_${Date.now()}`,
      dishName: `${mealTitle} (${activeCountry.flag} ${activeCountry.countryName})`,
      portionEstimate: '1 Standard Serving',
      confidenceScore: 98,
      calories: mealData.calories,
      macros: {
        proteinGrams: mealData.protein,
        carbsGrams: mealData.carbs,
        fatGrams: mealData.fat,
        fiberGrams: 6,
        sugarGrams: 4,
        sodiumMg: 350,
        waterMl: 200,
      },
      micronutrients: [
        { name: 'Potassium', amount: '450mg', percentDV: 12 },
        { name: 'Vitamin C', amount: '35mg', percentDV: 40 },
      ],
      healthScore: 9,
      glycemicImpact: 'Low',
      processingLevel: 'Whole Food',
      benefits: mealData.benefits,
      pros: mealData.benefits,
      clausesAndCons: ['Nutritious traditional country meal. Ensure adequate hydration.'],
      healthTip: `Traditional healthy ${category} from ${activeCountry.countryName}.`,
      category: category,
      timestamp: new Date().toISOString(),
    };

    onAddMeal(newLoggedMeal);
    setAddedSuccessMsg(`Logged "${mealTitle}" to today's ${category.toUpperCase()} diary!`);
    setTimeout(() => setAddedSuccessMsg(null), 3500);
  };

  const handleSetPreference = () => {
    if (userProfile && onSaveProfile) {
      const updated: UserProfile = {
        ...userProfile,
        countryDietPreference: activeCountry.countryName,
      };
      onSaveProfile(updated);
      setPreferenceSavedMsg(`🌍 Saved ${activeCountry.countryName} as your preferred diet in profile!`);
      setTimeout(() => setPreferenceSavedMsg(null), 3500);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-8 relative overflow-hidden">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <Globe className="w-3.5 h-3.5 text-emerald-600" />
            <span>Global Traditional Healthy Diets Directory</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Country Food Preferences & Daily Healthy Diets</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Explore authentic, longevity-boosting daily meal plans (Breakfast, Lunch, Dinner & Snacks) from top dietary cultures across the globe.
          </p>
        </div>

        {/* Search Input for Countries */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search country or food..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {addedSuccessMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs rounded-2xl flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{addedSuccessMsg}</span>
        </div>
      )}

      {preferenceSavedMsg && (
        <div className="p-3 bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold text-xs rounded-2xl flex items-center gap-2 animate-fade-in">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span>{preferenceSavedMsg}</span>
        </div>
      )}

      {/* Country Selector Grid Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {filteredCountries.map((country) => (
          <button
            key={country.id}
            onClick={() => setSelectedCountryId(country.id)}
            className={`py-2 px-3.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border flex items-center gap-2 cursor-pointer ${
              selectedCountryId === country.id
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm scale-102'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
            }`}
          >
            <span className="text-base">{country.flag}</span>
            <span>{country.countryName}</span>
          </button>
        ))}
      </div>

      {/* Active Country Detail & Full Day Diet View */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
        {/* Country Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-3xl">{activeCountry.flag}</span>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">{activeCountry.countryName}</h3>
                <div className="text-xs text-emerald-700 font-bold">{activeCountry.region} Longevity Diet</div>
              </div>
            </div>
            <p className="text-xs text-slate-600 font-medium max-w-3xl leading-relaxed pt-1">
              "{activeCountry.philosophy}"
            </p>
          </div>

          <button
            onClick={handleSetPreference}
            className="py-2.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs rounded-2xl shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all self-start md:self-center"
          >
            <Sparkles className="w-4 h-4 fill-white" />
            <span>Set as My Preferred Country Diet</span>
          </button>
        </div>

        {/* Superfoods Badges */}
        <div className="space-y-2">
          <div className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
            Staple Healthy Ingredients & Superfoods in {activeCountry.countryName}:
          </div>
          <div className="flex flex-wrap gap-2">
            {activeCountry.superfoods.map((food, i) => (
              <span
                key={i}
                className="py-1 px-3 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-800 shadow-2xs flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{food}</span>
              </span>
            ))}
          </div>
        </div>

        {/* 4-Meal Daily Menu Cards (Breakfast, Lunch, Dinner, Snack) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {/* BREAKFAST */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2 text-amber-600 font-extrabold text-xs">
                  <Sun className="w-4 h-4" />
                  <span>🌅 Breakfast (Morning Meal)</span>
                </div>
                <div className="text-xs font-black text-slate-900">{activeCountry.breakfast.calories} kcal</div>
              </div>

              <h4 className="font-extrabold text-slate-900 text-sm">{activeCountry.breakfast.title}</h4>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                {activeCountry.breakfast.description}
              </p>

              <div className="flex items-center gap-3 text-[11px] font-extrabold pt-1">
                <span className="text-rose-600">P: {activeCountry.breakfast.protein}g</span>
                <span className="text-amber-600">C: {activeCountry.breakfast.carbs}g</span>
                <span className="text-indigo-600">F: {activeCountry.breakfast.fat}g</span>
              </div>

              <div className="space-y-1 text-[11px] text-slate-600 font-medium pt-1">
                {activeCountry.breakfast.benefits.map((b, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleLogMeal(activeCountry.breakfast.title, activeCountry.breakfast, 'breakfast')}
              className="mt-3 w-full py-2 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-600" />
              <span>Log Breakfast to Diary</span>
            </button>
          </div>

          {/* LUNCH */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2 text-emerald-600 font-extrabold text-xs">
                  <Utensils className="w-4 h-4" />
                  <span>☀️ Lunch (Mid-Day Main Meal)</span>
                </div>
                <div className="text-xs font-black text-slate-900">{activeCountry.lunch.calories} kcal</div>
              </div>

              <h4 className="font-extrabold text-slate-900 text-sm">{activeCountry.lunch.title}</h4>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                {activeCountry.lunch.description}
              </p>

              <div className="flex items-center gap-3 text-[11px] font-extrabold pt-1">
                <span className="text-rose-600">P: {activeCountry.lunch.protein}g</span>
                <span className="text-amber-600">C: {activeCountry.lunch.carbs}g</span>
                <span className="text-indigo-600">F: {activeCountry.lunch.fat}g</span>
              </div>

              <div className="space-y-1 text-[11px] text-slate-600 font-medium pt-1">
                {activeCountry.lunch.benefits.map((b, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleLogMeal(activeCountry.lunch.title, activeCountry.lunch, 'lunch')}
              className="mt-3 w-full py-2 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-600" />
              <span>Log Lunch to Diary</span>
            </button>
          </div>

          {/* DINNER */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2 text-indigo-600 font-extrabold text-xs">
                  <Moon className="w-4 h-4" />
                  <span>🌆 Dinner (Evening Restoration)</span>
                </div>
                <div className="text-xs font-black text-slate-900">{activeCountry.dinner.calories} kcal</div>
              </div>

              <h4 className="font-extrabold text-slate-900 text-sm">{activeCountry.dinner.title}</h4>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                {activeCountry.dinner.description}
              </p>

              <div className="flex items-center gap-3 text-[11px] font-extrabold pt-1">
                <span className="text-rose-600">P: {activeCountry.dinner.protein}g</span>
                <span className="text-amber-600">C: {activeCountry.dinner.carbs}g</span>
                <span className="text-indigo-600">F: {activeCountry.dinner.fat}g</span>
              </div>

              <div className="space-y-1 text-[11px] text-slate-600 font-medium pt-1">
                {activeCountry.dinner.benefits.map((b, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleLogMeal(activeCountry.dinner.title, activeCountry.dinner, 'dinner')}
              className="mt-3 w-full py-2 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-600" />
              <span>Log Dinner to Diary</span>
            </button>
          </div>

          {/* SNACK & TEA */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2 text-rose-600 font-extrabold text-xs">
                  <Apple className="w-4 h-4" />
                  <span>🍎 Snack & Traditional Tea</span>
                </div>
                <div className="text-xs font-black text-slate-900">{activeCountry.snack.calories} kcal</div>
              </div>

              <h4 className="font-extrabold text-slate-900 text-sm">{activeCountry.snack.title}</h4>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                {activeCountry.snack.description}
              </p>

              <div className="flex items-center gap-3 text-[11px] font-extrabold pt-1">
                <span className="text-rose-600">P: {activeCountry.snack.protein}g</span>
                <span className="text-amber-600">C: {activeCountry.snack.carbs}g</span>
                <span className="text-indigo-600">F: {activeCountry.snack.fat}g</span>
              </div>

              <div className="space-y-1 text-[11px] text-slate-600 font-medium pt-1">
                {activeCountry.snack.benefits.map((b, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleLogMeal(activeCountry.snack.title, activeCountry.snack, 'snack')}
              className="mt-3 w-full py-2 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-600" />
              <span>Log Snack to Diary</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
