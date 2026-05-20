/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, Smartphone, Code, Moon, Sun, GraduationCap, Github, CloudLightning,
  Flame, Award, Trophy, Info, Database, Compass, CheckCircle2, AlertOctagon, HelpCircle,
  Palette
} from 'lucide-react';
import { initialQuestions, mockCategories, mockBadges } from './data/mockQuizzes';
import { Question, UserState, Badge } from './types';
import PhoneSimulator from './components/PhoneSimulator';
import AdminPortal from './components/AdminPortal';

export default function App() {
  // Global mutable state of educational questions
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  
  // Custom dark mood setting for dynamic atmospheric custom vibes
  const [darkMood, setDarkMood] = useState<'midnight' | 'cyberpunk' | 'obsidian' | 'forest' | 'sunset' | 'light'>('midnight');
  
  const MOODS = [
    { id: 'midnight', bg: 'bg-[#050510]', text: 'text-white', aura: 'radial-gradient(circle at 20% 30%, #1e1b4b 0%, transparent 60%), radial-gradient(circle at 80% 70%, #312e81 0%, transparent 60%), radial-gradient(circle at 50% 50%, #070615 0%, #03030b 100%)', isDark: true },
    { id: 'cyberpunk', bg: 'bg-[#000000]', text: 'text-cyan-300', aura: 'radial-gradient(circle at 10% 25%, rgba(236,72,153,0.18) 0%, transparent 55%), radial-gradient(circle at 90% 75%, rgba(6,182,212,0.18) 0%, transparent 55%), #000000', isDark: true },
    { id: 'obsidian', bg: 'bg-[#0c0c0f]', text: 'text-amber-100', aura: 'radial-gradient(circle at 20% 35%, rgba(245,158,11,0.12) 0%, transparent 60%), radial-gradient(circle at 80% 65%, rgba(120,113,108,0.18) 0%, transparent 60%), #0c0c0f', isDark: true },
    { id: 'forest', bg: 'bg-[#020b07]', text: 'text-emerald-100', aura: 'radial-gradient(circle at 15% 20%, rgba(16,185,129,0.15) 0%, transparent 60%), radial-gradient(circle at 85% 80%, rgba(4,120,87,0.15) 0%, transparent 60%), #020b07', isDark: true },
    { id: 'sunset', bg: 'bg-[#0a0209]', text: 'text-rose-100', aura: 'radial-gradient(circle at 25% 15%, rgba(219,39,119,0.18) 0%, transparent 60%), radial-gradient(circle at 75% 85%, rgba(245,158,11,0.12) 0%, transparent 60%), #0a0209', isDark: true },
    { id: 'light', bg: 'bg-[#f8fafc]', text: 'text-slate-900', aura: 'radial-gradient(circle at 30% 20%, rgba(99,102,241,0.08) 0%, transparent 55%), radial-gradient(circle at 70% 80%, rgba(168,85,247,0.06) 0%, transparent 55%), #f8fafc', isDark: false }
  ];

  const currentMood = MOODS.find(m => m.id === darkMood) || MOODS[0];
  
  // Responsive Tab Toggle purely for smaller viewport dimensions
  const [desktopViewMode, setDesktopViewMode] = useState<'both' | 'phone' | 'admin'>('both');

  // Interactive User profile states
  const [userState, setUserState] = useState<UserState>({
    name: 'Asad Hussain',
    language: 'en',
    streak: 3,
    xp: 220,
    coins: 75,
    level: 2,
    unlockedBadges: ['badge-novice'],
    lastActive: new Date().toISOString(),
    completedQuizzesCount: 1
  });

  // Dynamic badges tracking state
  const [badges, setBadges] = useState<Badge[]>(
    mockBadges.map(b => ({
      ...b,
      unlocked: userState.unlockedBadges.includes(b.id)
    }))
  );

  // CRUD operation: Append Question
  const handleAddQuestion = (newQuestion: Question) => {
    setQuestions(prev => [newQuestion, ...prev]);
  };

  // CRUD operation: Update Question details
  const handleUpdateQuestion = (updatedQuestion: Question) => {
    setQuestions(prev => prev.map(q => q.id === updatedQuestion.id ? updatedQuestion : q));
  };

  // CRUD operation: Remove Question details
  const handleDeleteQuestion = (id: string) => {
    if (confirm("Are you sure you want to delete this class question from the active study bank?")) {
      setQuestions(prev => prev.filter(q => q.id !== id));
    }
  };

  // Gamification: Unlock Badge and award bonus coins
  const handleUnlockBadge = (id: string) => {
    setBadges(prev => {
      const isAlready = prev.find(b => b.id === id)?.unlocked;
      if (isAlready) return prev;

      // Update user state helper
      setUserState(u => ({
        ...u,
        unlockedBadges: [...u.unlockedBadges, id],
        coins: u.coins + 50, // Coin reward bonus
        xp: u.xp + 100 // XP reward bonus
      }));

      return prev.map(b => b.id === id ? { ...b, unlocked: true } : b);
    });
  };

  const handleUpdateUserState = (update: Partial<UserState>) => {
    setUserState(prev => ({ ...prev, ...update }));
  };

  return (
    <div className={`min-h-screen ${currentMood.bg} ${currentMood.text} flex flex-col relative overflow-x-hidden transition-all duration-700 selection:bg-indigo-500/30 selection:text-indigo-200`}>
      
      {/* Dynamic atmospheric radial glow backdrop */}
      <div className="atmosphere animate-pulse-slow" style={{ background: currentMood.aura }}></div>

      {/* Main App Navigation Header inside glass-panel container */}
      <header className={`mx-4 my-4 md:mx-6 md:my-5 rounded-3xl border ${currentMood.isDark ? 'border-white/10 bg-white/5' : 'border-slate-250 bg-white/85 shadow-md shadow-slate-100'} backdrop-blur-xl sticky top-4 z-40 shadow-xl transition-all duration-300`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xl font-bold text-white shadow-lg shadow-indigo-500/20">
              AI
            </div>
            <div>
              <h1 className={`text-xl md:text-2xl font-extrabold tracking-tight ${currentMood.isDark ? 'text-white' : 'text-slate-900'}`}>
                AI Teacher <span className="gradient-text">Quiz</span>
              </h1>
              <span className={`text-[10px] ${currentMood.isDark ? 'text-slate-400' : 'text-slate-500'} block font-semibold leading-none mt-1 uppercase tracking-wider`}>Android & iOS Multilingual Tutor Portal</span>
            </div>
          </div>

          {/* Quick Stats Banner styled with multiple themed customizable options */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-[11px]">
            
            {/* Dynamic Atmosphere / Dark Mood Custom Selector */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border ${currentMood.isDark ? 'bg-white/5 border-white/10 text-slate-350' : 'bg-slate-100 border-slate-200 text-slate-800'}`}>
              <Palette className="w-4 h-4 text-indigo-400 animate-spin-slow" />
              <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">Vibe Mood:</span>
              <select 
                value={darkMood}
                onChange={(e) => setDarkMood(e.target.value as any)}
                className={`bg-transparent text-[11px] font-bold outline-none cursor-pointer pr-1 ${currentMood.isDark ? 'text-slate-100' : 'text-slate-900'}`}
                title="Change Live Atmospheric Aura"
              >
                <option value="midnight" className="bg-[#050510] text-slate-100">🌌 Midnight Nebula</option>
                <option value="cyberpunk" className="bg-[#000000] text-pink-400">⚡ Neon Cyberpunk</option>
                <option value="obsidian" className="bg-[#111115] text-amber-500">🪨 Obsidian Dusk</option>
                <option value="forest" className="bg-[#040e0c] text-emerald-400">🌲 Spruce Moss</option>
                <option value="sunset" className="bg-[#0c040b] text-rose-400">🔮 Cosmic Violet</option>
                <option value="light" className="bg-[#ffffff] text-slate-950">☀️ Alabaster Light</option>
              </select>
            </div>

            <div className={`flex items-center gap-4 ${currentMood.isDark ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'} px-4 py-2 rounded-full border`}>
              <div className="flex flex-col items-end">
                <span className={`text-[8px] ${currentMood.isDark ? 'opacity-60' : 'text-slate-500'} leading-none font-bold uppercase tracking-widest`}>Streak</span>
                <span className="text-xs font-bold text-amber-500">🔥 {userState.streak} DAYS</span>
              </div>
              <div className={`w-px h-6 ${currentMood.isDark ? 'bg-white/10' : 'bg-slate-300'}`}></div>
              <div className="flex flex-col items-end">
                <span className={`text-[8px] ${currentMood.isDark ? 'opacity-60' : 'text-slate-500'} leading-none font-bold uppercase tracking-widest`}>XP</span>
                <span className="text-xs font-bold text-indigo-550">{userState.xp}</span>
              </div>
              <div className={`w-px h-6 ${currentMood.isDark ? 'bg-white/10' : 'bg-slate-300'}`}></div>
              <div className="flex flex-col items-end">
                <span className={`text-[8px] ${currentMood.isDark ? 'opacity-60' : 'text-slate-500'} leading-none font-bold uppercase tracking-widest`}>Coins</span>
                <span className="text-xs font-bold text-emerald-500">🪙 {userState.coins}</span>
              </div>
            </div>

            <div className={`flex items-center gap-1.5 text-[11px] ${currentMood.isDark ? 'text-slate-400' : 'text-slate-600'} font-semibold font-mono`}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>UTC Sync</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col gap-6 z-10 relative">
        
        {/* Mobile View Toggle Switchers */}
        <div className="lg:hidden flex bg-white/5 p-1.5 rounded-2xl border border-white/10 gap-1 text-xs font-semibold select-none">
          <button
            onClick={() => setDesktopViewMode('both')}
            className={`flex-1 py-2 rounded-xl transition-all text-center flex items-center justify-center gap-1 ${desktopViewMode === 'both' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Show Both Views
          </button>
          <button
            onClick={() => setDesktopViewMode('phone')}
            className={`flex-1 py-2 rounded-xl transition-all text-center flex items-center justify-center gap-1 ${desktopViewMode === 'phone' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            <Smartphone className="w-4 h-4" />
            Simulator Only
          </button>
          <button
            onClick={() => setDesktopViewMode('admin')}
            className={`flex-1 py-2 rounded-xl transition-all text-center flex items-center justify-center gap-1 ${desktopViewMode === 'admin' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            <Code className="w-4 h-4" />
            Sandbox Only
          </button>
        </div>

        {/* Dynamic Workspace Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
          
          {/* Interactive Smartphone Simulator Viewport Section */}
          {(desktopViewMode === 'both' || desktopViewMode === 'phone') && (
            <div className="lg:col-span-5 flex flex-col items-center justify-center py-2 h-full">
              <div className="relative group">
                {/* Visual backlighting halo glow for smartphone frame */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-[51px] opacity-15 group-hover:opacity-30 blur-xl transition-all duration-700 pointer-events-none"></div>
                <div className="relative">
                  <PhoneSimulator
                    questions={questions}
                    onAddQuestion={handleAddQuestion}
                    categories={mockCategories}
                    userState={userState}
                    onUpdateUserState={handleUpdateUserState}
                    badges={badges}
                    onUnlockBadge={handleUnlockBadge}
                  />
                </div>
              </div>
              <p className="text-[10px] text-slate-400 mt-3 text-center italic max-w-xs">
                * Real Gemini 3.5 AI endpoints proxy voice tutoring and dynamic quiz creation logic live!
              </p>
            </div>
          )}

          {/* Cloud Admin / Exporters / Guides Section */}
          {(desktopViewMode === 'both' || desktopViewMode === 'admin') && (
            <div className="lg:col-span-7 h-full flex flex-col justify-start">
              <AdminPortal
                questions={questions}
                categories={mockCategories}
                onAddQuestion={handleAddQuestion}
                onUpdateQuestion={handleUpdateQuestion}
                onDeleteQuestion={handleDeleteQuestion}
              />
            </div>
          )}

        </div>

        {/* Feature Highlights bottom informative strip - glass-panel layout style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/10 pt-8 pb-6">
          <div className="glass-panel p-6 space-y-2.5">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-4.5 h-4.5 text-indigo-400 animate-pulse" />
              Adaptive AI Teacher
            </h4>
            <p className="text-xs text-slate-300 leading-normal">
              Uses server-side Gemini 3.5 to formulate step-by-step reasoning in real English, Urdu script, Arabic with diacritics, Spanish or Portuguese.
            </p>
          </div>

          <div className="glass-panel p-6 space-y-2.5">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Database className="w-4.5 h-4.5 text-purple-400" />
              Firebase Database Rules & Schema
            </h4>
            <p className="text-xs text-slate-300 leading-normal">
              Complete Firestore rules secure user profile updates while leaving question banks fully auditable. Reusable blueprints accessible in the admin workspace.
            </p>
          </div>

          <div className="glass-panel p-6 space-y-2.5">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Code className="w-4.5 h-4.5 text-indigo-300" />
              RTL Flutter Mobile App
            </h4>
            <p className="text-xs text-slate-300 leading-normal">
              Source exporters supply a responsive, compilable Dart code containing localized widgets, device localizers and directional auto-reversals.
            </p>
          </div>
        </div>

      </main>

      {/* Footer copyright */}
      <footer className="py-6 border-t border-white/5 bg-black/40 text-center text-[10.5px] text-slate-500 mt-auto">
        <p>© 2026 AI Teacher Quiz Inc. Designed for Global Students, Islamic Learners, and Academic Builders.</p>
      </footer>

    </div>
  );
}
