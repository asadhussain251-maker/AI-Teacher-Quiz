export type QuestionType = 'mcq' | 'boolean' | 'fill';

export interface LocalizedQuestion {
  questionText: string;
  choices?: string[]; // For MCQ
  correctAnswer: string;
  explanation: string;
}

export interface Question {
  id: string;
  category: string;
  subcategory: string;
  type: QuestionType;
  questionText: string;
  choices?: string[]; // Default English choices
  correctAnswer: string; // Default English correct answer
  explanation: string; // Default English explanation
  translations: {
    [langCode: string]: LocalizedQuestion;
  };
}

export interface UserState {
  name: string;
  language: string; // 'en' | 'ur' | 'ar' | 'es' | 'pt'
  streak: number;
  xp: number;
  coins: number;
  level: number;
  unlockedBadges: string[];
  lastActive: string; // ISO date string
  completedQuizzesCount: number;
}

export interface QuizCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  subcategories: string[];
  color: string; // tailwind color class e.g. 'from-emerald-500 to-teal-600'
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon identifier
  requiredXp: number;
  unlocked: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  voiceUrl?: string; // Optional audio payload in Base64
}

export interface LocalizedUIStrings {
  title: string;
  startQuiz: string;
  categories: string;
  aiTeacher: string;
  adminPortal: string;
  leaderboard: string;
  settings: string;
  xp: string;
  coins: string;
  streak: string;
  level: string;
  selectLanguage: string;
  next: string;
  submit: string;
  correct: string;
  incorrect: string;
  aiExplanation: string;
  badges: string;
  dailyChallenge: string;
  rapidFire: string;
  multiplayer: string;
  askAi: string;
  weakSubjects: string;
  recommendations: string;
}

export const LANGUAGES = [
  { code: 'en', name: 'English', dir: 'ltr', flag: '🇺🇸' },
  { code: 'ur', name: 'Urdu (اردو)', dir: 'rtl', flag: '🇵🇰' },
  { code: 'ar', name: 'Arabic (العربية)', dir: 'rtl', flag: '🇸🇦' },
  { code: 'es', name: 'Spanish (Español)', dir: 'ltr', flag: '🇪🇸' },
  { code: 'pt', name: 'Portuguese', dir: 'ltr', flag: '🇧🇷' }
];
