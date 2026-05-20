import React, { useState, useEffect, useRef } from 'react';
import { 
  Moon, Sun, Volume2, Globe, TrendingUp, Award, BookOpen, User, Flame, Compass, 
  ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, Send, RefreshCw, 
  Sparkles, Trophy, Settings, ShieldAlert, Cpu, Check, HelpCircle, GraduationCap, Play,
  VolumeX, Calendar, MessageSquare, AlertTriangle, ArrowRight, UserCheck, Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Question, UserState, QuizCategory, Badge, ChatMessage, LocalizedUIStrings, LANGUAGES } from '../types';
import { localizedUI } from '../data/mockQuizzes';

interface PhoneSimulatorProps {
  questions: Question[];
  onAddQuestion: (q: Question) => void;
  categories: QuizCategory[];
  userState: UserState;
  onUpdateUserState: (update: Partial<UserState>) => void;
  badges: Badge[];
  onUnlockBadge: (badgeId: string) => void;
}

export default function PhoneSimulator({
  questions,
  onAddQuestion,
  categories,
  userState,
  onUpdateUserState,
  badges,
  onUnlockBadge
}: PhoneSimulatorProps) {
  // Mobile UI States
  const [screen, setScreen] = useState<'splash' | 'onboarding' | 'auth' | 'home' | 'categories' | 'quiz' | 'result' | 'ai-teacher' | 'leaderboard' | 'badges' | 'settings' | 'notifications'>('splash');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  
  // Active Quiz State
  const [activeQuizQuestions, setActiveQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userSelectedAnswer, setUserSelectedAnswer] = useState<string>('');
  const [fillAnswer, setFillAnswer] = useState<string>('');
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizTimer, setQuizTimer] = useState<number>(15);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean>(false);
  
  // AI Teacher Explanation States
  const [isExplaining, setIsExplaining] = useState<boolean>(false);
  const [aiExplanation, setAiExplanation] = useState<string>('');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isGeneratingAiQuestion, setIsGeneratingAiQuestion] = useState<boolean>(false);
  
  // Interactive Chat State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Assalamu Alaikum and hello! I am your AI Multilingual Teacher. Tell me, what subject would you like to explore today? General Knowledge, Islamic History, World Politics, or Artificial Intelligence?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [userChatMessage, setUserChatMessage] = useState<string>('');
  const [isChatWaiting, setIsChatWaiting] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<Array<{id: string, title: string, body: string, time: string, read: boolean}>>([
    { id: '1', title: 'Daily Challenge Ready 🌟', body: 'Discover new facts about Quranic science and Prophetic Seerah today.', time: '2h ago', read: false },
    { id: '2', title: 'Weekly Leaderboard Update 🏆', body: 'Sajid remains #1. Boost your XP to climb up!', time: '1d ago', read: true }
  ]);

  // Audio utility helper reference
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Dynamic localization dictionary
  const ui: LocalizedUIStrings = localizedUI[userState.language] || localizedUI['en'];
  const isRTL = userState.language === 'ur' || userState.language === 'ar';

  // Trigger splash auto redirect after timeout
  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => {
        setScreen('onboarding');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  // Handle countdown timer inside active quiz
  useEffect(() => {
    let timerId: NodeJS.Timeout;
    if (screen === 'quiz' && !hasAnswered && quizTimer > 0) {
      timerId = setTimeout(() => {
        setQuizTimer(prev => prev - 1);
      }, 1000);
    } else if (screen === 'quiz' && !hasAnswered && quizTimer === 0) {
      // Auto submit on timeout
      handleAnswerSubmit('');
    }
    return () => clearTimeout(timerId);
  }, [screen, quizTimer, hasAnswered]);

  // Stop talking when switching screens
  useEffect(() => {
    stopSpeaking();
  }, [screen]);

  // Auto verify badge triggers when user state changes
  useEffect(() => {
    badges.forEach(badge => {
      if (!badge.unlocked && userState.xp >= badge.requiredXp) {
        onUnlockBadge(badge.id);
      }
    });

    // Check streak badge
    if (userState.streak >= 3) {
      const streakBadge = badges.find(b => b.id === 'badge-streak');
      if (streakBadge && !streakBadge.unlocked) {
        onUnlockBadge('badge-streak');
      }
    }
  }, [userState.xp, userState.streak]);

  // TTS browser integration
  const speakText = (text: string) => {
    if (!window.speechSynthesis) return;
    
    // Stop ongoing speech
    window.speechSynthesis.cancel();
    setIsSpeaking(true);

    const cleanText = text.replace(/[*#_\\`\-]/g, ' '); // Clean markdown chars before speech
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Attempt to match system dialect
    const voices = window.speechSynthesis.getVoices();
    let selectedVoice = null;
    
    if (userState.language === 'ur') {
      selectedVoice = voices.find(v => v.lang.includes('ur') || v.lang.includes('hi'));
    } else if (userState.language === 'ar') {
      selectedVoice = voices.find(v => v.lang.includes('ar'));
    } else if (userState.language === 'es') {
      selectedVoice = voices.find(v => v.lang.includes('es'));
    } else if (userState.language === 'pt') {
      selectedVoice = voices.find(v => v.lang.includes('pt'));
    }
    
    if (!selectedVoice) {
      selectedVoice = voices.find(v => v.lang.includes('en'));
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    
    utterance.onend = () => {
      setIsSpeaking(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    speechUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  // Launch pre-selected quiz category
  const startCategoryQuiz = (category: QuizCategory, subCategoryName: string | null = null, forceAiGenerated = false) => {
    setSelectedCategory(category);
    setSelectedSubcategory(subCategoryName);
    stopSpeaking();

    if (forceAiGenerated) {
      generateAiQuizQuestion(category.id, subCategoryName || category.subcategories[0]);
      return;
    }

    // Filter available questions for category
    let available = questions.filter(q => q.category === category.id);
    if (subCategoryName) {
      available = available.filter(q => q.subcategory === subCategoryName);
    }

    if (available.length === 0) {
      // Fetch fallback questions globally
      available = questions.slice(0, 3);
    }

    // Dynamic shuffle
    const shuffled = [...available].sort(() => 0.5 - Math.random()).slice(0, 5);
    setActiveQuizQuestions(shuffled);
    setCurrentQuestionIndex(0);
    setQuizScore(0);
    resetQuestionState();
    setScreen('quiz');
  };

  // Generate an AI-powered quiz question on the fly
  const generateAiQuizQuestion = async (catId: string, subcatName: string) => {
    setIsGeneratingAiQuestion(true);
    setScreen('quiz');
    setAiExplanation('');
    
    try {
      const response = await fetch('/api/gemini/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: catId,
          subcategory: subcatName,
          language: userState.language
        })
      });
      const data = await response.json();
      if (data.success && data.question) {
        setActiveQuizQuestions([data.question]);
        setCurrentQuestionIndex(0);
        setQuizScore(0);
        resetQuestionState();
      } else {
        // Fallback
        startCategoryQuiz(categories.find(c => c.id === catId)!, subcatName, false);
      }
    } catch (e) {
      console.error(e);
      // Fallback
      startCategoryQuiz(categories.find(c => c.id === catId)!, subcatName, false);
    } finally {
      setIsGeneratingAiQuestion(false);
    }
  };

  const resetQuestionState = () => {
    setQuizTimer(25);
    setHasAnswered(false);
    setUserSelectedAnswer('');
    setFillAnswer('');
    setAiExplanation('');
    stopSpeaking();
  };

  // Handle active grading which queries state & awards coin rewards
  const handleAnswerSubmit = (selectedVal: string) => {
    if (hasAnswered) return;
    
    const activeQuestion = activeQuizQuestions[currentQuestionIndex];
    if (!activeQuestion) return;

    // Resolve translations if any selected
    const isTrans = userState.language !== 'en' && activeQuestion.translations[userState.language];
    const targetCorrectVal = isTrans 
      ? activeQuestion.translations[userState.language].correctAnswer 
      : activeQuestion.correctAnswer;

    let ans = selectedVal.trim();
    if (activeQuestion.type === 'fill') {
      ans = fillAnswer.trim();
    }

    const correctMatch = ans.toLowerCase() === targetCorrectVal.toLowerCase();
    
    setIsAnswerCorrect(correctMatch);
    setHasAnswered(true);
    setUserSelectedAnswer(ans);

    if (correctMatch) {
      setQuizScore(prev => prev + 1);
      // Award gamification variables
      onUpdateUserState({
        xp: userState.xp + 10,
        coins: userState.coins + 5
      });
    }
  };

  // Fetch AI explanation based on question context and user selection
  const fetchAiExplanation = async () => {
    if (isExplaining) return;
    
    const activeQuestion = activeQuizQuestions[currentQuestionIndex];
    if (!activeQuestion) return;

    setIsExplaining(true);
    setAiExplanation('');

    // Fetch details
    const label = activeQuestion.questionText;
    const isTrans = userState.language !== 'en' && activeQuestion.translations[userState.language];
    const questText = isTrans ? activeQuestion.translations[userState.language].questionText : label;
    const correctAns = isTrans ? activeQuestion.translations[userState.language].correctAnswer : activeQuestion.correctAnswer;
    const descHint = isTrans ? activeQuestion.translations[userState.language].explanation : activeQuestion.explanation;

    try {
      const response = await fetch('/api/gemini/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: questText,
          userAnswer: userSelectedAnswer || '(No answer selected - Timed out)',
          correctAnswer: correctAns,
          language: userState.language,
          category: activeQuestion.category,
          explanation: descHint
        })
      });
      const data = await response.json();
      if (data.success) {
        setAiExplanation(data.explanation);
        // Automatically narate with voice tutor
        speakText(data.explanation);
      } else {
        setAiExplanation(descHint);
        speakText(descHint);
      }
    } catch (e: any) {
      console.error(e);
      setAiExplanation(descHint);
      speakText(descHint);
    } finally {
      setIsExplaining(false);
    }
  };

  // Move to next question or complete session
  const advanceQuiz = () => {
    stopSpeaking();
    if (currentQuestionIndex + 1 < activeQuizQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      resetQuestionState();
    } else {
      // Quiz complete!
      setScreen('result');
      onUpdateUserState({
        completedQuizzesCount: userState.completedQuizzesCount + 1,
        // Boost level progress
        level: Math.floor((userState.xp + 50) / 100) + 1
      });
    }
  };

  // Perform AI Teacher Chat interaction
  const handleSendChatMessage = async () => {
    if (!userChatMessage.trim() || isChatWaiting) return;

    const userMsg = userChatMessage;
    setUserChatMessage('');
    
    const timeVal = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const updatedMessages = [
      ...chatMessages,
      { id: Date.now().toString(), sender: 'user' as const, text: userMsg, timestamp: timeVal }
    ];
    setChatMessages(updatedMessages);
    setIsChatWaiting(true);

    try {
      // Map format for Gemini payload matching model instructions
      const geminiHistory = updatedMessages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        text: msg.text
      }));

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: geminiHistory,
          language: userState.language,
          userStats: userState
        })
      });
      const data = await res.json();
      
      if (data.success && data.reply) {
        setChatMessages(prev => [
          ...prev,
          { id: (Date.now() + 1).toString(), sender: 'ai' as const, text: data.reply, timestamp: timeVal }
        ]);
        // Auto-read voice
        speakText(data.reply);
      } else {
        throw new Error("No payload reply");
      }
    } catch (e) {
      console.error(e);
      setChatMessages(prev => [
        ...prev,
        { 
          id: (Date.now() + 1).toString(), 
          sender: 'ai' as const, 
          text: "My apologies, student. I am experiencing minor network latency. Can you ask me that brilliant question once more?", 
          timestamp: timeVal 
        }
      ]);
    } finally {
      setIsChatWaiting(false);
    }
  };

  // Custom prefilled prompt queries
  const askPreSelectedTopic = (promptText: string) => {
    setUserChatMessage(promptText);
    setTimeout(() => {
      // Small tick delay to let state render before auto send
      const btn = document.getElementById('chat-send-btn');
      if (btn) btn.click();
    }, 100);
  };

  // Render components helper: Multi-language switch
  const handleLangChange = (code: string) => {
    onUpdateUserState({ language: code });
    stopSpeaking();
  };

  const getActiveQuestionDetails = () => {
    const q = activeQuizQuestions[currentQuestionIndex];
    if (!q) return null;

    const isTrans = userState.language !== 'en' && q.translations[userState.language];
    return {
      questionText: isTrans ? q.translations[userState.language].questionText : q.questionText,
      choices: isTrans ? (q.translations[userState.language].choices || q.choices) : q.choices,
      correctAnswer: isTrans ? q.translations[userState.language].correctAnswer : q.correctAnswer,
      explanation: isTrans ? q.translations[userState.language].explanation : q.explanation,
      type: q.type
    };
  };

  const activeQuestionDetails = getActiveQuestionDetails();

  return (
    <div className={`w-full max-w-[370px] aspect-[9/19] rounded-[48px] overflow-hidden border-[10px] ${isDarkMode ? 'border-zinc-800 bg-zinc-950 text-zinc-100' : 'border-zinc-300 bg-zinc-50 text-zinc-800'} shadow-2xl relative flex flex-col font-sans transition-colors duration-300`}>
      
      {/* Phone Notch Speaker & Camera Mock */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-900 rounded-b-2xl z-50 flex items-center justify-center space-x-2">
        <div className="w-10 h-1 bg-zinc-700 rounded-full"></div>
        <div className="w-2.5 h-2.5 bg-zinc-800 rounded-full"></div>
      </div>

      {/* Internal Phone Top Header Status Rail */}
      <div className={`px-6 pt-8 pb-3 flex justify-between items-center text-[11px] ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'} font-mono z-40 relative select-none`}>
        <span>09:41</span>
        <div className="flex items-center gap-1.5 font-sans font-semibold">
          <Globe className="w-3 h-3 text-emerald-500" />
          <span className="uppercase text-[9px] tracking-wider">{userState.language}</span>
          <span>● Simulated Live LTE</span>
        </div>
      </div>

      {/* Screen Container with interactive screen routers */}
      <div className="flex-1 overflow-y-auto px-4 pb-14 pt-1 flex flex-col">
        <AnimatePresence mode="wait">
          
          {/* 1. SPLASH SCREEN */}
          {screen === 'splash' && (
            <motion.div 
              key="splash"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="w-20 h-20 bg-gradient-to-tr from-violet-600 to-indigo-500 rounded-3xl flex items-center justify-center shadow-lg relative">
                <GraduationCap className="w-12 h-12 text-white" />
                <span className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-indigo-500 flex items-center justify-center text-[8px] text-white">★</span>
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-violet-400 to-indigo-500 bg-clip-text text-transparent">
                  AI Teacher Quiz
                </h1>
                <p className={`text-[12px] ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'} mt-1`}>
                  Adaptive Learning Companion
                </p>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-emerald-500 mt-8 font-mono">
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>Loading Multilingual Packages...</span>
              </div>
            </motion.div>
          )}

          {/* 2. ONBOARDING SCREEN */}
          {screen === 'onboarding' && (
            <motion.div 
              key="onboarding"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: -50 }}
              className="flex-1 flex flex-col justify-between py-4"
            >
              <div className="flex justify-end">
                <button 
                  onClick={() => setScreen('auth')} 
                  className={`text-xs px-2.5 py-1 rounded-full border ${isDarkMode ? 'border-zinc-800 text-zinc-400 hover:bg-zinc-900' : 'border-zinc-200 text-zinc-600 hover:bg-zinc-100'}`}
                >
                  Skip
                </button>
              </div>

              <div className="space-y-6 text-center my-auto">
                <div className="mx-auto w-24 h-24 bg-gradient-to-tr from-violet-600/20 to-indigo-500/20 rounded-full flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                  >
                    <GraduationCap className="w-14 h-14 text-indigo-400" />
                  </motion.div>
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl font-bold px-2">Voice AI Personalized Teacher</h2>
                  <p className={`text-xs ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'} px-4 leading-relaxed`}>
                    Learn Islamic Knowledge, History, Politics, and Tech through interactive quizzes with real-time audio tutoring in your own language.
                  </p>
                </div>
                
                {/* Language quick switcher */}
                <div className="pt-2">
                  <p className="text-[10px] text-indigo-400 font-semibold mb-2 uppercase tracking-widest">Selected Dialect</p>
                  <div className="flex flex-wrap gap-1.5 justify-center px-2">
                    {LANGUAGES.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => handleLangChange(lang.code)}
                        className={`text-xs px-2.5 py-1.5 rounded-xl border flex items-center gap-1 transition-all ${userState.language === lang.code ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300 font-semibold' : 'border-zinc-800 hover:bg-zinc-900/40 text-zinc-400'}`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setScreen('auth')}
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl py-3.5 text-sm font-semibold hover:from-violet-500 hover:to-indigo-500 transition-all flex items-center justify-center gap-1.5 shadow-md shadow-violet-950/20"
              >
                Let's Begin
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* 3. AUTH / LOGIN SCREEN */}
          {screen === 'auth' && (
            <motion.div 
              key="auth"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col justify-between py-4"
            >
              <div className="space-y-4">
                <div className="text-center pt-2">
                  <h3 className="text-lg font-bold">Create Study Profile</h3>
                  <p className={`text-[11px] ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Simulated Firebase Secure Authentication</p>
                </div>

                <div className="space-y-3 pt-4">
                  <div>
                    <label className={`text-[10px] font-semibold uppercase tracking-wider block mb-1.5 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>Full Name / Handle</label>
                    <input 
                      type="text" 
                      value={userState.name} 
                      onChange={(e) => onUpdateUserState({ name: e.target.value })}
                      placeholder="Enter username" 
                      required
                      className={`w-full rounded-2xl px-4 py-3 text-xs border outline-none ${isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white focus:border-indigo-500' : 'bg-white border-zinc-200 text-zinc-800 focus:border-indigo-500'}`}
                    />
                  </div>

                  <div>
                    <label className={`text-[10px] font-semibold uppercase tracking-wider block mb-1.5 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>Preferred Language</label>
                    <div className="grid grid-cols-1 gap-1.5">
                      {LANGUAGES.map(lang => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => handleLangChange(lang.code)}
                          className={`w-full text-left p-3 rounded-2xl border text-xs flex items-center justify-between transition-all ${userState.language === lang.code ? 'bg-indigo-600/10 border-indigo-500 text-indigo-300 font-semibold' : 'border-zinc-800 hover:bg-zinc-900/40 text-zinc-400'}`}
                        >
                          <div className="flex items-center gap-2">
                            <span>{lang.flag}</span>
                            <span>{lang.name}</span>
                          </div>
                          {userState.language === lang.code && <Check className="w-4 h-4 text-indigo-400" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <button 
                  onClick={() => {
                    if (!userState.name.trim()) {
                      onUpdateUserState({ name: 'Smart Learner' });
                    }
                    setScreen('home');
                  }}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl py-3.5 text-sm font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 shadow-lg shadow-emerald-950/20"
                >
                  <UserCheck className="w-4 h-4" />
                  Register & Lock Profile
                </button>
                <p className="text-[10px] text-zinc-500 text-center">Protected via server-side session rules</p>
              </div>
            </motion.div>
          )}

          {/* 4. HOME DASHBOARD */}
          {screen === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col space-y-4"
              dir={isRTL ? 'rtl' : 'ltr'}
            >
              {/* Header profile section */}
              <div className="flex items-center justify-between pt-1 border-b border-zinc-800/50 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow">
                    {userState.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold leading-none truncate max-w-[120px]">{userState.name}</h3>
                    <span className="text-[9px] text-indigo-400 uppercase tracking-widest leading-none font-bold">
                      {ui.level} {userState.level}
                    </span>
                  </div>
                </div>
                
                {/* Score panel */}
                <div className="flex items-center gap-2 text-[10px]">
                  <div className="bg-zinc-900/80 px-2 py-1 rounded-lg border border-zinc-800 flex items-center gap-1">
                    <Trophy className="w-3 h-3 text-amber-500" />
                    <span className="font-mono font-bold text-amber-500">{userState.xp}</span>
                  </div>
                  <div className="bg-zinc-900/80 px-2 py-1 rounded-lg border border-zinc-800 flex items-center gap-1">
                    <Flame className="w-3 h-3 text-rose-500" />
                    <span className="font-mono font-bold text-rose-500">{userState.streak}</span>
                  </div>
                </div>
              </div>

              {/* Actions Quick Row */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => startCategoryQuiz(categories[0], 'Quran Quiz')}
                  className="bg-gradient-to-br from-indigo-900/60 to-violet-800/30 p-2.5 rounded-2xl border border-indigo-500/20 text-left hover:border-indigo-400/50 transition-all flex flex-col justify-between aspect-[3/2]"
                >
                  <Moon className="w-5 h-5 text-indigo-400" />
                  <div>
                    <h4 className="text-[10px] font-bold text-white transition-all">{ui.dailyChallenge}</h4>
                    <span className="text-[8px] text-zinc-400">Quran & Prophets</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    // Start an AI dynamic generated quiz question
                    startCategoryQuiz(categories[0], 'AI Teacher Companion', true);
                  }}
                  className="bg-gradient-to-br from-purple-900/60 to-pink-800/30 p-2.5 rounded-2xl border border-purple-500/20 text-left hover:border-purple-400/50 transition-all flex flex-col justify-between aspect-[3/2]"
                >
                  <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
                  <div>
                    <h4 className="text-[10px] font-bold text-white">{ui.rapidFire}</h4>
                    <span className="text-[8px] text-zinc-400">Gemini Live Gen Q</span>
                  </div>
                </button>
              </div>

              {/* AI Diagnostics System */}
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-2.5 gap-2.5 flex flex-col items-start">
                <div className="flex items-center gap-1.5 w-full">
                  <div className="p-1 rounded-lg bg-orange-600/20 text-orange-400">
                    <AlertTriangle className="w-3.5 h-3.5" />
                  </div>
                  <h4 className="text-[10px] uppercase tracking-wider font-bold text-zinc-300">{ui.weakSubjects}</h4>
                </div>
                <div className="flex gap-1.5 flex-wrap">
                  <span className="text-[9px] bg-red-950/40 border border-red-900/40 text-red-300 px-2 py-0.5 rounded-full">World War 2 Timeline</span>
                  <span className="text-[9px] bg-orange-950/40 border border-orange-900/40 text-orange-300 px-2 py-0.5 rounded-full">Constitutions</span>
                </div>
                <div className="text-[9px] text-zinc-400 italic">
                  <span>{ui.recommendations}: </span>
                  <button 
                    onClick={() => startCategoryQuiz(categories[3], 'World War 2')}
                    className="text-indigo-400 underline font-semibold outline-none hover:text-indigo-300 transition-all ml-1"
                  >
                    Pragmative WW2 Campaign Session
                  </button>
                </div>
              </div>

              {/* Grid of Categories */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">{ui.categories}</h4>
                  <button 
                    onClick={() => setScreen('categories')} 
                    className="text-[9px] text-indigo-400 flex items-center gap-0.5 hover:underline"
                  >
                    See List <ChevronRight className="w-2.5 h-2.5" />
                  </button>
                </div>

                <div className="space-y-1.5 max-h-[170px] overflow-y-auto pr-1">
                  {categories.map(cat => (
                    <div 
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setScreen('categories');
                      }}
                      className="p-2 bg-zinc-900/40 border border-zinc-800/60 rounded-xl flex items-center justify-between hover:bg-zinc-800/40 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg bg-gradient-to-tr ${cat.color} text-white`}>
                          <BookOpen className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h5 className="text-[11px] font-semibold leading-tight">{cat.name}</h5>
                          <p className="text-[8px] text-zinc-500 leading-none mt-0.5 max-w-[180px] truncate">{cat.description}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-zinc-650" />
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

          {/* 5. CATEGORIES & SUBCATEGORIES LISTING SCREEN */}
          {screen === 'categories' && (
            <motion.div 
              key="categories"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 flex flex-col space-y-3"
            >
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setScreen('home')} 
                  className="p-1 rounded-lg border border-zinc-800 hover:bg-zinc-900"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <h3 className="text-sm font-bold">Quiz Categories</h3>
              </div>

              {selectedCategory ? (
                // Display Subcategories for focused Category
                <div className="space-y-4">
                  <div className={`p-4 bg-gradient-to-br ${selectedCategory.color} text-white rounded-2xl`}>
                    <h4 className="text-sm font-bold">{selectedCategory.name}</h4>
                    <p className="text-[10px] text-white/80 mt-1">{selectedCategory.description}</p>
                  </div>

                  <div>
                    <h5 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">Select Study Chapter</h5>
                    <div className="space-y-1.5">
                      {selectedCategory.subcategories.map(sub => {
                        const count = questions.filter(q => q.category === selectedCategory.id && q.subcategory === sub).length;
                        return (
                          <div 
                            key={sub}
                            className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800 inline-flex flex-col w-full justify-between items-start gap-1.5"
                          >
                            <div className="flex justify-between items-center w-full">
                              <div>
                                <h6 className="text-[11px] font-bold text-zinc-200">{sub}</h6>
                                <span className="text-[8px] text-indigo-400 font-mono italic font-semibold">{count} preloaded questions</span>
                              </div>
                              <Play className="w-3 h-3 text-emerald-400 cursor-pointer hover:scale-110" />
                            </div>

                            <div className="flex gap-1.5 w-full pt-1.5 border-t border-zinc-800/40">
                              <button
                                onClick={() => startCategoryQuiz(selectedCategory, sub, false)}
                                className="flex-1 bg-indigo-600/40 border border-indigo-500/20 hover:bg-indigo-600/60 rounded-lg text-[9px] py-1 text-center font-semibold text-indigo-200"
                              >
                                Play Standard ({count} Qs)
                              </button>
                              <button
                                onClick={() => startCategoryQuiz(selectedCategory, sub, true)}
                                className="flex-1 bg-gradient-to-r from-violet-600/40 to-indigo-650/40 border border-violet-500/20 hover:opacity-90 rounded-lg text-[9px] py-1 text-center font-bold text-violet-200 flex items-center justify-center gap-1"
                              >
                                <Sparkles className="w-2.5 h-2.5 text-violet-300 animate-pulse" />
                                AI Gen Q
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className="w-full text-center text-xs text-indigo-400 font-semibold"
                  >
                    View All Main Categories
                  </button>
                </div>
              ) : (
                // View all main categories directly
                <div className="space-y-2">
                  {categories.map(cat => (
                    <div 
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat)}
                      className={`p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl flex items-center justify-between hover:bg-zinc-850 cursor-pointer`}
                    >
                      <div>
                        <h4 className="text-[11px] font-bold leading-tight">{cat.name}</h4>
                        <span className="text-[8px] text-indigo-400 mt-1 block">
                          {cat.subcategories.length} Study Chapters
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-550" />
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* 6. RESPONSIVE QUIZ PLAYER */}
          {screen === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col justify-between py-2 space-y-3"
              dir={isRTL ? 'rtl' : 'ltr'}
            >
              {isGeneratingAiQuestion ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="relative">
                    <GraduationCap className="w-12 h-12 text-violet-400 animate-bounce" />
                    <Sparkles className="absolute -top-2 -right-2 text-indigo-400 animate-ping" />
                  </div>
                  <h4 className="text-sm font-bold text-violet-300">Generating AI Learning Quiz...</h4>
                  <p className="text-[10px] text-zinc-500 max-w-[200px]">Asking Gemini 3.5 to render localized, fact-checked questions dynamically.</p>
                </div>
              ) : activeQuizQuestions.length === 0 ? (
                <div className="text-center py-10">No questions available. Try adding some in the admin board!</div>
              ) : (
                <>
                  {/* Top Progress Block */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="bg-zinc-900 px-2 py-0.5 rounded-md border border-zinc-800 text-zinc-400">
                        {selectedCategory?.name || 'Education'}
                      </span>
                      <span className="font-bold text-indigo-400">
                        {currentQuestionIndex + 1} / {activeQuizQuestions.length}
                      </span>
                    </div>
                    
                    {/* Progress Bar & Countdown Timer */}
                    <div className="relative w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                      <div 
                        className="absolute left-0 top-0 h-full bg-gradient-to-r from-violet-600 to-indigo-600"
                        style={{ width: `${((currentQuestionIndex + 1) / activeQuizQuestions.length) * 100}%` }}
                      ></div>
                    </div>

                    <div className="flex justify-between text-[8px] text-zinc-500 font-mono">
                      <span>Progress Status</span>
                      <span className={`${quizTimer <= 5 ? 'text-rose-500 animate-pulse font-bold' : ''}`}>
                        Timer: {quizTimer}s
                      </span>
                    </div>
                  </div>

                  {/* Question Box */}
                  <div className="bg-zinc-900/60 border border-zinc-800 p-4 rounded-2xl relative shadow-md">
                    <h4 className="text-xs font-bold leading-relaxed text-zinc-100 min-h-[50px]">
                      {activeQuestionDetails?.questionText}
                    </h4>
                  </div>

                  {/* Choice Selectors */}
                  <div className="space-y-1.5">
                    {activeQuestionDetails?.type === 'mcq' && activeQuestionDetails.choices && (
                      <div className="grid grid-cols-1 gap-1.5">
                        {activeQuestionDetails.choices.map(choice => {
                          const isSelected = userSelectedAnswer === choice;
                          const isCorrectChoice = choice === activeQuestionDetails.correctAnswer;
                          
                          let btnClass = 'border-zinc-850 hover:bg-zinc-900/40 text-zinc-300';
                          if (hasAnswered) {
                            if (isSelected) {
                              btnClass = isAnswerCorrect ? 'bg-emerald-650/20 border-emerald-500 text-emerald-300' : 'bg-rose-650/20 border-rose-500 text-rose-300';
                            } else if (isCorrectChoice) {
                              btnClass = 'bg-emerald-650/20 border-emerald-500 text-emerald-300';
                            }
                          } else if (isSelected) {
                            btnClass = 'border-indigo-500 bg-indigo-650/20 text-indigo-300 font-semibold';
                          }

                          return (
                            <button
                              key={choice}
                              disabled={hasAnswered}
                              onClick={() => setUserSelectedAnswer(choice)}
                              className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${btnClass}`}
                            >
                              <span>{choice}</span>
                              {hasAnswered && isCorrectChoice && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                              {!hasAnswered && isSelected && <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></span>}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {activeQuestionDetails?.type === 'boolean' && (
                      <div className="grid grid-cols-2 gap-2">
                        {['True', 'False'].map(choice => {
                          const isSelected = userSelectedAnswer === choice;
                          const isCorrectChoice = choice === activeQuestionDetails.correctAnswer;
                          
                          let btnClass = 'border-zinc-850 hover:bg-zinc-900/40 text-zinc-300';
                          if (hasAnswered) {
                            if (isSelected) {
                              btnClass = isAnswerCorrect ? 'bg-emerald-650/20 border-emerald-500 text-emerald-300' : 'bg-rose-650/20 border-rose-500 text-rose-300';
                            } else if (isCorrectChoice) {
                              btnClass = 'bg-emerald-650/20 border-emerald-500 text-emerald-300';
                            }
                          } else if (isSelected) {
                            btnClass = 'border-indigo-500 bg-indigo-650/20 text-indigo-300 font-semibold';
                          }

                          return (
                            <button
                              key={choice}
                              disabled={hasAnswered}
                              onClick={() => setUserSelectedAnswer(choice)}
                              className={`text-center p-3 rounded-xl border text-xs font-semibold uppercase ${btnClass}`}
                            >
                              {choice}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {activeQuestionDetails?.type === 'fill' && (
                      <div className="space-y-2">
                        <input
                          type="text"
                          disabled={hasAnswered}
                          value={fillAnswer}
                          onChange={(e) => setFillAnswer(e.target.value)}
                          placeholder="Your Answer in letters/numbers"
                          className={`w-full text-center border p-3 rounded-xl text-xs outline-none ${hasAnswered ? 'bg-zinc-900 border-zinc-800 text-zinc-400' : 'bg-zinc-950 border-zinc-800 text-white focus:border-indigo-500'}`}
                        />
                        {hasAnswered && (
                          <div className="text-[10.5px] text-center text-zinc-400">
                            Correct Expected Answer: <span className="text-emerald-400 font-bold">{activeQuestionDetails.correctAnswer}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions & Explanations Panel */}
                  <div className="border-t border-zinc-800/40 pt-2.5 space-y-2">
                    {!hasAnswered ? (
                      <button
                        onClick={() => handleAnswerSubmit(userSelectedAnswer)}
                        className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs py-3 rounded-xl font-bold hover:from-indigo-500 hover:to-violet-500 transition-all shadow"
                      >
                        {ui.submit}
                      </button>
                    ) : (
                      <div className="space-y-2">
                        <div className={`p-2.5 rounded-xl border text-[10.5px] leading-relaxed flex items-center justify-between ${isAnswerCorrect ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                          <span>{isAnswerCorrect ? ui.correct : ui.incorrect} (+10 XP)</span>
                          <span className="font-mono font-bold">{isAnswerCorrect ? '+5 🪙' : '+0 🪙'}</span>
                        </div>

                        {/* AI Explain and speech buttons */}
                        <div className="flex gap-2">
                          <button
                            onClick={fetchAiExplanation}
                            disabled={isExplaining}
                            className={`flex-1 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-[10px] py-2 px-3 rounded-xl flex items-center justify-center gap-1 hover:opacity-90 transition-all ${isExplaining ? 'animate-pulse' : ''}`}
                          >
                            <Sparkles className="w-3 h-3 text-indigo-200 animate-spin" style={{ display: isExplaining ? 'inline' : 'none' }} />
                            <span>{ui.aiExplanation}</span>
                          </button>
                          
                          {isSpeaking && (
                            <button 
                              onClick={stopSpeaking}
                              className="bg-rose-600/30 border border-rose-500/40 p-2 rounded-xl text-rose-300 hover:bg-rose-600/40 transition-all"
                            >
                              <VolumeX className="w-4 h-4 animate-bounce" />
                            </button>
                          )}
                        </div>

                        {/* Box to reveal explanation */}
                        {aiExplanation && (
                          <div className={`p-2.5 rounded-xl border ${isDarkMode ? 'bg-zinc-900/80 border-cyan-800/30' : 'bg-cyan-50 border-cyan-200'} text-[10px] max-h-[140px] overflow-y-auto leading-relaxed`}>
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-bold text-cyan-400 text-[8.5px] uppercase tracking-wider">Multilingual Voice Tutor</span>
                              <button 
                                onClick={() => speakText(aiExplanation)}
                                className="p-0.5 rounded text-indigo-400 hover:bg-zinc-800"
                              >
                                <Volume2 className="w-3 h-3" />
                              </button>
                            </div>
                            <p>{aiExplanation}</p>
                          </div>
                        )}

                        <button
                          onClick={advanceQuiz}
                          className="w-full bg-zinc-850 hover:bg-zinc-800 border border-zinc-700 text-white text-xs py-2.5 rounded-xl font-bold flex items-center justify-center gap-1 transition-all"
                        >
                          <span>{ui.next}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* 7. RESULT SCORECARD SCREEN */}
          {screen === 'result' && (
            <motion.div 
              key="result"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex-1 flex flex-col justify-between py-4 text-center"
            >
              <div className="space-y-4">
                <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-amber-500 to-orange-400 rounded-full flex items-center justify-center shadow-lg relative">
                  <Trophy className="w-10 h-10 text-white" />
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-bold">Quiz Completed!</h3>
                  <p className={`text-[11px] ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>Excellent intellectual effort</p>
                </div>

                <div className="grid grid-cols-2 gap-2 max-w-[250px] mx-auto pt-2">
                  <div className="bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl">
                    <span className="text-[18px] font-mono font-bold text-indigo-400">+50</span>
                    <p className="text-[8px] text-zinc-500 uppercase tracking-widest mt-0.5">XP Earned</p>
                  </div>
                  <div className="bg-zinc-900 border border-zinc-855 p-2.5 rounded-xl">
                    <span className="text-[18px] font-mono font-bold text-amber-500">+25</span>
                    <p className="text-[8px] text-zinc-500 uppercase tracking-widest mt-0.5">Coins Acrued</p>
                  </div>
                </div>

                <div className="m-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800 text-[10px] text-left">
                  <div className="flex justify-between items-center mb-1.5 pb-1 border-b border-zinc-800">
                    <span className="font-semibold text-zinc-405">Gamification Streaks</span>
                    <span className="text-emerald-400 text-[8.5px] uppercase tracking-wider font-bold">Level {userState.level}</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed font-sans">
                    You have successfully completed a study bundle. Open settings to switch vocabulary accents, or play more categories to unlock achievements!
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <button 
                  onClick={() => {
                    onUpdateUserState({ streak: userState.streak + 1 });
                    setScreen('home');
                  }}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl py-3 text-sm font-semibold hover:opacity-90"
                >
                  Confirm Study Session
                </button>
              </div>
            </motion.div>
          )}

          {/* 8. AI LANGUAGE TUTOR (CHATROOM) SCREEN */}
          {screen === 'ai-teacher' && (
            <motion.div 
              key="ai-teacher"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col justify-between py-1 h-full space-y-2"
              dir={isRTL ? 'rtl' : 'ltr'}
            >
              {/* Classroom header */}
              <div className="flex justify-between items-center border-b border-zinc-800/60 pb-2">
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-5 h-5 text-indigo-400" />
                  <div>
                    <h3 className="text-xs font-bold font-sans">AI Lecture Classroom</h3>
                    <span className="text-[8px] text-emerald-500 animate-pulse block">● Active Voice Tutor</span>
                  </div>
                </div>
                {isSpeaking && (
                  <button 
                    onClick={stopSpeaking}
                    className="p-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20"
                  >
                    <VolumeX className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Chat Message Stream */}
              <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[220px] px-1 pr-1.5 scrollbar-thin">
                {chatMessages.map(msg => {
                  const isAi = msg.sender === 'ai';
                  return (
                    <div 
                      key={msg.id}
                      className={`flex ${isAi ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className={`max-w-[85%] rounded-2xl p-2.5 text-[10px] leading-relaxed shadow-sm ${isAi ? (isDarkMode ? 'bg-zinc-900 text-zinc-200 border border-zinc-850' : 'bg-zinc-200 text-zinc-900') : 'bg-gradient-to-tr from-indigo-650 to-violet-650 text-white'}`}>
                        {msg.text}
                        <div className="flex justify-between items-center mt-1 text-[7px] opacity-60">
                          <span>{msg.timestamp}</span>
                          {isAi && (
                            <button 
                              onClick={() => speakText(msg.text)}
                              className="p-0.5 rounded text-indigo-400 hover:bg-zinc-800 ml-1.5"
                            >
                              <Volume2 className="w-2.5 h-2.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
                {isChatWaiting && (
                  <div className="flex justify-start">
                    <div className="bg-zinc-900 rounded-2xl p-3 text-[10px] text-zinc-400 animate-pulse border border-zinc-850 font-mono italic">
                      AI Teacher is thinking...
                    </div>
                  </div>
                )}
              </div>

              {/* Smart suggest prompt pills */}
              <div className="py-1 border-t border-zinc-800/40">
                <span className="text-[8px] text-zinc-500 uppercase tracking-widest block mb-1">Studing Presets</span>
                <div className="flex gap-1 overflow-x-auto whitespace-nowrap pb-1.5">
                  <button 
                    onClick={() => askPreSelectedTopic("Explain the political structure of the United Nations")}
                    className="text-[8.5px] bg-zinc-900 text-zinc-300 px-2 py-1 rounded-lg border border-zinc-850"
                  >
                    UN Politics 🇺🇳
                  </button>
                  <button 
                    onClick={() => askPreSelectedTopic("Describe major alliances during World War 1")}
                    className="text-[8.5px] bg-zinc-900 text-zinc-300 px-2 py-1 rounded-lg border border-zinc-850"
                  >
                    WWI Alliances ⚔️
                  </button>
                  <button 
                    onClick={() => askPreSelectedTopic("Explain namaz timings and namaz ethics")}
                    className="text-[8.5px] bg-zinc-900 text-zinc-300 px-2 py-1 rounded-lg border border-zinc-850"
                  >
                    Namaz Timing 🕋
                  </button>
                </div>
              </div>

              {/* Input section */}
              <div className="flex gap-1.5 items-center">
                <input 
                  type="text" 
                  value={userChatMessage}
                  onChange={(e) => setUserChatMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                  placeholder={ui.askAi}
                  disabled={isChatWaiting}
                  className={`flex-1 text-[10.5px] p-2.5 bg-zinc-950 border border-zinc-850 rounded-xl outline-none text-zinc-100 placeholder-zinc-500 focus:border-indigo-500`}
                />
                <button 
                  id="chat-send-btn"
                  onClick={handleSendChatMessage}
                  disabled={isChatWaiting || !userChatMessage.trim()}
                  className="p-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl hover:opacity-95 transition-all outline-none"
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </motion.div>
          )}

          {/* 9. HALL OF FAME / LEADERBOARD SCREEN */}
          {screen === 'leaderboard' && (
            <motion.div 
              key="leaderboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col space-y-3"
            >
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-yellow-500/10 text-yellow-500">
                  <Trophy className="w-4 h-4" />
                </span>
                <h3 className="text-sm font-bold">{ui.leaderboard}</h3>
              </div>

              <div className="p-3 bg-indigo-950/45 rounded-2xl border border-indigo-900/35 relative overflow-hidden">
                <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 w-16 h-16 bg-indigo-505 rounded-full filter blur-xl opacity-20"></div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">Your Current Status</h4>
                <div className="flex justify-between items-center mt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-xs">
                      {userState.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h5 className="text-[11px] font-bold leading-none">{userState.name}</h5>
                      <span className="text-[8px] text-zinc-500 mt-0.5 block">Global Rank #532</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-indigo-200">{userState.xp} XP</span>
                  </div>
                </div>
              </div>

              {/* Leaderboard Table rows */}
              <div className="space-y-1.5 flex-1 pr-1 overflow-y-auto max-h-[190px]">
                {[
                  { rank: 1, name: 'Sajid Al-Khalil', xp: 1250, country: 'SA', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop', me: false },
                  { rank: 2, name: 'Elena Rostova', xp: 980, country: 'ES', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&fit=crop', me: false },
                  { rank: 3, name: 'Asad Hussain', xp: 810, country: 'PK', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop', me: true },
                  { rank: 4, name: 'Clara Silva', xp: 750, country: 'BR', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&fit=crop', me: false },
                  { rank: 5, name: 'Tariq Mahmood', xp: 620, country: 'PK', avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=100&fit=crop', me: false }
                ].map(p => (
                  <div 
                    key={p.rank}
                    className={`p-2.5 rounded-xl border flex items-center justify-between transition-all ${p.me ? 'bg-indigo-600/10 border-indigo-500 text-indigo-200' : 'bg-zinc-900 border-zinc-850'}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-4 text-center font-bold font-mono text-xs ${p.rank === 1 ? 'text-amber-500' : p.rank === 2 ? 'text-zinc-400' : p.rank === 3 ? 'text-amber-600' : 'text-zinc-500'}`}>
                        {p.rank}
                      </span>
                      <img src={p.avatar} alt="logo" className="w-6 h-6 rounded-full object-cover" />
                      <div>
                        <h5 className="text-[10px] font-semibold leading-tight">{p.name} {p.me && '(You)'}</h5>
                        <span className="text-[7.5px] text-zinc-500">Nation: {p.country}</span>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-300 font-bold">{p.xp} XP</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 10. BADGES AND ACHIEVEMENTS */}
          {screen === 'badges' && (
            <motion.div 
              key="badges"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="flex-1 flex flex-col space-y-3"
            >
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-purple-500/10 text-purple-400">
                  <Award className="w-4 h-4" />
                </span>
                <h3 className="text-sm font-bold">{ui.badges}</h3>
              </div>

              <div className="grid grid-cols-2 gap-2 pr-1 overflow-y-auto max-h-[250px]">
                {badges.map(b => (
                  <div 
                    key={b.id}
                    className={`p-3 rounded-2xl border flex flex-col items-center justify-between text-center ${b.unlocked ? 'bg-zinc-900 border-indigo-500/50 text-white shadow-md' : 'bg-zinc-900/40 border-zinc-850 text-zinc-500'}`}
                  >
                    <div className={`p-2.5 rounded-full ${b.unlocked ? 'bg-indigo-600/20 text-indigo-400 animate-pulse' : 'bg-zinc-850 text-zinc-650'}`}>
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-[9.5px] font-bold leading-tight mt-2">{b.title}</h4>
                      <p className="text-[7px] text-zinc-500 leading-normal mt-1 max-h-[30px] overflow-hidden">{b.description}</p>
                    </div>
                    <span className={`text-[8px] font-bold font-mono px-2 py-0.5 rounded-full mt-2 block ${b.unlocked ? 'bg-emerald-600/10 text-emerald-450 border border-emerald-500/20' : 'bg-zinc-800 text-zinc-600'}`}>
                      {b.unlocked ? 'UNLOCKED' : `${b.requiredXp} XP`}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 11. NOTIFICATIONS LIST */}
          {screen === 'notifications' && (
            <motion.div 
              key="notifications"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col space-y-3"
            >
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-bold">Inbox Notifications</h3>
              </div>

              <div className="space-y-1.5 pr-1 overflow-y-auto max-h-[250px]">
                {notifications.map(n => (
                  <div 
                    key={n.id}
                    className="p-3 bg-zinc-900 rounded-xl border border-zinc-850 relative text-[10px] space-y-1"
                  >
                    {!n.read && <span className="absolute top-3 right-3 w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>}
                    <div className="flex justify-between">
                      <h5 className="font-bold text-zinc-200">{n.title}</h5>
                      <span className="text-[8px] text-zinc-505">{n.time}</span>
                    </div>
                    <p className="text-zinc-500 leading-normal">{n.body}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 12. APP SETTINGS SCREEN */}
          {screen === 'settings' && (
            <motion.div 
              key="settings"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 flex flex-col space-y-3"
            >
              <h3 className="text-sm font-bold flex items-center gap-1">
                <Settings className="w-4 h-4 text-zinc-400" />
                App Configuration
              </h3>

              <div className="space-y-3">
                {/* Visual Settings Toggle */}
                <div className="bg-zinc-900 border border-zinc-850 p-3 rounded-xl flex items-center justify-between text-[11px]">
                  <span className="font-semibold">Simulate Light/Dark Deck</span>
                  <button 
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className="p-1 rounded-lg bg-zinc-850 border border-zinc-800"
                  >
                    {isDarkMode ? <Sun className="w-3.5 h-3.5 text-zinc-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-400" />}
                  </button>
                </div>

                {/* Simulated Rate Limits info */}
                <div className="bg-zinc-900 border border-zinc-851 p-3 rounded-xl text-[10px] leading-relaxed space-y-1">
                  <span className="font-bold text-indigo-400 uppercase tracking-widest text-[8px]">Secured Connection</span>
                  <p className="text-zinc-400">
                    Firebase secure connection enabled. High performance requests to local and cloud caches are encrypted. Anti-cheat token protection active.
                  </p>
                </div>

                {/* Monetization status */}
                <div className="bg-gradient-to-tr from-amber-650/10 to-transparent border border-amber-900/30 p-3 rounded-xl text-[10px] leading-relaxed space-y-1">
                  <span className="font-bold text-amber-500 uppercase tracking-widest text-[8px]">AdMob & Coins Status</span>
                  <p className="text-zinc-400">
                    Coins remain offline until account sync. Subscriptions grant premium high-speed Gemini explanations forever.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Smartphone Bottom Sticky Bar Integration */}
      {screen !== 'splash' && screen !== 'onboarding' && screen !== 'auth' && (
        <div className={`absolute bottom-0 left-0 w-full pt-1 pb-3 px-3 border-t ${isDarkMode ? 'bg-zinc-950 border-zinc-900' : 'bg-white border-zinc-200'} grid grid-cols-5 text-center text-[10px] z-50`}>
          <button 
            onClick={() => setScreen('home')}
            className={`flex flex-col items-center gap-0.5 py-1 ${screen === 'home' ? 'text-indigo-400 font-bold' : 'text-zinc-500 hover:text-indigo-400'}`}
          >
            <Compass className="w-4 h-4" />
            <span className="text-[8.5px]">Home</span>
          </button>
          
          <button 
            onClick={() => setScreen('ai-teacher')}
            className={`flex flex-col items-center gap-0.5 py-1 ${screen === 'ai-teacher' ? 'text-indigo-400 font-bold' : 'text-zinc-500 hover:text-indigo-450'}`}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="text-[8.5px]">AI Tutor</span>
          </button>

          <button 
            onClick={() => setScreen('leaderboard')}
            className={`flex flex-col items-center gap-0.5 py-1 ${screen === 'leaderboard' ? 'text-indigo-400 font-bold' : 'text-zinc-500 hover:text-indigo-405'}`}
          >
            <Trophy className="w-4 h-4" />
            <span className="text-[8.5px]">Ranks</span>
          </button>

          <button 
            onClick={() => setScreen('badges')}
            className={`flex flex-col items-center gap-0.5 py-1 ${screen === 'badges' ? 'text-indigo-400 font-bold' : 'text-zinc-500 hover:text-indigo-405'}`}
          >
            <Award className="w-4 h-4" />
            <span className="text-[8.5px]">Badges</span>
          </button>

          <button 
            onClick={() => setScreen('settings')}
            className={`flex flex-col items-center gap-0.5 py-1 ${screen === 'settings' ? 'text-indigo-400 font-bold' : 'text-zinc-500 hover:text-indigo-405'}`}
          >
            <Settings className="w-4 h-4" />
            <span className="text-[8.5px]">Setup</span>
          </button>
        </div>
      )}

      {/* Visual Home Indicator Pill */}
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-zinc-800 rounded-full z-50"></div>
    </div>
  );
}
