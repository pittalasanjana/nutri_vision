import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react';
import { CoachMessage, UserProfile, LoggedFoodItem, DailyStepRecord } from '../types';

interface HealthCoachProps {
  messages: CoachMessage[];
  onSendMessage: (text: string) => Promise<void>;
  userProfile: UserProfile;
  foodLogs: LoggedFoodItem[];
  stepRecord: DailyStepRecord;
}

const DEFAULT_QUICK_PROMPTS = [
  'What should I eat for dinner with my remaining calories?',
  'Explain the pros & clauses of avocados and olive oil.',
  'How can I boost my daily step count effectively?',
  'Give me 3 high-protein snack ideas for weight loss.',
];

export const HealthCoach: React.FC<HealthCoachProps> = ({
  messages,
  onSendMessage,
  userProfile,
  foodLogs,
  stepRecord,
}) => {
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSending]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isSending) return;

    setInputText('');
    setIsSending(true);

    try {
      await onSendMessage(query);
    } catch (err) {
      console.error('Error in coach message:', err);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Calculate current context stats
  const consumedCalories = foodLogs.reduce((acc, i) => acc + i.calories, 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Banner */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <Bot className="w-3.5 h-3.5 text-emerald-600" />
            <span>AI Personal Health Coach</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Interactive Nutrition & Fitness Assistant
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Ask any question about food nutrition, pros, clauses, macros, or exercise advice tailored to your goals.
          </p>
        </div>

        <div className="hidden sm:block text-right bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs">
          <div className="text-slate-400 font-bold uppercase text-[10px]">Context Active</div>
          <div className="text-emerald-600 font-black mt-0.5">
            {consumedCalories} / {userProfile.dailyCalorieGoal} kcal
          </div>
        </div>
      </div>

      {/* Main Chat Interface Window */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm flex flex-col h-[580px] overflow-hidden">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => {
            const isCoach = msg.sender === 'coach';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[88%] ${isCoach ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                    isCoach
                      ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      : 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                  }`}
                >
                  {isCoach ? <Bot className="w-4 h-4 text-emerald-600" /> : <User className="w-4 h-4 text-indigo-600" />}
                </div>

                {/* Message Bubble */}
                <div className="space-y-2">
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      isCoach
                        ? 'bg-slate-50 border border-slate-200 text-slate-800 font-medium rounded-tl-sm'
                        : 'bg-emerald-500 text-white font-bold rounded-tr-sm shadow-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>

                  {/* Quick Action Chips from Coach */}
                  {isCoach && msg.quickActions && msg.quickActions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.quickActions.map((action, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(action)}
                          className="text-[11px] bg-slate-100 hover:bg-emerald-50 text-emerald-800 font-bold px-2.5 py-1 rounded-xl border border-slate-200 transition-colors text-left cursor-pointer"
                        >
                          💬 {action}
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="text-[10px] text-slate-400 px-1 font-semibold">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })}

          {isSending && (
            <div className="flex gap-3 mr-auto max-w-[80%]">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-xs text-slate-500 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
                <span className="ml-1 font-bold text-slate-600">NutriCoach is thinking...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts Bar */}
        <div className="p-3 bg-slate-50/80 border-t border-slate-200 overflow-x-auto">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-bold whitespace-nowrap text-[11px] uppercase tracking-wider">
              Suggestions:
            </span>
            {DEFAULT_QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                disabled={isSending}
                className="whitespace-nowrap bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-semibold px-3 py-1 rounded-full border border-slate-200 text-[11px] transition-colors cursor-pointer shadow-sm"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-slate-200">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 focus-within:border-emerald-500 transition-colors">
            <textarea
              id="coach-chat-input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask AI Coach about meal benefits, clauses, workout tips, or calories..."
              rows={1}
              className="flex-1 bg-transparent text-xs sm:text-sm text-slate-900 font-medium placeholder-slate-400 focus:outline-none resize-none"
            />

            <button
              id="send-coach-chat-btn"
              onClick={() => handleSend()}
              disabled={!inputText.trim() || isSending}
              className="p-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white transition-all cursor-pointer flex-shrink-0 shadow-sm"
            >
              <Send className="w-4 h-4 fill-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
