import React from 'react';
import {
  Camera,
  Bot,
  Calendar,
  Footprints,
  BookOpen,
  LayoutDashboard,
  User,
  Sparkles,
  Flame,
  Droplets,
  LogIn,
  ShieldCheck,
} from 'lucide-react';
import { AppNotification, MealNotificationSettings, UserProfile } from '../types';
import { MealNotificationCenter } from './MealNotificationCenter';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userProfile: UserProfile;
  onOpenProfile: () => void;
  onOpenAuth: () => void;
  todayCalories: number;
  todaySteps: number;
  todayWaterMl: number;
  notifications: AppNotification[];
  onUpdateNotificationSettings: (newSettings: MealNotificationSettings) => void;
  onMarkNotificationAsRead: (id: string) => void;
  onClearAllNotifications: () => void;
  onTriggerNotification: (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  userProfile,
  onOpenProfile,
  onOpenAuth,
  todayCalories,
  todaySteps,
  todayWaterMl,
  notifications,
  onUpdateNotificationSettings,
  onMarkNotificationAsRead,
  onClearAllNotifications,
  onTriggerNotification,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scanner', label: 'Photo Scanner', icon: Camera, highlight: true },
    { id: 'coach', label: 'AI Health Coach', icon: Bot },
    { id: 'plans', label: 'Diet & Workouts', icon: Calendar },
    { id: 'steps', label: 'Step Counter', icon: Footprints },
    { id: 'library', label: 'Food Library', icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveTab('dashboard')}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-black group-hover:scale-105 transition-transform shadow-md shadow-emerald-500/20">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-extrabold text-xl tracking-tight text-slate-900">
                Nutri<span className="text-emerald-600">Vision</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                  AI
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 -mt-1 hidden sm:block">
                Calories, Photo AI & Health Coach
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/25'
                      : item.highlight
                      ? 'text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Quick Stats, Meal Notification Center & Account Login */}
          <div className="flex items-center gap-2.5">
            <div className="hidden xl:flex items-center gap-3 text-xs bg-slate-100 px-3 py-1.5 rounded-2xl border border-slate-200 font-semibold text-slate-700">
              <div className="flex items-center gap-1 text-amber-600">
                <Flame className="w-3.5 h-3.5 fill-amber-500/30 text-amber-500" />
                <span className="font-extrabold text-slate-900">{todayCalories}</span>
                <span className="text-slate-400 font-normal">kcal</span>
              </div>
              <div className="w-px h-3.5 bg-slate-200" />
              <div className="flex items-center gap-1 text-cyan-600">
                <Droplets className="w-3.5 h-3.5 text-cyan-500 fill-cyan-500/30" />
                <span className="font-extrabold text-slate-900">{(todayWaterMl / 1000).toFixed(1)}</span>
                <span className="text-slate-400 font-normal">L water</span>
              </div>
              <div className="w-px h-3.5 bg-slate-200" />
              <div className="flex items-center gap-1 text-emerald-600">
                <Footprints className="w-3.5 h-3.5 text-emerald-500" />
                <span className="font-extrabold text-slate-900">{todaySteps.toLocaleString()}</span>
              </div>
            </div>

            {/* On-Time Meal Notification Center */}
            <MealNotificationCenter
              notifications={notifications}
              userProfile={userProfile}
              onUpdateSettings={onUpdateNotificationSettings}
              onMarkAsRead={onMarkNotificationAsRead}
              onClearAll={onClearAllNotifications}
              onTriggerNotification={onTriggerNotification}
            />

            {/* Login / Auth Button */}
            <button
              id="header-auth-btn"
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 py-1.5 px-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 transition-all cursor-pointer"
              title="Sign in with Email ID & Phone"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="hidden sm:inline">
                {userProfile.isLoggedIn ? 'Account Verified' : 'Login / Register'}
              </span>
            </button>

            {/* Profile Avatar Button */}
            <button
              id="open-profile-btn"
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-slate-800 text-xs font-bold border-2 border-amber-300 transition-all cursor-pointer shadow-sm"
              title="User Profile & Goals"
            >
              <div className="w-6 h-6 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center font-black text-xs">
                {userProfile.name.charAt(0)}
              </div>
              <span className="hidden sm:inline font-bold text-slate-800">
                {userProfile.name.split(' ')[0]}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden flex items-center justify-around bg-white/95 border-t border-slate-200 py-2 px-1 shadow-lg">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-2 py-1 rounded-xl text-[10px] font-bold transition-colors ${
                isActive ? 'text-emerald-600 font-extrabold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-500' : ''}`} />
              <span className="truncate max-w-[60px]">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
