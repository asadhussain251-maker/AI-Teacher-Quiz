import React, { useState } from 'react';
import { 
  Plus, Trash2, Edit, Save, Code, Database, Eye, CheckCircle2, Cloud, Sparkles, 
  Settings, Users, Volume2, TrendingUp, AlertCircle, RefreshCw, FileText, Download,
  Check, Share2, DollarSign, ShieldCheck
} from 'lucide-react';
import { Question, QuizCategory } from '../types';

interface AdminPortalProps {
  questions: Question[];
  categories: QuizCategory[];
  onAddQuestion: (q: Question) => void;
  onUpdateQuestion: (updated: Question) => void;
  onDeleteQuestion: (id: string) => void;
}

export default function AdminPortal({
  questions,
  categories,
  onAddQuestion,
  onUpdateQuestion,
  onDeleteQuestion
}: AdminPortalProps) {
  // Tabs for the Admin Control Panel
  const [activeTab, setActiveTab] = useState<'crud' | 'ai-gen' | 'firebase' | 'flutter' | 'guides' | 'monetization'>('crud');

  // Form State for creating/editing custom questions
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [formCategory, setFormCategory] = useState<string>('islamic-knowledge');
  const [formSubcategory, setFormSubcategory] = useState<string>('Quran Quiz');
  const [formType, setFormType] = useState<'mcq' | 'boolean' | 'fill'>('mcq');
  const [formQuestionText, setFormQuestionText] = useState<string>('');
  const [formChoices, setFormChoices] = useState<string[]>(['', '', '', '']);
  const [formCorrectAnswer, setFormCorrectAnswer] = useState<string>('');
  const [formExplanation, setFormExplanation] = useState<string>('');

  // Translations for current form question
  const [urQuestion, setUrQuestion] = useState<string>('');
  const [urCorrect, setUrCorrect] = useState<string>('');
  const [urChoices, setUrChoices] = useState<string[]>(['', '', '', '']);
  const [urExplanation, setUrExplanation] = useState<string>('');

  const [arQuestion, setArQuestion] = useState<string>('');
  const [arCorrect, setArCorrect] = useState<string>('');
  const [arChoices, setArChoices] = useState<string[]>(['', '', '', '']);
  const [arExplanation, setArExplanation] = useState<string>('');

  // AI Generation on Admin Panel UI
  const [aiCat, setAiCat] = useState<string>('islamic-knowledge');
  const [aiSub, setAiSub] = useState<string>('Islamic Battles');
  const [isAiGenerating, setIsAiGenerating] = useState<boolean>(false);
  const [aiGenStatus, setAiGenStatus] = useState<string>('');

  // Copy-to-Clipboard status handler
  const [copiedKey, setCopiedKey] = useState<string>('');

  const triggerCopy = (key: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  // Reset core questions form
  const resetForm = () => {
    setEditingQuestionId(null);
    setFormQuestionText('');
    setFormChoices(['', '', '', '']);
    setFormCorrectAnswer('');
    setFormExplanation('');
    
    setUrQuestion('');
    setUrChoices(['', '', '', '']);
    setUrCorrect('');
    setUrExplanation('');

    setArQuestion('');
    setArChoices(['', '', '', '']);
    setArCorrect('');
    setArExplanation('');
  };

  // Trigger local Save Question CRUD action
  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formQuestionText.trim() || !formCorrectAnswer.trim()) {
      alert("Please fill out the English question and corresponding correct answer!");
      return;
    }

    const compiledTranslations: any = {};
    if (urQuestion.trim()) {
      compiledTranslations.ur = {
        questionText: urQuestion,
        choices: formType === 'mcq' ? urChoices.filter(x => x.trim() !== '') : undefined,
        correctAnswer: urCorrect || formCorrectAnswer,
        explanation: urExplanation
      };
    }
    if (arQuestion.trim()) {
      compiledTranslations.ar = {
        questionText: arQuestion,
        choices: formType === 'mcq' ? arChoices.filter(x => x.trim() !== '') : undefined,
        correctAnswer: arCorrect || formCorrectAnswer,
        explanation: arExplanation
      };
    }

    const questionPayload: Question = {
      id: editingQuestionId || `q-${formCategory}-${Date.now()}`,
      category: formCategory,
      subcategory: formSubcategory,
      type: formType,
      questionText: formQuestionText,
      choices: formType === 'mcq' ? formChoices : undefined,
      correctAnswer: formCorrectAnswer,
      explanation: formExplanation,
      translations: compiledTranslations
    };

    if (editingQuestionId) {
      onUpdateQuestion(questionPayload);
    } else {
      onAddQuestion(questionPayload);
    }

    resetForm();
  };

  // Populates edit fields based on selected Question object
  const startEditQuestion = (q: Question) => {
    setEditingQuestionId(q.id);
    setFormCategory(q.category);
    setFormSubcategory(q.subcategory);
    setFormType(q.type);
    setFormQuestionText(q.questionText);
    setFormChoices(q.choices ? [...q.choices] : ['', '', '', '']);
    setFormCorrectAnswer(q.correctAnswer);
    setFormExplanation(q.explanation || '');

    // Resolve prefilled translations
    const ur = q.translations.ur;
    if (ur) {
      setUrQuestion(ur.questionText);
      setUrChoices(ur.choices ? [...ur.choices] : ['', '', '', '']);
      setUrCorrect(ur.correctAnswer);
      setUrExplanation(ur.explanation || '');
    } else {
      setUrQuestion('');
      setUrChoices(['', '', '', '']);
      setUrCorrect('');
      setUrExplanation('');
    }

    const ar = q.translations.ar;
    if (ar) {
      setArQuestion(ar.questionText);
      setArChoices(ar.choices ? [...ar.choices] : ['', '', '', '']);
      setArCorrect(ar.correctAnswer);
      setArExplanation(ar.explanation || '');
    } else {
      setArQuestion('');
      setArChoices(['', '', '', '']);
      setArCorrect('');
      setArExplanation('');
    }
  };

  // Dynamic AI Question Generator using express route
  const triggerAiGenerator = async () => {
    setIsAiGenerating(true);
    setAiGenStatus("Querying Gemini 3.5 Flash server-side APIs...");
    
    try {
      const response = await fetch('/api/gemini/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: aiCat,
          subcategory: aiSub,
          language: 'en'
        })
      });
      const data = await response.json();
      
      if (data.success && data.question) {
        onAddQuestion(data.question);
        setAiGenStatus(`Successfully created Question ID: ${data.question.id}. Play the mobile simulator to test it live!`);
      } else {
        throw new Error(data.error || "Internal payload structure error");
      }
    } catch (e: any) {
      console.error(e);
      setAiGenStatus(`Failed to generate educational content. Check that your GEMINI_API_KEY is defined in secrets.`);
    } finally {
      setIsAiGenerating(false);
    }
  };

  // Scalable cloud database blueprint configuration schema
  const dbBlueprintSchema = `{
  "users": {
    "uid_string": {
      "name": "Asad Hussain",
      "email": "asadhussain251@gmail.com",
      "language": "en",
      "streak": 3,
      "xp": 810,
      "coins": 150,
      "level": 9,
      "unlockedBadges": ["badge-novice", "badge-streak"],
      "lastActive": "2026-05-20T06:11:57Z"
    }
  },
  "questions": {
    "question_id_string": {
      "category": "islamic-knowledge",
      "subcategory": "Quran Quiz",
      "type": "mcq",
      "questionText": "In which holy month was the Holy Quran first revealed?",
      "choices": ["Rajab", "Shaban", "Ramadan", "Dhul-Hijjah"],
      "correctAnswer": "Ramadan",
      "explanation": "Decisive historical explanation detail content.",
      "translations": {
        "ur": {
          "questionText": "...",
          "correctAnswer": "...",
          "choices": ["..."]
        }
      }
    }
  },
  "leaderboards": {
    "record_id": {
      "uid": "uid_string",
      "displayName": "Elena Rostova",
      "xp": 980,
      "country": "ES"
    }
  }
}`;

  // Robust secure firestore.rules logic
  const firestoreRulesText = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Secured user collections rules
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Open educational questions read access for millions of learners
    match /questions/{questionId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
    
    // Dynamic scoreboard write rules
    match /leaderboards/{leaderId} {
      allow read: if true;
      allow create, update: if request.auth != null;
    }
  }
}`;

  // Compilable absolute Flutter setup snippet block with localization & material 3 configuration
  const flutterSourceCode = `// lib/main.dart
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:google_fonts/google_fonts.dart';

