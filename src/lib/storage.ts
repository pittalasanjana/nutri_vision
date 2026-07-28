import {
  UserProfile,
  LoggedFoodItem,
  CoachMessage,
  DietPlan,
  WorkoutPlan,
  DailyStepRecord,
  ActivityLog,
  DailyWaterRecord,
  WaterLogItem,
  AppNotification,
} from '../types';

const STORAGE_KEYS = {
  PROFILE: 'nutrivision_user_profile',
  FOOD_LOGS: 'nutrivision_food_logs',
  COACH_CHAT: 'nutrivision_coach_chat',
  DIET_PLAN: 'nutrivision_diet_plan',
  WORKOUT_PLAN: 'nutrivision_workout_plan',
  STEP_RECORDS: 'nutrivision_step_records',
  WATER_RECORDS: 'nutrivision_water_records',
  NOTIFICATIONS: 'nutrivision_notifications',
};

// Default User Profile
export const DEFAULT_PROFILE: UserProfile = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  phoneNumber: '+1 (555) 234-5678',
  isLoggedIn: true,
  age: 28,
  gender: 'female',
  weightKg: 68,
  heightCm: 172,
  activityLevel: 'moderately_active',
  goal: 'weight_loss',
  dietType: 'balanced',
  dailyCalorieGoal: 1850,
  proteinGoalGrams: 120,
  carbsGoalGrams: 185,
  fatGoalGrams: 60,
  dailyStepGoal: 10000,
  waterGoalMl: 2500,
  allergiesOrRestrictions: [],
  notificationSettings: {
    enabled: true,
    breakfastTime: '08:30',
    lunchTime: '13:00',
    dinnerTime: '19:30',
    snackTime: '16:00',
    waterReminderIntervalHours: 2,
    soundEnabled: true,
  },
};

// Seed initial food entries for today so user sees an active dashboard immediately
const TODAY_KEY = new Date().toISOString().split('T')[0];

export const INITIAL_FOOD_LOGS: LoggedFoodItem[] = [
  {
    id: 'food_seed_1',
    category: 'breakfast',
    timestamp: new Date().toISOString(),
    dishName: 'Avocado Toast with Poached Eggs & Hemp Seeds',
    portionEstimate: '2 Slices Sourdough, 1/2 Avocado, 2 Eggs',
    confidenceScore: 96,
    calories: 420,
    macros: {
      proteinGrams: 22,
      carbsGrams: 36,
      fatGrams: 20,
      fiberGrams: 8,
      sugarGrams: 3,
      sodiumMg: 410,
      waterMl: 150,
    },
    micronutrients: [
      { name: 'Vitamin E', amount: '4.2 mg', percentDV: 28 },
      { name: 'Folate (B9)', amount: '120 mcg', percentDV: 30 },
      { name: 'Potassium', amount: '540 mg', percentDV: 15 },
      { name: 'Iron', amount: '2.8 mg', percentDV: 16 },
    ],
    healthScore: 9,
    glycemicImpact: 'Low',
    processingLevel: 'Whole Food',
    benefits: [
      'Monounsaturated fats support heart health & lipid profile',
      'High protein and dietary fiber stabilize morning blood sugar',
      'Rich in lutein and zeaxanthin for eye health',
      'Hemp seeds provide anti-inflammatory Omega-3 fatty acids',
    ],
    pros: [
      'Excellent sustained morning energy without insulin spikes',
      'High satiety index prevents premature snacking',
      'Supports lean muscle repair post-morning activity',
    ],
    clausesAndCons: [
      'Calorically dense fats: monitor total serving if strict calorie cutting',
      'Egg yolk contains dietary cholesterol (beneficial for most, monitor if hyper-responder)',
      'Sourdough contains gluten allergens',
    ],
    healthTip: 'Pair with squeezed lemon juice to boost non-heme iron absorption from hemp seeds!',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'food_seed_2',
    category: 'lunch',
    timestamp: new Date().toISOString(),
    dishName: 'Grilled Chicken Quinoa Bowl with Roasted Veggies',
    portionEstimate: '1 Bowl (approx. 350g)',
    confidenceScore: 94,
    calories: 510,
    macros: {
      proteinGrams: 42,
      carbsGrams: 52,
      fatGrams: 14,
      fiberGrams: 9,
      sugarGrams: 6,
      sodiumMg: 520,
      waterMl: 220,
    },
    micronutrients: [
      { name: 'Vitamin C', amount: '65 mg', percentDV: 72 },
      { name: 'Magnesium', amount: '110 mg', percentDV: 26 },
      { name: 'Zinc', amount: '3.5 mg', percentDV: 32 },
      { name: 'Vitamin B6', amount: '0.8 mg', percentDV: 47 },
    ],
    healthScore: 10,
    glycemicImpact: 'Low',
    processingLevel: 'Whole Food',
    benefits: [
      'Quinoa provides a complete plant protein with all 9 essential amino acids',
      'Lean chicken breast accelerates tissue repair and metabolic rate',
      'Roasted bell peppers and broccoli furnish antioxidants against oxidative stress',
      'High soluble fiber promotes healthy gut microbiome diversity',
    ],
    pros: [
      'Ideal 40:40:20 macro balance for fat loss and muscle preservation',
      'High zinc and B6 boost immune function and metabolic efficiency',
      'Sustained glucose release for afternoon cognitive focus',
    ],
    clausesAndCons: [
      'Check dressing for added sodium or hidden refined oils',
      'High fiber amount may cause mild gas if unaccustomed to quinoa',
    ],
    healthTip: 'Add 1 tsp extra virgin olive oil cold after cooking to protect heat-sensitive antioxidants.',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
  },
];

