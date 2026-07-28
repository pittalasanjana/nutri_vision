import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { PhotoFoodScanner } from './components/PhotoFoodScanner';
import { HealthCoach } from './components/HealthCoach';
import { DietWorkoutPlans } from './components/DietWorkoutPlans';
import { StepTracker } from './components/StepTracker';
import { FoodLibrary } from './components/FoodLibrary';
import { ProfileModal } from './components/ProfileModal';
import { AuthModal } from './components/AuthModal';

import {
  UserProfile,
  LoggedFoodItem,
  CoachMessage,
  DietPlan,
  WorkoutPlan,
  DailyStepRecord,
  DailyWaterRecord,
  AppNotification,
  MealNotificationSettings,
} from './types';

import {
  getStoredProfile,
  saveProfile,
  getStoredFoodLogs,
  saveFoodLogs,
  addFoodLog,
  deleteFoodLog,
  getStoredCoachMessages,
  saveCoachMessages,
  getStoredDietPlan,
  saveDietPlan,
  getStoredWorkoutPlan,
  saveWorkoutPlan,
  getStoredStepRecord,
  saveStepRecord,
  getStoredWaterRecord,
  addWaterLog,
  deleteWaterLog,
  resetWaterRecord,
  saveWaterRecord,
  getStoredNotifications,
  addNotification,
  markNotificationAsRead,
  clearAllNotifications,
} from './lib/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  // App State
  const [userProfile, setUserProfile] = useState<UserProfile>(getStoredProfile);
  const [foodLogs, setFoodLogs] = useState<LoggedFoodItem[]>(getStoredFoodLogs);
  const [coachMessages, setCoachMessages] = useState<CoachMessage[]>(getStoredCoachMessages);
  const [dietPlan, setDietPlan] = useState<DietPlan | null>(getStoredDietPlan);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(getStoredWorkoutPlan);
  const [stepRecord, setStepRecord] = useState<DailyStepRecord>(getStoredStepRecord);
  const [waterRecord, setWaterRecord] = useState<DailyWaterRecord>(getStoredWaterRecord);
  const [notifications, setNotifications] = useState<AppNotification[]>(getStoredNotifications);

  // Auto calculate total calories logged today
  const todayCalories = foodLogs.reduce((acc, i) => acc + i.calories, 0);

  // Profile Save
  const handleSaveProfile = (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    saveProfile(newProfile);
  };

  // Water Log Handlers
  const handleAddWater = (amountMl: number) => {
    const updated = addWaterLog(amountMl);
    setWaterRecord(updated);
  };

  const handleDeleteWaterLog = (id: string) => {
    const updated = deleteWaterLog(id);
    setWaterRecord(updated);
  };

  const handleResetWater = () => {
    const updated = resetWaterRecord();
    setWaterRecord(updated);
  };

  const handleUpdateWaterGoal = (newGoalMl: number) => {
    const updatedProfile: UserProfile = { ...userProfile, waterGoalMl: newGoalMl };
    setUserProfile(updatedProfile);
    saveProfile(updatedProfile);
  };

  // Notification Handlers
  const handleUpdateNotificationSettings = (newSettings: MealNotificationSettings) => {
    const updatedProfile: UserProfile = { ...userProfile, notificationSettings: newSettings };
    setUserProfile(updatedProfile);
    saveProfile(updatedProfile);
  };

  const handleMarkNotificationAsRead = (id: string) => {
    const updated = markNotificationAsRead(id);
    setNotifications(updated);
  };

  const handleClearAllNotifications = () => {
    const updated = clearAllNotifications();
    setNotifications(updated);
  };

  const handleTriggerNotification = (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => {
    const updated = addNotification(notif);
    setNotifications(updated);
  };

  // Food Log Handlers
  const handleAddMeal = (newMeal: LoggedFoodItem) => {
    const updated = addFoodLog(newMeal);
    setFoodLogs(updated);
  };

  const handleDeleteMeal = (id: string) => {
    const updated = deleteFoodLog(id);
    setFoodLogs(updated);
  };

  // Step Record Update
  const handleUpdateStepRecord = (newRecord: DailyStepRecord) => {
    setStepRecord(newRecord);
    saveStepRecord(newRecord);
  };

  const handleLogWorkoutActivity = (title: string, caloriesBurned: number) => {
    const updated: DailyStepRecord = {
      ...stepRecord,
      caloriesBurned: stepRecord.caloriesBurned + caloriesBurned,
      activeMinutes: stepRecord.activeMinutes + 20,
      history: [
        {
          id: `workout_${Date.now()}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          stepsAdded: 0,
          caloriesBurned: caloriesBurned,
          activityType: title,
        },
        ...stepRecord.history,
      ],
    };
    setStepRecord(updated);
    saveStepRecord(updated);
  };

  // Coach Chat Messaging
  const handleSendCoachMessage = async (userText: string) => {
    const userMsg: CoachMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toISOString(),
    };

    const updatedWithUser = [...coachMessages, userMsg];
    setCoachMessages(updatedWithUser);
    saveCoachMessages(updatedWithUser);

    try {
      const response = await fetch('/api/coach-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: updatedWithUser,
          userProfile,
          todaySummary: {
            caloriesConsumed: todayCalories,
            caloriesGoal: userProfile.dailyCalorieGoal,
            stepsCount: stepRecord.steps,
            stepsGoal: userProfile.dailyStepGoal,
          },
        }),
      });

      const data = await response.json();

      if (data.success && data.response) {
        const coachMsg: CoachMessage = {
          id: `coach_${Date.now()}`,
          sender: 'coach',
          text: data.response.text,
          quickActions: data.response.quickActions || [],
          timestamp: new Date().toISOString(),
        };

        const updatedWithCoach = [...updatedWithUser, coachMsg];
        setCoachMessages(updatedWithCoach);
        saveCoachMessages(updatedWithCoach);
      }
    } catch (err) {
      console.error('Failed to communicate with coach API:', err);
      const fallbackMsg: CoachMessage = {
        id: `coach_err_${Date.now()}`,
        sender: 'coach',
        text: 'I am temporarily having trouble connecting to my knowledge base. Please try again in a moment!',
        timestamp: new Date().toISOString(),
      };
      setCoachMessages((prev) => [...prev, fallbackMsg]);
    }
  };

  // Diet Plan Generation
  const handleGenerateDietPlan = async () => {
    try {
      const response = await fetch('/api/generate-diet-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userProfile }),
      });

      const data = await response.json();
      if (data.success && data.dietPlan) {
        const fullPlan: DietPlan = {
          id: `diet_${Date.now()}`,
          createdAt: new Date().toISOString(),
          goal: userProfile.goal,
          dietType: userProfile.dietType,
          targetCalories: userProfile.dailyCalorieGoal,
          overview: data.dietPlan.overview,
          weeklyDays: data.dietPlan.weeklyDays,
        };

        setDietPlan(fullPlan);
        saveDietPlan(fullPlan);
      }
    } catch (err) {
      console.error('Failed to generate diet plan:', err);
    }
  };

  // Workout Plan Generation
  const handleGenerateWorkoutPlan = async () => {
    try {
      const response = await fetch('/api/generate-workout-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userProfile }),
      });

      const data = await response.json();
      if (data.success && data.workoutPlan) {
        const fullPlan: WorkoutPlan = {
          id: `workout_${Date.now()}`,
          createdAt: new Date().toISOString(),
          fitnessGoal: userProfile.goal,
          experienceLevel: userProfile.activityLevel,
          overview: data.workoutPlan.overview,
          weeklyDays: data.workoutPlan.weeklyDays,
        };

        setWorkoutPlan(fullPlan);
        saveWorkoutPlan(fullPlan);
      }
    } catch (err) {
      console.error('Failed to generate workout plan:', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Navbar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userProfile={userProfile}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        todayCalories={todayCalories}
        todaySteps={stepRecord.steps}
        todayWaterMl={waterRecord.totalWaterMl}
        notifications={notifications}
        onUpdateNotificationSettings={handleUpdateNotificationSettings}
        onMarkNotificationAsRead={handleMarkNotificationAsRead}
        onClearAllNotifications={handleClearAllNotifications}
        onTriggerNotification={handleTriggerNotification}
      />

      {/* Main Container View Switcher */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            userProfile={userProfile}
            foodLogs={foodLogs}
            stepRecord={stepRecord}
            waterRecord={waterRecord}
            onDeleteLog={handleDeleteMeal}
            onNavigateScanner={() => setActiveTab('scanner')}
            onNavigateCoach={() => setActiveTab('coach')}
            onNavigateSteps={() => setActiveTab('steps')}
            onNavigatePlans={() => setActiveTab('plans')}
            onAddManualMeal={handleAddMeal}
            onAddWater={handleAddWater}
            onDeleteWaterLog={handleDeleteWaterLog}
            onResetWater={handleResetWater}
            onUpdateWaterGoal={handleUpdateWaterGoal}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {activeTab === 'scanner' && (
          <PhotoFoodScanner
            onAddMeal={handleAddMeal}
            onNavigateCoach={() => setActiveTab('coach')}
          />
        )}

        {activeTab === 'coach' && (
          <HealthCoach
            messages={coachMessages}
            onSendMessage={handleSendCoachMessage}
            userProfile={userProfile}
            foodLogs={foodLogs}
            stepRecord={stepRecord}
          />
        )}

        {activeTab === 'plans' && (
          <DietWorkoutPlans
            userProfile={userProfile}
            dietPlan={dietPlan}
            workoutPlan={workoutPlan}
            onGenerateDietPlan={handleGenerateDietPlan}
            onGenerateWorkoutPlan={handleGenerateWorkoutPlan}
            onLogWorkoutActivity={handleLogWorkoutActivity}
          />
        )}

        {activeTab === 'steps' && (
          <StepTracker
            stepRecord={stepRecord}
            onUpdateStepRecord={handleUpdateStepRecord}
            userProfile={userProfile}
          />
        )}

        {activeTab === 'library' && (
          <FoodLibrary
            userProfile={userProfile}
            onAddMeal={handleAddMeal}
            onSaveProfile={handleSaveProfile}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 mt-12">
        <p>NutriVision AI — Intelligent Photo Nutrition, Daily Calories, Water Tracker, AI Coach & Pedometer</p>
      </footer>

      {/* Profile Edit Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={userProfile}
        onSaveProfile={handleSaveProfile}
      />

      {/* Email & Phone Login Verification Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        userProfile={userProfile}
        onSaveProfile={handleSaveProfile}
      />
    </div>
  );
}