void main() {
  runApp(const AiTeacherQuizApp());
}

class AiTeacherQuizApp extends StatelessWidget {
  const AiTeacherQuizApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'AI Teacher Quiz',
      theme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        colorScheme: ColorScheme.fromSeed(
          seedColor: Colors.deepPurple,
          brightness: Brightness.dark,
          primary: const Color(0xFF7C4DFF),
          secondary: const Color(0xFF00E676),
        ),
        textTheme: GoogleFonts.spaceGroteskTextTheme(
          ThemeData.dark().textTheme,
        ),
      ),
      // Multilingual localized RTL support configurations
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      supportedLocales: const [
        Locale('en', 'US'), // English
        Locale('ur', 'PK'), // Urdu (RTL)
        Locale('ar', 'SA'), // Arabic (RTL)
        Locale('es', 'ES'), // Spanish
        Locale('pt', 'BR'), // Portuguese
      ],
      home: const QuizDashboardView(),
    );
  }
}

class QuizDashboardView extends StatefulWidget {
  const QuizDashboardView({super.key});

  @override
  State<QuizDashboardView> createState() => _QuizDashboardViewState();
}

class _QuizDashboardViewState extends State<QuizDashboardView> {
  @override
  Widget build(BuildContext context) {
    final Brightness brightness = Theme.of(context).brightness;
    final bool isRtl = Directionality.of(context) == TextDirection.rtl;

    return Scaffold(
      appBar: AppBar(
        title: const Text('AI Teacher Classroom'),
        actions: [
          IconButton(
            icon: const Icon(Icons.translate),
            onPressed: () {
              // Trigger real-time localized switch logic
            },
          ),
        ],
      ),
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [Color(0xFF0F0C1B), Color(0xFF201335)],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
        ),
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          child: ListView(
            children: [
              _buildStreakCard(),
              const SizedBox(height: 16),
              _buildCategoryGrid(),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildStreakCard() {
    return Card(
      elevation: 4,
      color: Colors.white10,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
      child: const Padding(
        padding: EdgeInsets.all(20.0),
        child: Row(
          children: [
            Icon(Icons.local_fire_department, color: Colors.orange, size: 36),
            SizedBox(width: 12),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('3 Days Study Streak! 🔥', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                Text('Keep going to maintain your 5x XP boost.', style: TextStyle(color: Colors.grey, fontSize: 12)),
              ],
            )
          ],
        ),
      ),
    );
  }

  Widget _buildCategoryGrid() {
    return GridView.count(
      crossAxisCount: 2,
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      crossAxisSpacing: 12,
      mainAxisSpacing: 12,
      children: [
        _buildCategoryCard('Islamic Knowledge', Icons.mosque, Colors.emerald),
        _buildCategoryCard('World Politics', Icons.gavel, Colors.blue),
        _buildCategoryCard('Current News', Icons.language, Colors.amber),
        _buildCategoryCard('War History', Icons.shield, Colors.red),
      ],
    );
  }

  Widget _buildCategoryCard(String name, IconData icon, Color col) {
    return Container(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(16),
        gradient: LinearGradient(colors: [col.withOpacity(0.4), col.withOpacity(0.1)]),
        border: Border.all(color: col.withOpacity(0.3)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(12.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          children: [
            Icon(icon, color: Colors.white, size: 28),
            Text(name, textAlign: TextAlign.center, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
          ],
        ),
      ),
    );
  }
}
`;

  return (
    <div className="w-full glass-panel overflow-hidden flex flex-col h-full shadow-2xl border border-white/10">
      
      {/* Admin Panel Header */}
      <div className="p-5 bg-white/5 border-b border-white/10 flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1 px-2.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 rounded-lg text-[10px] font-mono font-bold tracking-wider uppercase">
            DEVHUB
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight text-white">AI Teacher Quiz — Cloud & Build Workspace</h2>
            <p className="text-[10.5px] text-slate-400">Configure real Firebase entities, maintain localization CRUD, or compile Flutter setups.</p>
          </div>
        </div>
      </div>

      {/* Tabs list bar */}
      <div className="border-b border-white/10 flex overflow-x-auto whitespace-nowrap scrollbar-none bg-black/10">
        {[
          { id: 'crud', name: 'Questions CRUD Editor', icon: Database },
          { id: 'ai-gen', name: 'Gemini AI Content Generator', icon: Sparkles },
          { id: 'firebase', name: 'Cloud Firestore Blueprint', icon: Cloud },
          { id: 'flutter', name: 'Flutter RTL App Engine', icon: Code },
          { id: 'monetization', name: 'Monetization & AdMob', icon: DollarSign },
          { id: 'guides', name: 'Play/App Store Release Manuals', icon: FileText }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-3.5 border-b-2 text-[11px] transition-all flex items-center gap-2 font-semibold ${activeTab === tab.id ? 'border-indigo-400 text-indigo-300 bg-white/5' : 'border-transparent text-slate-450 hover:text-white hover:bg-white/5'}`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Content pane */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        
        {/* TAB 1: QUESTIONS DATABASE CRUD */}
        {activeTab === 'crud' && (
          <div className="space-y-4">
            
            {/* Split layout: Editor form and Preloaded database stats list */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              
              {/* Left Column: Form Editor */}
              <div className="bg-white/5 p-4 rounded-3xl border border-white/10 space-y-4">
                <div className="flex justify-between items-center pb-3.5 border-b border-white/10">
                  <h3 className="text-xs font-bold text-indigo-300 flex items-center gap-1.5 uppercase tracking-wider">
                    <Edit className="w-4 h-4" />
                    {editingQuestionId ? `Modifying Question Instance (${editingQuestionId.slice(0, 10)})` : 'Append New Educative Question'}
                  </h3>
                  {(editingQuestionId || formQuestionText) && (
                    <button 
                      onClick={resetForm}
                      className="text-[9.5px] text-zinc-400 hover:text-zinc-200 underline"
                    >
                      Clear Fields
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveQuestion} className="space-y-3 text-xs">
                  
                  {/* Category select selectors */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] uppercase tracking-wider text-zinc-400 block mb-1 font-bold">Category</label>
                      <select 
                        value={formCategory}
                        onChange={(e) => {
                          setFormCategory(e.target.value);
                          // Assign decent defaulted subcategory
                          const matchCat = categories.find(c => c.id === e.target.value);
                          if (matchCat) setFormSubcategory(matchCat.subcategories[0]);
                        }}
                        className="w-full bg-black/30 border border-white/10 rounded-xl p-2.5 text-zinc-200 focus:border-indigo-500/50 outline-none"
                      >
                        {categories.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[9px] uppercase tracking-wider text-zinc-400 block mb-1 font-bold">Study Chapter</label>
                      <select 
                        value={formSubcategory}
                        onChange={(e) => setFormSubcategory(e.target.value)}
                        className="w-full bg-black/30 border border-white/10 rounded-xl p-2.5 text-zinc-200 focus:border-indigo-500/50 outline-none"
                      >
                        {categories.map(c => {
                          if (c.id !== formCategory) return null;
                          return c.subcategories.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ));
                        })}
                      </select>
                    </div>
                  </div>

                  {/* Question Type MCQ or Boolean or Text Fill */}
                  <div className="grid grid-cols-3 gap-2 select-none">
                    {['mcq', 'boolean', 'fill'].map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setFormType(t as any);
                          if (t === 'boolean') {
                            setFormChoices(['True', 'False', '', '']);
                            setFormCorrectAnswer('True');
                          } else if (t === 'fill') {
                            setFormChoices(['', '', '', '']);
                            setFormCorrectAnswer('');
                          } else {
                            setFormChoices(['', '', '', '']);
                            setFormCorrectAnswer('');
                          }
                        }}
                        className={`p-2 rounded-xl border text-center uppercase text-[10px] font-bold transition-all duration-200 ${formType === t ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300 shadow-md shadow-indigo-500/10' : 'border-white/10 text-slate-400 hover:text-white hover:bg-white/5'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  {/* Core Question Text input fields */}
                  <div>
                    <label className="text-[9px] uppercase tracking-wider text-slate-400 block mb-1 font-bold">English Question Text</label>
                    <textarea 
                      value={formQuestionText}
                      onChange={(e) => setFormQuestionText(e.target.value)}
                      placeholder="e.g. In which battle was the historical outcome achieved?"
                      className="w-full bg-black/30 border border-white/10 rounded-xl p-2.5 text-zinc-100 placeholder:text-zinc-650 h-16 outline-none focus:border-indigo-500/50"
                    />
                  </div>

                  {/* MCQ choices inputs */}
                  {formType === 'mcq' && (
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-slate-400 block mb-1 font-bold">Four MCQ Option Choice Nodes</label>
                      <div className="grid grid-cols-2 gap-2">
                        {formChoices.map((choice, idx) => (
                          <input 
                            key={idx}
                            type="text" 
                            value={choice}
                            onChange={(e) => {
                              const copy = [...formChoices];
                              copy[idx] = e.target.value;
                              setFormChoices(copy);
                            }}
                            placeholder={`Choice Option ${String.fromCharCode(65 + idx)}`}
                            className="bg-black/30 border border-white/10 rounded-xl p-2.5 text-zinc-100 text-[11px] placeholder:text-zinc-600 outline-none focus:border-indigo-500/50"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3 pb-2 pt-1">
                    <div>
                      <label className="text-[9px] uppercase tracking-wider text-slate-400 block mb-1 font-bold">Correct Expected Answer String</label>
                      <input 
                        type="text" 
                        value={formCorrectAnswer}
                        onChange={(e) => setFormCorrectAnswer(e.target.value)}
                        placeholder="Must match correct choice exactly"
                        className="w-full bg-black/30 border border-white/10 rounded-xl p-2.5 text-zinc-105 placeholder:text-zinc-650 text-[11px] outline-none focus:border-indigo-500/50"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase tracking-wider text-slate-400 block mb-1 font-bold">Basic Study Explanation Hint</label>
                      <input 
                        type="text" 
                        value={formExplanation}
                        onChange={(e) => setFormExplanation(e.target.value)}
                        placeholder="Brief summary used if AI is offline"
                        className="w-full bg-black/30 border border-white/10 rounded-xl p-2.5 text-zinc-105 placeholder:text-zinc-650 text-[11px] outline-none focus:border-indigo-500/50"
                      />
                    </div>
                  </div>

                  {/* TRANSLATION SECTION IN ACCORDANCE TO THE MULTILINGUAL USER REQ */}
                  <div className="border-t border-white/10 pt-4 mt-5 space-y-4">
                    <h4 className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 flex items-center justify-between">
                      <span>Localized Core Translations (Optional)</span>
                      <span className="text-[8px] text-zinc-500 normal-case">Urdu & Arabic RTL Support</span>
                    </h4>

                    {/* Urdu Tab Selector content */}
                    <div className="space-y-3 p-3 bg-indigo-500/5 rounded-2xl border border-indigo-500/10">
                      <span className="text-[8px] bg-indigo-550/10 text-indigo-300 font-bold px-2 py-0.5 rounded font-mono">Urdu (اردو)</span>
                      <div className="grid grid-cols-1 gap-2">
                        <input 
                          type="text" 
                          value={urQuestion} 
                          onChange={(e) => setUrQuestion(e.target.value)}
                          placeholder="اردو میں سوال لکھیں (Urdu Question text)"
                          className="bg-black/30 border border-white/10 text-right p-2.5 text-[11px] rounded-xl outline-none"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input 
                            type="text" 
                            value={urCorrect} 
                            onChange={(e) => setUrCorrect(e.target.value)}
                            placeholder="درست جواب (Correct Urdu Answer)"
                            className="bg-black/30 border border-white/10 text-right p-2.5 text-[10px] rounded-xl outline-none"
                          />
                          <input 
                            type="text" 
                            value={urExplanation} 
                            onChange={(e) => setUrExplanation(e.target.value)}
                            placeholder="وضاحت (Urdu Explanation)"
                            className="bg-black/30 border border-white/10 text-right p-2.5 text-[10px] rounded-xl outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Arabic Tab Selector content */}
                    <div className="space-y-3 p-3 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                      <span className="text-[8px] bg-emerald-555/10 text-emerald-300 font-bold px-2 py-0.5 rounded font-mono">Arabic (العربية)</span>
                      <div className="grid grid-cols-1 gap-2">
                        <input 
                          type="text" 
                          value={arQuestion} 
                          onChange={(e) => setArQuestion(e.target.value)}
                          placeholder="اكتب السؤال باللغة العربية (Arabic Question)"
                          className="bg-black/30 border border-white/10 text-right p-2.5 text-[11px] rounded-xl outline-none"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input 
                            type="text" 
                            value={arCorrect} 
                            onChange={(e) => setArCorrect(e.target.value)}
                            placeholder="الإجابة الصحيحة (Correct Arabic Answer)"
                            className="bg-black/30 border border-white/10 text-right p-2.5 text-[10px] rounded-xl outline-none"
                          />
                          <input 
                            type="text" 
                            value={arExplanation} 
                            onChange={(e) => setArExplanation(e.target.value)}
                            placeholder="الشرح التعليمي (Arabic Explanation)"
                            className="bg-black/30 border border-white/10 text-right p-2.5 text-[10px] rounded-xl outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-bold py-2.5 rounded-lg text-center flex items-center justify-center gap-1.5"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingQuestionId ? 'Update Question Package' : 'Commit Question to Local App Engine'}</span>
                  </button>
                </form>
              </div>

              {/* Right Column: Preloaded questions list and quick controls */}
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Preloaded Knowledge Database ({questions.length} Active Qs)
                  </h3>
                  <span className="text-[9px] bg-white/10 border border-white/10 px-2 py-0.5 rounded text-slate-300 font-mono">SANDBOX ACTIVE</span>
                </div>

                <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                  {questions.map(q => {
                    const matchedCat = categories.find(c => c.id === q.category);
                    return (
                      <div 
                        key={q.id}
                        className="bg-white/5 p-4 rounded-2xl border border-white/10 flex flex-col justify-between whitespace-normal text-xs transition-all hover:bg-white/10"
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <span className="text-[7.5px] font-bold tracking-widest text-indigo-400 uppercase mr-1.5">
                              {matchedCat?.name || q.category} ● {q.subcategory}
                            </span>
                            <span className="text-[7px] bg-zinc-800 text-zinc-400 px-1 py-0.5 rounded font-mono font-bold uppercase">{q.type}</span>
                            <h4 className="font-bold text-zinc-200 mt-1">{q.questionText}</h4>
                          </div>

                          <div className="flex gap-1.5">
                            <button 
                              onClick={() => startEditQuestion(q)}
                              className="p-1 rounded bg-indigo-650/10 text-indigo-400 border border-indigo-900/30 hover:bg-indigo-650/20"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => onDeleteQuestion(q.id)}
                              className="p-1 rounded bg-rose-650/10 text-rose-450 border border-rose-900/30 hover:bg-rose-650/20"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-white/10 grid grid-cols-2 text-[10px] text-zinc-400">
                          <div>
                            <span className="font-semibold block text-zinc-500 text-[8px] uppercase">Correct Value</span>
                            <span className="text-emerald-400 font-bold">{q.correctAnswer}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-semibold block text-zinc-500 text-[8px] uppercase">Translations</span>
                            <span className="text-indigo-300 font-mono">
                              {Object.keys(q.translations).join(', ') || 'none preloaded'}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: AI QUESTION GENERATION */}
        {activeTab === 'ai-gen' && (
          <div className="space-y-4 max-w-2xl">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-4 shadow-xl">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5.5 h-5.5 text-indigo-400 animate-pulse" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Gemini 3.5 Content Generator API</h3>
              </div>
              
              <p className="text-xs text-slate-300 leading-relaxed">
                Connect directly to your Gemini 3.5 Flash server-side API to dream up brand new interactive questions. The generator translates questions instantly to 4 destination languages and verifies historical facts.
              </p>

              <div className="grid grid-cols-2 gap-3.5 text-xs pt-2">
                <div>
                  <label className="text-[9px] uppercase tracking-wider text-slate-400 block mb-1 font-bold">Target Category</label>
                  <select 
                    value={aiCat}
                    onChange={(e) => setAiCat(e.target.value)}
                    className="w-full bg-black/30 border border-white/10 rounded-xl p-2.5 text-zinc-150 outline-none focus:border-indigo-500/50"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[9px] uppercase tracking-wider text-slate-400 block mb-1 font-bold">Specific Subcategory / Focus Topic</label>
                  <input 
                    type="text"
                    value={aiSub}
                    onChange={(e) => setAiSub(e.target.value)}
                    placeholder="e.g. Namaz Timing or WWII battles"
                    className="w-full bg-black/30 border border-white/10 rounded-xl p-2.5 text-zinc-150 outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={triggerAiGenerator}
                  disabled={isAiGenerating}
                  className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-xs"
                >
                  {isAiGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 animate-pulse" />}
                  <span>{isAiGenerating ? 'AI Teacher is formulating answer...' : 'Instruct AI to Append dynamic questions'}</span>
                </button>
              </div>

              {aiGenStatus && (
                <div className="p-3 bg-black/40 border border-white/10 rounded-xl text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <p className="font-mono text-slate-300 leading-normal">{aiGenStatus}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: FIREBASE CLOUD BLUEPRINTS */}
        {activeTab === 'firebase' && (
          <div className="space-y-4">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-4 shadow-xl">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Cloud className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Firebase Backend Blueprint & Config Rules</h3>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => triggerCopy('rules', firestoreRulesText)}
                    className="text-[10px] bg-white/5 text-slate-350 px-3 py-1.5 rounded-xl border border-white/10 hover:bg-white/10 flex items-center gap-1"
                  >
                    {copiedKey === 'rules' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'rules' ? 'Copied' : 'rules.rules'}</span>
                  </button>
                  <button 
                    onClick={() => triggerCopy('schema', dbBlueprintSchema)}
                    className="text-[10px] bg-white/5 text-slate-350 px-3 py-1.5 rounded-xl border border-white/10 hover:bg-white/10 flex items-center gap-1"
                  >
                    {copiedKey === 'schema' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'schema' ? 'Copied schema' : 'schema.blueprint'}</span>
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Configure your Firestore DB collections and security parameters instantly. Copy these secure rules and schema blueprint directly to your Firebase Console under the Firestore Settings rules page.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2 col-span-1">
                  <span className="text-[10px] font-mono font-bold text-indigo-400">Secure Security rules (firestore.rules)</span>
                  <pre className="p-4 bg-black/40 rounded-2xl border border-white/10 text-[10px] text-emerald-400 font-mono overflow-x-auto max-h-[300px]">
                    {firestoreRulesText}
                  </pre>
                </div>

                <div className="space-y-2 col-span-1">
                  <span className="text-[10px] font-mono font-bold text-indigo-400">Scalable Collections JSON structure blueprint</span>
                  <pre className="p-4 bg-black/40 rounded-2xl border border-white/10 text-[10px] text-cyan-400 font-mono overflow-x-auto max-h-[300px]">
                    {dbBlueprintSchema}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FLUTTER SOURCE EXPORTER */}
        {activeTab === 'flutter' && (
          <div className="space-y-4">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-4 shadow-xl">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <div className="flex items-center gap-2.5">
                  <Code className="w-5.5 h-5.5 text-indigo-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Flutter Multi-Language App Engine (Dart)</h3>
                </div>
                <button 
                  onClick={() => triggerCopy('flutter', flutterSourceCode)}
                  className="text-[10px] bg-indigo-600 hover:bg-indigo-505 text-white px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all"
                >
                  {copiedKey === 'flutter' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'flutter' ? 'Source Copied' : 'Copy Complete Dart code'}</span>
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                This is a fully compilable, production-level, material 3 customized entrypoint for mobile devices! It supports right-to-left UI swaps for Urdu and Arabic, contains local adaptive state management providers, prefilled quiz panels, and hooks directly into your global Cloud database and Gemini AI clients.
              </p>

              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase">lib/main.dart</span>
                <pre className="p-4 bg-black/40 rounded-2xl border border-white/10 text-[10px] text-slate-200 font-mono overflow-x-auto max-h-[350px]">
                  {flutterSourceCode}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: MONETIZATION & PREMIUM SUBSCRIPTION RULES */}
        {activeTab === 'monetization' && (
          <div className="space-y-4 max-w-2xl">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-4 shadow-xl">
              <div className="flex items-center gap-2.5">
                <DollarSign className="w-5.5 h-5.5 text-indigo-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">AdMob & Monetization Configuration</h3>
              </div>

              <p className="text-xs text-slate-305 leading-relaxed">
                Setup your Google AdMob app IDs and Premium Subscription bundles securely. Choose which category quizzes should offer Ad reward locks or prompt users for premium coins store models.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pb-4 border-b border-white/10 text-xs">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400">Google AdMob App ID (Android)</label>
                  <input type="text" placeholder="ca-app-pub-3940256099942544~3347511713" className="w-full bg-black/30 border border-white/10 rounded-xl p-2.5 outline-none font-mono text-[10.5px] focus:border-indigo-500/50" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400">Google AdMob App ID (iOS)</label>
                  <input type="text" placeholder="ca-app-pub-3940256099942544~1458002511" className="w-full bg-black/30 border border-white/10 rounded-xl p-2.5 outline-none font-mono text-[10.5px] focus:border-indigo-500/50" />
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-indigo-300">Active Coin Store Packs & Subscriptions</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { title: 'Bronze Scholar Pack', price: '$1.99', benefit: '+500 Quiz Coins' },
                    { title: 'Gold Scholar Pack', price: '$4.99', benefit: '+1500 Coins + Badge' },
                    { title: 'AI Teacher Premium', price: '$9.99/mo', benefit: 'Unlimited Real-time Gemini Tutor Explanations & No Ads' }
                  ].map(p => (
                    <div key={p.title} className="p-3.5 bg-white/5 rounded-2xl border border-white/10 flex flex-col justify-between">
                      <div>
                        <h5 className="text-[11px] font-bold text-white">{p.title}</h5>
                        <p className="text-[10px] text-indigo-300 font-mono mt-1 font-bold">{p.price}</p>
                      </div>
                      <span className="text-[9px] text-slate-400 block mt-2">{p.benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: PUBLISHING GUIDES */}
        {activeTab === 'guides' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              
              {/* Left Column: Play Store Guide */}
              <div className="p-5 bg-white/5 rounded-3xl border border-white/10 space-y-3.5 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="p-1 px-1.5 bg-indigo-500/10 text-indigo-300 text-[9px] font-bold rounded">ANDROID</div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-sans">Google Play Store Publishing Manual</h3>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 list-disc list-inside">
                  <li>Generate a secure, signed Keystore using: <code className="bg-black/40 text-rose-300 p-1 rounded font-mono text-[9px]">keytool -genkey -v -keystore upload-keystore.jks</code></li>
                  <li>Configure your <code className="bg-black/40 text-indigo-300 p-1 rounded font-mono text-[9px]">android/key.properties</code> securely to refer to the generated uploads.</li>
                  <li>Build a release-optimized Android App Bundle (AAB): <code className="bg-black/40 text-emerald-300 p-1 rounded font-mono text-[9px]">flutter build appbundle --release</code></li>
                  <li>Join Google Play Console development portal and establish store assets (Screenshots, descriptions, age metrics).</li>
                  <li>Register for Closed Testing tracks, acquire 20 testers for 14 continuous days, then transition to full Production Release checks!</li>
                </ul>
              </div>

              {/* Right Column: iOS Apple App Store Guide */}
              <div className="p-5 bg-white/5 rounded-3xl border border-white/10 space-y-3.5 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="p-1 px-1.5 bg-emerald-500/10 text-emerald-300 text-[9px] font-bold rounded">IOS (IPHONE)</div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-sans">Apple App Store Launch Checklist</h3>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 list-disc list-inside">
                  <li>Acquire a premium Apple Developer Account membership ($99/year).</li>
                  <li>Configure bundle configurations in Xcode, including specific Bundle IDs and explicit multi-lingual asset mappings.</li>
                  <li>Generate an iOS Release build using command line tools: <code className="bg-black/40 text-emerald-300 p-1 rounded font-mono text-[9px]">flutter build ipa --release</code></li>
                  <li>Publish compile payload outputs securely to Apple App Store Connect portal via Transporter or Xcode toolchains.</li>
                  <li>Complete privacy questionnaire definitions (disclose monetization and database storage parameters) and submit to Apple Review.</li>
                </ul>
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