export const INITIAL_COACH_MESSAGES: CoachMessage[] = [
  {
    id: 'msg_1',
    sender: 'coach',
    text: "Hello Alex! I'm your AI Health & Nutrition Coach. I've reviewed your profile and daily target (1,850 kcal, 10k steps). You've already logged a great breakfast and lunch! How are you feeling today?",
    timestamp: new Date().toISOString(),
    quickActions: [
      'What should I eat for dinner based on remaining calories?',
      'Analyze the nutrition benefits of my lunch',
      'How many more steps do I need today?',
    ],
  },
];

export function getStoredProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return DEFAULT_PROFILE;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
}

export function getStoredFoodLogs(): LoggedFoodItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FOOD_LOGS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.FOOD_LOGS, JSON.stringify(INITIAL_FOOD_LOGS));
      return INITIAL_FOOD_LOGS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_FOOD_LOGS;
  }
}

export function saveFoodLogs(logs: LoggedFoodItem[]): void {
  localStorage.setItem(STORAGE_KEYS.FOOD_LOGS, JSON.stringify(logs));
}

export function addFoodLog(item: LoggedFoodItem): LoggedFoodItem[] {
  const current = getStoredFoodLogs();
  const updated = [item, ...current];
  saveFoodLogs(updated);
  return updated;
}

export function deleteFoodLog(id: string): LoggedFoodItem[] {
  const current = getStoredFoodLogs();
  const updated = current.filter((item) => item.id !== id);
  saveFoodLogs(updated);
  return updated;
}

export function getStoredCoachMessages(): CoachMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COACH_CHAT);
    if (!raw) return INITIAL_COACH_MESSAGES;
    return JSON.parse(raw);
  } catch {
    return INITIAL_COACH_MESSAGES;
  }
}

export function saveCoachMessages(messages: CoachMessage[]): void {
  localStorage.setItem(STORAGE_KEYS.COACH_CHAT, JSON.stringify(messages));
}

export function getStoredDietPlan(): DietPlan | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DIET_PLAN);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveDietPlan(plan: DietPlan): void {
  localStorage.setItem(STORAGE_KEYS.DIET_PLAN, JSON.stringify(plan));
}

export function getStoredWorkoutPlan(): WorkoutPlan | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WORKOUT_PLAN);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveWorkoutPlan(plan: WorkoutPlan): void {
  localStorage.setItem(STORAGE_KEYS.WORKOUT_PLAN, JSON.stringify(plan));
}

export function getStoredStepRecord(): DailyStepRecord {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STEP_RECORDS);
    if (!raw) {
      const defaultRecord: DailyStepRecord = {
        date: TODAY_KEY,
        steps: 6420,
        distanceKm: 4.8,
        activeCaloriesBurned: 310,
        activeMinutes: 45,
        activities: [
          {
            id: 'act_1',
            type: 'walking',
            durationMinutes: 30,
            caloriesBurned: 180,
            distanceKm: 3.2,
            timestamp: new Date().toISOString(),
          },
          {
            id: 'act_2',
            type: 'hiit',
            durationMinutes: 15,
            caloriesBurned: 130,
            timestamp: new Date().toISOString(),
          },
        ],
      };
      localStorage.setItem(STORAGE_KEYS.STEP_RECORDS, JSON.stringify(defaultRecord));
      return defaultRecord;
    }
    return JSON.parse(raw);
  } catch {
    return {
      date: TODAY_KEY,
      steps: 6420,
      distanceKm: 4.8,
      activeCaloriesBurned: 310,
      activeMinutes: 45,
      activities: [],
    };
  }
}

