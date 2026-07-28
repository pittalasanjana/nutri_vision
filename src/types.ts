export type MealCategory = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface MicroNutrient {
  name: string;
  amount: string;
  percentDV: number; // % Daily Value
}

export interface FoodNutritionAnalysis {
  dishName: string;
  portionEstimate: string;
  confidenceScore: number; // 0 - 100
  calories: number;
  macros: {
    proteinGrams: number;
    carbsGrams: number;
    fatGrams: number;
    fiberGrams: number;
    sugarGrams: number;
    sodiumMg: number;
    waterMl: number;
  };
  micronutrients: MicroNutrient[];
  healthScore: number; // 1 to 10
  glycemicImpact: 'Low' | 'Medium' | 'High';
  processingLevel: 'Whole Food' | 'Minimally Processed' | 'Processed' | 'Ultra-Processed';
  benefits: string[]; // Positive health benefits
  pros: string[]; // Pros for goals (e.g. high muscle synthesis)
  clausesAndCons: string[]; // Warnings/Cons/Clauses (e.g., high sodium, allergen warning, blood sugar spike potential)
  healthTip: string;
}

export interface LoggedFoodItem extends FoodNutritionAnalysis {
  id: string;
  category: MealCategory;
  timestamp: string; // ISO string
  imageUrl?: string;
  isManual?: boolean;
}

export interface CoachMessage {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
  quickActions?: string[];
  suggestedFoodOrWorkout?: {
    type: 'meal' | 'workout';
    title: string;
    details: string;
  };
}

export interface DailyMealPlan {
  dayName: string; // e.g. Day 1 / Monday
  focus: string;
  meals: {
    category: MealCategory;
    title: string;
    description: string;
    estimatedCalories: number;
    proteinGrams: number;
    carbsGrams: number;
    fatGrams: number;
    healthBenefits: string[];
    pros: string[];
    clausesAndWatchouts: string[];
  }[];
  dailyTotalCalories: number;
}

export interface DietPlan {
  id: string;
  createdAt: string;
  goal: string;
  dietType: string;
  targetCalories: number;
  overview: string;
  weeklyDays: DailyMealPlan[];
}

export interface ExerciseItem {
  name: string;
  setsRepsOrDuration: string;
  targetMuscles: string;
  estimatedBurnCalories: number;
  formTips: string;
}

export interface DailyWorkoutPlan {
  dayName: string;
  focusArea: string;
  warmupMinutes: number;
  exercises: ExerciseItem[];
  cooldownMinutes: number;
  totalEstimatedBurn: number;
  restDayNote?: string;
}

export interface WorkoutPlan {
  id: string;
  createdAt: string;
  fitnessGoal: string;
  experienceLevel: string;
  overview: string;
  weeklyDays: DailyWorkoutPlan[];
}

export interface WaterLogItem {
  id: string;
  amountMl: number;
  timestamp: string;
}

export interface DailyWaterRecord {
  date: string;
  totalWaterMl: number;
  logs: WaterLogItem[];
}

export interface MealNotificationSettings {
  enabled: boolean;
  breakfastTime: string; // "HH:MM"
  lunchTime: string;     // "HH:MM"
  dinnerTime: string;    // "HH:MM"
  snackTime: string;     // "HH:MM"
  waterReminderIntervalHours: number; // e.g. 2
  soundEnabled: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'meal' | 'water' | 'achievement' | 'coach';
  read: boolean;
  mealCategory?: MealCategory;
}

export interface UserProfile {
  name: string;
  email?: string;
  phoneNumber?: string;
  isLoggedIn?: boolean;
  age: number;
  gender: 'male' | 'female' | 'other';
  weightKg: number;
  heightCm: number;
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extra_active';
  goal: 'weight_loss' | 'muscle_gain' | 'maintenance' | 'endurance' | 'health_optimization';
  dietType: 'balanced' | 'keto' | 'high_protein' | 'vegan' | 'vegetarian' | 'mediterranean' | 'low_carb';
  dailyCalorieGoal: number;
  proteinGoalGrams: number;
  carbsGoalGrams: number;
  fatGoalGrams: number;
  dailyStepGoal: number;
  waterGoalMl: number;
  allergiesOrRestrictions: string[];
  countryDietPreference?: string; // e.g. "Mediterranean", "Indian Traditional", "Japanese Washoku", "Mexican Latin", etc.
  notificationSettings?: MealNotificationSettings;
}

export interface ActivityLog {
  id: string;
  type: 'walking' | 'running' | 'cycling' | 'swimming' | 'hiit' | 'gym' | 'yoga';
  durationMinutes: number;
  caloriesBurned: number;
  distanceKm?: number;
  timestamp: string;
}

export interface DailyStepRecord {
  date: string; // YYYY-MM-DD
  steps: number;
  distanceKm: number;
  activeCaloriesBurned: number;
  activeMinutes: number;
  activities: ActivityLog[];
}
