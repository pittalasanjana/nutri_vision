import React, { useState } from 'react';
import {
  Play,
  Flame,
  Clock,
  Eye,
  Sparkles,
  Heart,
  CheckCircle2,
  X,
  Filter,
  ArrowUpDown,
  Zap,
  Award,
  Video,
  Smile,
  Dumbbell,
  Search,
} from 'lucide-react';

export interface WorkoutVideo {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  viewsStr: string;
  viewsCount: number; // for sorting
  durationMinutes: number;
  caloriesBurned: number;
  category: 'cheerup' | 'hiit' | 'strength' | 'yoga' | 'dance';
  categoryLabel: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnailUrl: string;
  description: string;
  benefits: string[];
}

const RECOMMENDED_WORKOUT_VIDEOS: WorkoutVideo[] = [
  {
    id: 'vid_1',
    youtubeId: 'gC_L9qAHVJ8',
    title: '15 Min Happy Dance Workout — Cheer Up & High Energy',
    channel: 'Pamela Reif',
    viewsStr: '48.2 Million views',
    viewsCount: 48200000,
    durationMinutes: 15,
    caloriesBurned: 180,
    category: 'cheerup',
    categoryLabel: '🎉 Cheer Up & Mood Boost',
    difficulty: 'Beginner',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    description: 'An uplifting, non-stop happy music dance workout designed to release endorphins, relieve stress, and elevate your mood in just 15 minutes!',
    benefits: ['Elevates serotonin & endorphins', 'Fun zero-equipment cardio', 'Perfect morning energy booster'],
  },
  {
    id: 'vid_2',
    youtubeId: '2MoGxae-zyo',
    title: '10 Min Intense Abs & Core Shred (No Equipment)',
    channel: 'Chloe Ting',
    viewsStr: '52.7 Million views',
    viewsCount: 52700000,
    durationMinutes: 10,
    caloriesBurned: 120,
    category: 'hiit',
    categoryLabel: '🔥 Core & Abs',
    difficulty: 'Intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    description: 'Target all sections of your abdominal wall with quick, highly effective bodyweight movements. Viral routine with over 50M views!',
    benefits: ['Strengthens core stability', 'Promotes abdominal definition', 'Quick 10-minute session'],
  },
  {
    id: 'vid_3',
    youtubeId: 'ml6cT4AZdqI',
    title: '20 Min Full Body Fat Burn HIIT Workout',
    channel: 'MadFit',
    viewsStr: '34.5 Million views',
    viewsCount: 34500000,
    durationMinutes: 20,
    caloriesBurned: 240,
    category: 'hiit',
    categoryLabel: '🔥 Full Body HIIT',
    difficulty: 'Intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    description: 'Full body calorie burner targeting legs, arms, and core with interval timing. High energy instruction and upbeat music playlist.',
    benefits: ['Accelerates EPOC metabolic burn', 'Improves cardiovascular endurance', 'No equipment needed'],
  },
  {
    id: 'vid_4',
    youtubeId: 'v7AYKMP6rOE',
    title: '15 Min Morning Positive Energy Yoga Flow & Gentle Stretch',
    channel: 'Boho Beautiful Yoga',
    viewsStr: '19.8 Million views',
    viewsCount: 19800000,
    durationMinutes: 15,
    caloriesBurned: 95,
    category: 'yoga',
    categoryLabel: '🧘 Yoga & Stretch',
    difficulty: 'Beginner',
    thumbnailUrl: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80',
    description: 'Gentle spinal mobilization, hip opening, and mindful breathing to wake up your body, boost gratitude, and start your day smiling.',
    benefits: ['Relieves stiffness & tightness', 'Lowers cortisol stress levels', 'Enhances mental focus'],
  },
  {
    id: 'vid_5',
    youtubeId: 'q2NZ4L3S33Y',
    title: '25 Min Sweat & Cheer Dance Cardio Party',
    channel: 'The Fitness Marshall',
    viewsStr: '29.1 Million views',
    viewsCount: 29100000,
    durationMinutes: 25,
    caloriesBurned: 290,
    category: 'dance',
    categoryLabel: '💃 Dance Cardio Party',
    difficulty: 'Beginner',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=800&q=80',
    description: 'Hilarious, incredibly fun pop music dance routines that make working out feel like a main stage dance party with friends!',
    benefits: ['Burns up to 300 kcal', 'Pure mood elevation', 'Improves coordination'],
  },
  {
    id: 'vid_6',
    youtubeId: 'IQ67JgR32-U',
    title: '25 Min Dumbbell Lower Body & Glutes Toning',
    channel: 'Growingannanas',
    viewsStr: '16.4 Million views',
    viewsCount: 16400000,
    durationMinutes: 25,
    caloriesBurned: 260,
    category: 'strength',
    categoryLabel: '💪 Muscle & Strength',
    difficulty: 'Advanced',
    thumbnailUrl: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&w=800&q=80',
    description: 'Focused resistance training session using dumbbells or water bottles to tone hamstrings, quads, and gluteal muscles effectively.',
    benefits: ['Builds lean muscle mass', 'Boosts resting metabolic rate', 'Strengthens joint stability'],
  },
];

interface WorkoutVideoHubProps {
  onLogWorkoutActivity?: (title: string, caloriesBurned: number) => void;
}