export function saveStepRecord(record: DailyStepRecord): void {
  localStorage.setItem(STORAGE_KEYS.STEP_RECORDS, JSON.stringify(record));
}

// Water Tracker Storage
export function getStoredWaterRecord(): DailyWaterRecord {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WATER_RECORDS);
    if (!raw) {
      const defaultWaterRecord: DailyWaterRecord = {
        date: TODAY_KEY,
        totalWaterMl: 1250, // Default seed for active dashboard
        logs: [
          {
            id: 'water_seed_1',
            amountMl: 250,
            timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
          },
          {
            id: 'water_seed_2',
            amountMl: 500,
            timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
          },
          {
            id: 'water_seed_3',
            amountMl: 500,
            timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          },
        ],
      };
      localStorage.setItem(STORAGE_KEYS.WATER_RECORDS, JSON.stringify(defaultWaterRecord));
      return defaultWaterRecord;
    }
    return JSON.parse(raw);
  } catch {
    return {
      date: TODAY_KEY,
      totalWaterMl: 0,
      logs: [],
    };
  }
}

export function saveWaterRecord(record: DailyWaterRecord): void {
  localStorage.setItem(STORAGE_KEYS.WATER_RECORDS, JSON.stringify(record));
}

export function addWaterLog(amountMl: number): DailyWaterRecord {
  const current = getStoredWaterRecord();
  const newLog: WaterLogItem = {
    id: `water_${Date.now()}`,
    amountMl,
    timestamp: new Date().toISOString(),
  };
  const updatedRecord: DailyWaterRecord = {
    ...current,
    date: TODAY_KEY,
    totalWaterMl: current.totalWaterMl + amountMl,
    logs: [newLog, ...current.logs],
  };
  saveWaterRecord(updatedRecord);
  return updatedRecord;
}

export function deleteWaterLog(id: string): DailyWaterRecord {
  const current = getStoredWaterRecord();
  const logToDelete = current.logs.find((l) => l.id === id);
  if (!logToDelete) return current;
  const newLogs = current.logs.filter((l) => l.id !== id);
  const updatedRecord: DailyWaterRecord = {
    ...current,
    totalWaterMl: Math.max(0, current.totalWaterMl - logToDelete.amountMl),
    logs: newLogs,
  };
  saveWaterRecord(updatedRecord);
  return updatedRecord;
}

export function resetWaterRecord(): DailyWaterRecord {
  const emptyRecord: DailyWaterRecord = {
    date: TODAY_KEY,
    totalWaterMl: 0,
    logs: [],
  };
  saveWaterRecord(emptyRecord);
  return emptyRecord;
}

// Notifications Storage
export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_1',
    title: '⏰ Meal Time Reminder',
    message: "It's 1:00 PM — time for your balanced lunch! Remember to log your food photo or macros.",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    type: 'meal',
    read: false,
    mealCategory: 'lunch',
  },
  {
    id: 'notif_2',
    title: '💧 Hydration Check',
    message: "You've logged 1,250 ml of water today! Drink another glass to stay on track for 2,500 ml.",
    timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    type: 'water',
    read: true,
  },
];

export function getStoredNotifications(): AppNotification[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(INITIAL_NOTIFICATIONS));
      return INITIAL_NOTIFICATIONS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_NOTIFICATIONS;
  }
}

export function saveNotifications(notifications: AppNotification[]): void {
  localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
}

export function addNotification(notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>): AppNotification[] {
  const current = getStoredNotifications();
  const newNotif: AppNotification = {
    ...notif,
    id: `notif_${Date.now()}`,
    timestamp: new Date().toISOString(),
    read: false,
  };
  const updated = [newNotif, ...current];
  saveNotifications(updated);
  return updated;
}

export function markNotificationAsRead(id: string): AppNotification[] {
  const current = getStoredNotifications();
  const updated = current.map((n) => (n.id === id ? { ...n, read: true } : n));
  saveNotifications(updated);
  return updated;
}

export function clearAllNotifications(): AppNotification[] {
  saveNotifications([]);
  return [];
}
