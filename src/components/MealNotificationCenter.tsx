import React, { useState, useEffect } from 'react';
import {
  Bell,
  Clock,
  Check,
  X,
  Volume2,
  VolumeX,
  Sparkles,
  Utensils,
  Droplets,
  Settings,
  Trash2,
  AlertCircle,
  Play,
  CheckCircle2,
} from 'lucide-react';
import { AppNotification, MealNotificationSettings, UserProfile } from '../types';

interface MealNotificationCenterProps {
  notifications: AppNotification[];
  userProfile: UserProfile;
  onUpdateSettings: (newSettings: MealNotificationSettings) => void;
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
  onTriggerNotification: (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
}

export const MealNotificationCenter: React.FC<MealNotificationCenterProps> = ({
  notifications,
  userProfile,
  onUpdateSettings,
  onMarkAsRead,
  onClearAll,
  onTriggerNotification,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'alerts' | 'schedule'>('alerts');
  const [toastAlert, setToastAlert] = useState<AppNotification | null>(null);

  const settings: MealNotificationSettings = userProfile.notificationSettings || {
    enabled: true,
    breakfastTime: '08:30',
    lunchTime: '13:00',
    dinnerTime: '19:30',
    snackTime: '16:00',
    waterReminderIntervalHours: 2,
    soundEnabled: true,
  };

  const [formSettings, setFormSettings] = useState<MealNotificationSettings>(settings);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Background On-Time Meal Notification Interval Check
  useEffect(() => {
    if (!settings.enabled) return;

    const checkInterval = setInterval(() => {
      const now = new Date();
      const currentHours = String(now.getHours()).padStart(2, '0');
      const currentMinutes = String(now.getMinutes()).padStart(2, '0');
      const currentTimeStr = `${currentHours}:${currentMinutes}`;

      // Check Meal Times
      if (currentTimeStr === settings.breakfastTime) {
        triggerMealAlert('breakfast', '🍳 Breakfast Time!', "It's time for your morning meal! Start your day with high protein and clean whole foods.");
      } else if (currentTimeStr === settings.lunchTime) {
        triggerMealAlert('lunch', '🥗 Lunch Time!', "It's 1:00 PM - time for a balanced lunch to sustain afternoon energy!");
      } else if (currentTimeStr === settings.dinnerTime) {
        triggerMealAlert('dinner', '🍲 Dinner Time!', "Time for dinner! Log your meal photo or macros to complete your daily budget.");
      } else if (currentTimeStr === settings.snackTime) {
        triggerMealAlert('snack', '🍎 Afternoon Snack Time!', "Time for a healthy snack! Grab some almonds, fruit, or Greek yogurt.");
      }
    }, 45000); // Check every 45 seconds

    return () => clearInterval(checkInterval);
  }, [settings]);

  const triggerMealAlert = (category: any, title: string, message: string) => {
    const notifData = {
      title,
      message,
      type: 'meal' as const,
      mealCategory: category,
    };
    onTriggerNotification(notifData);

    const tempNotif: AppNotification = {
      ...notifData,
      id: `toast_${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setToastAlert(tempNotif);

    // Play subtle audio chime if enabled
    if (settings.soundEnabled) {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.3); // A5
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      } catch (e) {
        console.log('Audio playback prevented by browser policy');
      }
    }

    // Auto dismiss toast after 6s
    setTimeout(() => {
      setToastAlert(null);
    }, 6000);
  };

  const handleTestNotification = () => {
    const categories = ['breakfast', 'lunch', 'dinner', 'snack'];
    const randomCat = categories[Math.floor(Math.random() * categories.length)];
    triggerMealAlert(
      randomCat,
      `⏰ On-Time ${randomCat.toUpperCase()} Reminder!`,
      `This is a test on-time notification. Your ${randomCat} schedule is currently set for ${
        (formSettings as any)[`${randomCat}Time`] || 'scheduled time'
      }.`
    );
  };

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formSettings);
    setToastAlert({
      id: `toast_${Date.now()}`,
      title: '✅ Schedule Updated!',
      message: 'On-time meal notification schedule saved successfully.',
      timestamp: new Date().toISOString(),
      type: 'meal',
      read: true,
    });
    setTimeout(() => setToastAlert(null), 3500);
  };

  return (
    <div className="relative inline-block">
      {/* Toast Alert Popover Banner */}
      {toastAlert && (
        <div className="fixed top-20 right-4 z-50 max-w-sm w-full bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-emerald-500/40 flex items-start gap-3 animate-bounce">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center flex-shrink-0 text-white font-black">
            <Utensils className="w-5 h-5" />
          </div>
          <div className="flex-1 space-y-0.5 text-xs">
            <div className="font-extrabold text-sm text-emerald-400">{toastAlert.title}</div>
            <p className="text-slate-200 leading-snug">{toastAlert.message}</p>
          </div>
          <button
            onClick={() => setToastAlert(null)}
            className="text-slate-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header Notification Bell Button */}
      <button
        id="notification-bell-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer border border-slate-200"
        title="Meal & Water Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-white font-black text-[10px] flex items-center justify-center border-2 border-white animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown / Drawer Modal */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-slate-200 rounded-3xl shadow-2xl z-50 overflow-hidden text-slate-900 animate-in fade-in zoom-in-95 duration-150">
          {/* Header */}
          <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-900">Meal & Hydration Reminders</h3>
                <p className="text-[10px] text-slate-500 font-semibold">On-time notifications scheduler</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-600 p-1.5 rounded-xl hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tab Switcher */}
          <div className="flex border-b border-slate-200 text-xs font-bold text-slate-600 bg-slate-50/50">
            <button
              onClick={() => setActiveTab('alerts')}
              className={`flex-1 py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                activeTab === 'alerts'
                  ? 'border-emerald-500 text-emerald-700 font-extrabold bg-white'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              <span>Recent Alerts</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 text-[10px]">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`flex-1 py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                activeTab === 'schedule'
                  ? 'border-emerald-500 text-emerald-700 font-extrabold bg-white'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Meal Schedule</span>
            </button>
          </div>

          {/* TAB 1: ALERTS LIST */}
          {activeTab === 'alerts' && (
            <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-500">Alert History</span>
                {notifications.length > 0 && (
                  <button
                    onClick={onClearAll}
                    className="text-slate-400 hover:text-rose-600 flex items-center gap-1 font-semibold"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear All</span>
                  </button>
                )}
              </div>

              {notifications.length === 0 ? (
                <div className="text-center py-8 space-y-2">
                  <Bell className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-xs font-bold text-slate-700">No recent notifications</p>
                  <p className="text-[11px] text-slate-400">Meal reminders will trigger here automatically on time!</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => onMarkAsRead(notif.id)}
                      className={`p-3 rounded-2xl border text-xs space-y-1 transition-all cursor-pointer ${
                        notif.read
                          ? 'bg-slate-50 border-slate-200 opacity-75'
                          : 'bg-emerald-50/80 border-emerald-200 shadow-xs'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-slate-900">{notif.title}</span>
                        <span className="text-[10px] text-slate-400 font-semibold">
                          {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-slate-600 font-medium leading-tight">{notif.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MEAL NOTIFICATION SCHEDULE SETTINGS */}
          {activeTab === 'schedule' && (
            <form onSubmit={handleSaveSchedule} className="p-4 space-y-4 text-xs">
              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <div>
                  <div className="font-extrabold text-slate-900">Enable On-Time Meal Alerts</div>
                  <div className="text-[10px] text-slate-500 font-medium">Automatic reminders for your daily schedule</div>
                </div>
                <input
                  type="checkbox"
                  checked={formSettings.enabled}
                  onChange={(e) => setFormSettings({ ...formSettings, enabled: e.target.checked })}
                  className="w-5 h-5 accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Meal Times Inputs */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-700 uppercase text-[10px] tracking-wider">Scheduled Meal Times</h4>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">🍳 Breakfast</label>
                    <input
                      type="time"
                      value={formSettings.breakfastTime}
                      onChange={(e) => setFormSettings({ ...formSettings, breakfastTime: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-900"
                    />
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">🥗 Lunch</label>
                    <input
                      type="time"
                      value={formSettings.lunchTime}
                      onChange={(e) => setFormSettings({ ...formSettings, lunchTime: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-900"
                    />
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">🍲 Dinner</label>
                    <input
                      type="time"
                      value={formSettings.dinnerTime}
                      onChange={(e) => setFormSettings({ ...formSettings, dinnerTime: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-900"
                    />
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">🍎 Snack</label>
                    <input
                      type="time"
                      value={formSettings.snackTime}
                      onChange={(e) => setFormSettings({ ...formSettings, snackTime: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* Water Reminder Frequency */}
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-1">
                <label className="block font-bold text-slate-800">💧 Water Reminder Interval</label>
                <select
                  value={formSettings.waterReminderIntervalHours}
                  onChange={(e) => setFormSettings({ ...formSettings, waterReminderIntervalHours: parseInt(e.target.value) })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 font-semibold text-slate-900"
                >
                  <option value={1}>Every 1 Hour</option>
                  <option value={2}>Every 2 Hours (Recommended)</option>
                  <option value={3}>Every 3 Hours</option>
                  <option value={4}>Every 4 Hours</option>
                </select>
              </div>

              {/* Sound Toggle */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-700">
                  {formSettings.soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
                  <span>Audio Alert Tone</span>
                </div>
                <input
                  type="checkbox"
                  checked={formSettings.soundEnabled}
                  onChange={(e) => setFormSettings({ ...formSettings, soundEnabled: e.target.checked })}
                  className="w-4 h-4 accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={handleTestNotification}
                  className="py-2.5 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold border border-indigo-200 flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Test Now</span>
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold cursor-pointer shadow-sm"
                >
                  Save Schedule
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