export const WorkoutVideoHub: React.FC<WorkoutVideoHubProps> = ({ onLogWorkoutActivity }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'views' | 'duration' | 'calories'>('views');
  const [selectedVideo, setSelectedVideo] = useState<WorkoutVideo | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [completedSuccessMsg, setCompletedSuccessMsg] = useState<string | null>(null);

  // Filtering & Sorting logic
  let filteredVideos = RECOMMENDED_WORKOUT_VIDEOS.filter((vid) => {
    const matchesCat = selectedCategory === 'all' || vid.category === selectedCategory;
    const matchesSearch =
      vid.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vid.channel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (sortBy === 'views') {
    filteredVideos.sort((a, b) => b.viewsCount - a.viewsCount);
  } else if (sortBy === 'duration') {
    filteredVideos.sort((a, b) => a.durationMinutes - b.durationMinutes);
  } else if (sortBy === 'calories') {
    filteredVideos.sort((a, b) => b.caloriesBurned - a.caloriesBurned);
  }

  const handleMarkCompleted = (vid: WorkoutVideo) => {
    if (onLogWorkoutActivity) {
      onLogWorkoutActivity(vid.title, vid.caloriesBurned);
    }
    setCompletedSuccessMsg(`🎉 Outstanding! ${vid.caloriesBurned} kcal logged for finishing "${vid.title}"!`);
    setTimeout(() => setCompletedSuccessMsg(null), 4000);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 relative z-10">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 border border-rose-200 text-rose-900 text-xs font-bold">
            <Video className="w-3.5 h-3.5 text-rose-600" />
            <span>YouTube Highest-Viewed Recommended Workouts</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Cheer Up & Workout Video Recommendations</span>
            <Smile className="w-6 h-6 text-amber-500" />
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Hand-picked viral YouTube workout videos with tens of millions of views. Follow along directly to cheer up, burn calories, and boost your mood!
          </p>
        </div>
      </div>

      {completedSuccessMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs rounded-2xl flex items-center gap-2 animate-bounce">
          <Award className="w-4 h-4 text-emerald-600" />
          <span>{completedSuccessMsg}</span>
        </div>
      )}

      {/* Filter, Search & Sort Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-xs">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {[
            { id: 'all', label: 'All Routines' },
            { id: 'cheerup', label: '🎉 Cheer Up & Mood' },
            { id: 'hiit', label: '🔥 Full Body HIIT' },
            { id: 'dance', label: '💃 Dance Party' },
            { id: 'yoga', label: '🧘 Yoga & Stretch' },
            { id: 'strength', label: '💪 Strength & Toning' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`py-1.5 px-3 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-rose-500 text-white shadow-2xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort Selector & Search */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-44">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="Search video..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-8 pr-2.5 py-1.5 font-medium text-slate-900 focus:outline-none focus:border-rose-500"
            />
          </div>

          <div className="flex items-center gap-1 font-bold text-slate-700 bg-white border border-slate-200 rounded-xl px-2.5 py-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent font-bold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="views">Most Viewed (YouTube)</option>
              <option value="duration">Shortest Time</option>
              <option value="calories">Highest Calorie Burn</option>
            </select>
          </div>
        </div>
      </div>

      {/* Video Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredVideos.map((video) => (
          <div
            key={video.id}
            className="bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between group"
          >
            {/* Video Thumbnail & Play Overlay */}
            <div
              onClick={() => setSelectedVideo(video)}
              className="relative h-44 overflow-hidden cursor-pointer"
            >
              <img
                src={video.thumbnailUrl}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </div>
              </div>

              {/* View Count Badge */}
              <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1">
                <Eye className="w-3 h-3 text-amber-400" />
                <span>{video.viewsStr}</span>
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1">
                <Clock className="w-3 h-3 text-rose-400" />
                <span>{video.durationMinutes} min</span>
              </div>
            </div>

            {/* Video Content Description */}
            <div className="p-4 space-y-2 flex-1 flex flex-col justify-between text-xs">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-extrabold text-rose-600">{video.categoryLabel}</span>
                  <span className="font-bold text-slate-400">{video.channel}</span>
                </div>
                <h3
                  onClick={() => setSelectedVideo(video)}
                  className="font-extrabold text-slate-900 line-clamp-2 hover:text-rose-600 cursor-pointer"
                >
                  {video.title}
                </h3>
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-600 font-extrabold">
                  <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>~{video.caloriesBurned} kcal</span>
                </div>

                <button
                  onClick={() => setSelectedVideo(video)}
                  className="py-1.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3 fill-white" />
                  <span>Watch & Start</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Embedded YouTube Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-3xl w-full shadow-2xl space-y-5 relative my-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1 text-rose-600 font-extrabold text-xs">
                  <Video className="w-4 h-4" />
                  <span>{selectedVideo.channel} • {selectedVideo.viewsStr}</span>
                </div>
                <h2 className="text-lg font-black text-slate-900">{selectedVideo.title}</h2>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="text-slate-400 hover:text-slate-600 p-2 rounded-xl hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Embedded YouTube Player */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Workout Details & Mark Completed */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
              <p className="text-slate-700 leading-relaxed font-medium">{selectedVideo.description}</p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <div className="flex items-center gap-4 text-slate-800 font-bold">
                  <span className="flex items-center gap-1 text-amber-600">
                    <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                    <span>Burn: {selectedVideo.caloriesBurned} kcal</span>
                  </span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Clock className="w-4 h-4" />
                    <span>Duration: {selectedVideo.durationMinutes} min</span>
                  </span>
                </div>

                <button
                  onClick={() => {
                    handleMarkCompleted(selectedVideo);
                    setSelectedVideo(null);
                  }}
                  className="py-2.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold flex items-center gap-2 shadow-md cursor-pointer transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark Completed & Log {selectedVideo.caloriesBurned} kcal</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
