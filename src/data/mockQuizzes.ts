import { Question, QuizCategory, LocalizedUIStrings } from '../types';

export const mockCategories: QuizCategory[] = [
  {
    id: 'islamic-knowledge',
    name: 'Islamic Knowledge',
    icon: 'Moon',
    description: 'Explore Quran, Hadith, Seerah, Islamic History, and Ethics.',
    color: 'from-emerald-500 to-teal-700 font-medium',
    subcategories: ['Quran Quiz', 'Hadith Quiz', 'Prophets', 'Sahaba', 'Islamic History', 'Namaz']
  },
  {
    id: 'world-politics',
    name: 'World Politics',
    icon: 'Globe',
    description: 'Test your understanding of Leaders, Treaties, and Global Systems.',
    color: 'from-indigo-500 to-blue-700 font-medium',
    subcategories: ['World Leaders', 'International Relations', 'Political Systems', 'United Nations']
  },
  {
    id: 'current-affairs',
    name: 'Current Affairs',
    icon: 'TrendingUp',
    description: 'Dynamic local & global news, Sports, Economy, and Technical shifts.',
    color: 'from-amber-500 to-orange-700 font-medium',
    subcategories: ['International News', 'Sports News', 'Technology News', 'Economic Updates']
  },
  {
    id: 'world-war-history',
    name: 'World War History',
    icon: 'ShieldAlert',
    description: 'Major campaigns, treaties, battles, and military strategists.',
    color: 'from-rose-500 to-red-700 font-medium',
    subcategories: ['World War 1', 'World War 2', 'Cold War', 'Historical Alliances']
  },
  {
    id: 'general-knowledge',
    name: 'General Knowledge',
    icon: 'Award',
    description: 'Capitals, Astronomy, Space Exploration, and World Geography.',
    color: 'from-cyan-500 to-indigo-700 font-medium',
    subcategories: ['Countries & Capitals', 'Geometry & Space Tech', 'Famous Personalities']
  },
  {
    id: 'ai-and-technology',
    name: 'AI & Math Extra',
    icon: 'Cpu',
    description: 'Computing sciences, machine learning limits, and Algebra.',
    color: 'from-fuchsia-500 to-purple-700 font-medium',
    subcategories: ['AI & Technology', 'Mathematics', 'English Grammar', 'Computer Science']
  }
];

export const initialQuestions: Question[] = [
  // ISLAMIC KNOWLEDGE
  {
    id: 'q-islam-1',
    category: 'islamic-knowledge',
    subcategory: 'Quran Quiz',
    type: 'mcq',
    questionText: 'In which holy month was the Holy Quran first revealed to Prophet Muhammad (PBUH)?',
    choices: ['Rajab', 'Shaban', 'Ramadan', 'Dhul-Hijjah'],
    correctAnswer: 'Ramadan',
    explanation: 'The Quran was first revealed during the month of Ramadan in the year 610 CE, specifically on the Night of Decree (Laylat al-Qadr).',
    translations: {
      ur: {
        questionText: 'قرآن پاک کا نزول حضرت محمد صلی اللہ علیہ و آلہ وسلم پر کس بابرکت مہینے میں شروع ہوا؟',
        choices: ['رجب', 'شعبان', 'رمضان', 'ذوالحجہ'],
        correctAnswer: 'رمضان',
        explanation: 'قرآن مجید کا نزول پہلی بار رمضان المبارک کے مہینے میں سنہ 610 عیسوی میں ہوا، جو کہ لیلۃ القدر کی مبارک رات تھی۔'
      },
      ar: {
        questionText: 'في أي شهر هجري نزل القرآن الكريم لأول مرة على النبي محمد صلى الله عليه وسلم؟',
        choices: ['رجب', 'شعبان', 'رمضان', 'ذوالحجة'],
        correctAnswer: 'رمضان',
        explanation: 'نزل القرآن الكريم لأول مرة في شهر رمضان المبارك عام 610 م، وتحديداً في ليلة القدر.'
      },
      es: {
        questionText: '¿En qué mes sagrado se reveló por primera vez el Santo Corán al Profeta Muhammad (PBUH)?',
        choices: ['Rajab', 'Shaban', 'Ramadán', 'Dhul-Hijjah'],
        correctAnswer: 'Ramadán',
        explanation: 'El Corán fue revelado por primera vez durante el mes de Ramadán en el año 610 d.C., concretamente en la Noche del Destino.'
      },
      pt: {
        questionText: 'Em qual mês sagrado o Alcorão Sagrado foi revelado pela primeira vez ao Profeta Muhammad (PECE)?',
        choices: ['Rajab', 'Shaban', 'Ramadã', 'Dhul-Hijjah'],
        correctAnswer: 'Ramadã',
        explanation: 'O Alcorão foi revelado pela primeira vez durante o mês do Ramadã no ano 610 d.C., especificamente na Noite do Destino.'
      }
    }
  },
  {
    id: 'q-islam-2',
    category: 'islamic-knowledge',
    subcategory: 'Prophets',
    type: 'boolean',
    questionText: 'Prophet Ibrahim (A.S.) is known historically as Abul-Anbiya (Father of the Prophets).',
    correctAnswer: 'True',
    explanation: 'Prophet Ibrahim (A.S.) is referred to as "Abul-Anbiya" (Father of the Prophets) because many subsequent prophets emerged from his progeny, including Ismail (A.S.), Ishaq (A.S.), Yaqub (A.S.), Yusuf (A.S.), Musa (A.S.), Isa (A.S.), and Muhammad (PBUH).',
    translations: {
      ur: {
        questionText: 'حضرت ابراہیم علیہ السلام کو تاریخ میں ابوالانبیاء (انبیاء کا باپ) کہا جاتا ہے۔',
        correctAnswer: 'True',
        explanation: 'حضرت ابراہیم علیہ السلام کو "ابوالانبیاء" اس لیے کہا جاتا ہے کیونکہ ان کی نسل سے بہت سے انبیائے کرام تشریف لائے، جن میں حضرت اسماعیل، اسحاق، یعقوب اور محمد صلی اللہ علیہ وسلم شامل ہیں۔'
      },
      ar: {
        questionText: 'يُلقّب النبي إبراهيم عليه السلام تاريخياً بـ "أبو الأنبياء".',
        correctAnswer: 'True',
        explanation: 'يُعرف النبي إبراهيم عليه السلام بأبي الأنبياء لأن العديد من الأنبياء من بعده جاؤوا من ذريته، كإسماعيل وإسحاق ويعقوب وموسى وعيسى ومحمد صلوات الله عليهم.'
      },
      es: {
        questionText: 'El Profeta Ibrahim (A.S.) es conocido históricamente como Abul-Anbiya (Padre de los Profetas).',
        correctAnswer: 'True',
        explanation: 'El Profeta Ibrahim (A.S.) es llamado "Padre de los Profetas" porque muchos profetas posteriores surgieron de su descendencia.'
      },
      pt: {
        questionText: 'O Profeta Ibrahim (A.S.) é conhecido historicamente como Abul-Anbiya (Pai dos Profetas).',
        correctAnswer: 'True',
        explanation: 'O Profeta Ibrahim (A.S.) é chamado de "Pai dos Profetas" porque muitos profetas subsequentes surgiram de sua linhagem.'
      }
    }
  },
  {
    id: 'q-islam-3',
    category: 'islamic-knowledge',
    subcategory: 'Namaz',
    type: 'fill',
    questionText: 'How many times does an adult Muslim perform the obligatory prayers (Salah) in a single day?',
    correctAnswer: '5',
    explanation: 'There are five daily obligatory prayers in Islam: Fajr, Dhuhr, Asr, Maghrib, and Isha.',
    translations: {
      ur: {
        questionText: 'ایک بالغ مسلمان دن میں کتنی مرتبہ فرض نماز ادا کرتا ہے؟',
        correctAnswer: '5',
        explanation: 'اسلام میں پانچ وقت کی نمازیں فرض ہیں: فجر، ظہر، عصر، مغرب، اور عشاء۔'
      },
      ar: {
        questionText: 'كم عدد الصلوات المفروضة على المسلم البالغ في اليوم الواحد؟',
        correctAnswer: '5',
        explanation: 'الصلوات المفروضة يومياً خمس صلوات وهي: الفجر، والظهر، والعصر، والمغرب، والعشاء.'
      },
      es: {
        questionText: '¿Cuántas veces al día realiza un musulmán adulto las oraciones obligatorias (Salah)?',
        correctAnswer: '5',
        explanation: 'Hay cinco oraciones diarias obligatorias en el Islam: Fajr, Dhuhr, Asr, Maghrib e Isha.'
      },
      pt: {
        questionText: 'Quantas vezes ao dia um muçulmano adulto realiza as orações obrigatórias (Salah)?',
        correctAnswer: '5',
        explanation: 'Existem cinco orações diárias obrigatórias no Islã: Fajr, Dhuhr, Asr, Maghrib e Isha.'
      }
    }
  },

  // WORLD POLITICS
  {
    id: 'q-politics-1',
    category: 'world-politics',
    subcategory: 'United Nations',
    type: 'mcq',
    questionText: 'Which organ of the United Nations is primarily responsible for maintaining international peace and security?',
    choices: ['General Assembly', 'Security Council', 'Economic and Social Council', 'Secretariat'],
    correctAnswer: 'Security Council',
    explanation: 'The Security Council consists of 15 members (5 permanent and 10 non-permanent) and has the power to issue binding resolutions to preserve peace.',
    translations: {
      ur: {
        questionText: 'اقوام متحدہ کا کون سا ادارہ بنیادی طور پر بین الاقوامی امن اور سلامتی برقرار رکھنے کا ذمہ دار ہے؟',
        choices: ['جنرل اسمبلی', 'سلامتی کونسل', 'اقتصادی اور سماجی کونسل', 'سیکرٹریٹ'],
        correctAnswer: 'سلامتی کونسل',
        explanation: 'سلامتی کونسل 15 ارکان (5 مستقل اور 10 غیر مستقل) پر مشتمل ہوتی ہے اور اس کے پاس امن کے لیے لازمی قراردادیں جاری کرنے کا اختیار ہوتا ہے۔'
      },
      ar: {
        questionText: 'أي من أجهزة الأمم المتحدة هو المسؤول الأول عن حفظ السلم والأمن الدوليين؟',
        choices: ['الجمعية العامة', 'مجلس الأمن', 'المجلس الاقتصادي والاجتماعي', 'الأمانة العامة'],
        correctAnswer: 'مجلس الأمن',
        explanation: 'يتكون مجلس الأمن من 15 عضواً (5 دائمين و10 غير دائمين) وله سلطة إصدار قرارات ملزمة لحماية السلام.'
      },
      es: {
        questionText: '¿Qué órgano de las Naciones Unidas es el principal responsable de mantener la paz y la seguridad internacionales?',
        choices: ['Asamblea General', 'Consejo de Seguridad', 'Consejo Económico y Social', 'Secretaría'],
        correctAnswer: 'Consejo de Seguridad',
        explanation: 'El Consejo de Seguridad está compuesto por 15 miembros (5 permanentes y 10 no permanentes) y puede dictar resoluciones vinculantes.'
      },
      pt: {
        questionText: 'Qual órgão das Nações Unidas é o principal responsável pela manutenção da paz e segurança internacionais?',
        choices: ['Assembleia Geral', 'Conselho de Segurança', 'Conselho Econômico e Social', 'Secretariado'],
        correctAnswer: 'Conselho de Segurança',
        explanation: 'O Conselho de Segurança é composto por 15 membros (5 permanentes e 10 não permanentes) e tem o poder de emitir resoluções vinculativas.'
      }
    }
  },

  // WORLD WAR HISTORY
  {
    id: 'q-history-1',
    category: 'world-war-history',
    subcategory: 'World War 2',
    type: 'mcq',
    questionText: 'The historic D-Day landings of Allied forces during World War II took place in which French region?',
    choices: ['Normandy', 'Brittany', 'Provence', 'Alsace'],
    correctAnswer: 'Normandy',
    explanation: 'D-Day took place on June 6, 1944, when Allied forces launched Operation Overlord, landing on Caen and Normandy beaches.',
    translations: {
      ur: {
        questionText: 'دوسری جنگ عظیم کے دوران اتحادی افواج کی تاریخی ڈی-ڈے (D-Day) لینڈنگ فرانس کے کس علاقے میں ہوئی تھی؟',
        choices: ['نورمنڈی', 'بریٹانی', 'پروونس', 'الساس'],
        correctAnswer: 'نورمنڈی',
        explanation: 'ڈی-ڈے 6 جون 1944 کو وقوع پذیر ہوا جب اتحادیوں نے آپریشن اوور لارڈ کا آغاز کیا اور نورمنڈی کے ساحلوں پر اترے۔'
      },
      ar: {
        questionText: 'أين حدثت إنزالات "يوم النصر" (D-Day) الشهيرة لقوات الحلفاء في فرنسا خلال الحرب العالمية الثانية؟',
        choices: ['نورماندي', 'بريتاني', 'بروفانس', 'الألزاس'],
        correctAnswer: 'نورماندي',
        explanation: 'وقع إنزال يوم النصر في 6 يونيو 1944 حيث أطلق الحلفاء عملية "أوفرلورد" وحط جنودهم على شواطئ نورماندي.'
      },
      es: {
        questionText: '¿En qué región francesa tuvieron lugar los históricos desembarcos del Día D durante la Segunda Guerra Mundial?',
        choices: ['Normandía', 'Bretaña', 'Provenza', 'Alsacia'],
        correctAnswer: 'Normandía',
        explanation: 'El Día D ocurrió el 6 de junio de 1944, cuando las fuerzas aliadas lanzaron la Operación Overlord en las playas de Normandía.'
      },
      pt: {
        questionText: 'Os históricos desembarques do Dia D das forças aliadas durante a Segunda Guerra Mundial ocorreram em qual região francesa?',
        choices: ['Normandia', 'Bretanha', 'Provença', 'Alsácia'],
        correctAnswer: 'Normandia',
        explanation: 'O Dia D ocorreu em 6 de junho de 1944, quando as forças aliadas lançaram a Operação Overlord, desembarcando nas praias da Normandia.'
      }
    }
  },

  // GENERAL KNOWLEDGE
  {
    id: 'q-gk-1',
    category: 'general-knowledge',
    subcategory: 'Countries & Capitals',
    type: 'fill',
    questionText: 'What is the capital city of Australia?',
    correctAnswer: 'Canberra',
    explanation: 'Canberra was chosen as the federal capital of Australia in 1908 as a compromise between rival cities Sydney and Melbourne.',
    translations: {
      ur: {
        questionText: 'آسٹریلیا کے دارالحکومت کا نام کیا ہے؟',
        correctAnswer: 'Canberra',
        explanation: 'کینبرا کو 1908 میں سڈنی اور میلبورن کے درمیان تصفیے کے طور پر وفاقی دارالحکومت منتخب کیا گیا تھا۔'
      },
      ar: {
        questionText: 'ما هي عاصمة أستراليا؟',
        correctAnswer: 'Canberra',
        explanation: 'تم اختيار كانبرا عاصمة لأستراليا في عام 1908 كحل وسط بين مدينتي سيدني وملبورن المتنافستين.'
      },
      es: {
        questionText: '¿Cuál es la capital de Australia?',
        correctAnswer: 'Canberra',
        explanation: 'Canberra fue elegida capital federal de Australia en 1908 como un compromiso entre las ciudades rivales de Sídney y Melbourne.'
      },
      pt: {
        questionText: 'Qual é a capital da Austrália?',
        correctAnswer: 'Canberra',
        explanation: 'Canberra foi escolhida como capital federal da Austrália em 1908 como um acordo entre as cidades rivais de Sydney e Melbourne.'
      }
    }
  },

  // EXTRA CATEGORY - AI/TECH
  {
    id: 'q-ai-1',
    category: 'ai-and-technology',
    subcategory: 'AI & Technology',
    type: 'boolean',
    questionText: 'Neural networks are biological synapses cloned computer-mechanic units that process data exactly like living cells.',
    correctAnswer: 'False',
    explanation: 'Artificial Neural Networks are mathematical models inspired by structural organizations of biological brains, but their functions and implementations are fully computational calculations, not biological clones or living materials.',
    translations: {
      ur: {
        questionText: 'نیورل نیٹ ورکس دراصل بائیولوجیکل خلیے ہیں جو جانداروں کی طرح معلومات پروسیس کرتے ہیں۔',
        correctAnswer: 'False',
        explanation: 'مصنوعی نیورل نیٹ ورکس ریاضیاتی ماڈلز ہیں جو دماغ کی کارکردگی سے متاثر ہو کر بنائے گئے ہیں، یہ کوئی جاندار خلیے نہیں ہیں۔'
      },
      ar: {
        questionText: 'الشبكات العصبونية الاصطناعية هي خلايا بيولوجية مستنسخة تعمل تماماً مثل الخلايا الحية للإنسان.',
        correctAnswer: 'False',
        explanation: 'الشبكات العصبونية هي نماذج رياضية برمجية مستوحاة من الدماغ البشري، ولكنها حسابات رقمية بحتة وليست خلايا حية بيولوجية.'
      },
      es: {
        questionText: 'Las redes neuronales artificiales son células biológicas clonadas que procesan información exactamente como células vivas.',
        correctAnswer: 'False',
        explanation: 'Las redes neuronales artificiales son modelos matemáticos inspirados en la estructura cerebral, pero son completamente digitales y no biológicos.'
      },
      pt: {
        questionText: 'As redes neurais artificiais são células biológicas clonadas que processam dados exatamente como células vivas.',
        correctAnswer: 'False',
        explanation: 'As redes neurais artificiais são modelos matemáticos inspirados na organização cerebral, mas são totalmente computacionais e não biológicos.'
      }
    }
  }
];

export const mockBadges = [
  { id: 'badge-novice', title: 'Knowledge Explorer', description: 'Complete your first education lesson', icon: 'Compass', requiredXp: 10, unlocked: false },
  { id: 'badge-streak', title: 'Daily Devotee', description: 'Reach a streak of 3 active study days', icon: 'Flame', requiredXp: 50, unlocked: false },
  { id: 'badge-scholar', title: 'AI Scholar', description: 'Earn a total of 200 XP points with the tutor', icon: 'BookOpen', requiredXp: 200, unlocked: false },
  { id: 'badge-master', title: 'Quiz Master', description: 'Earn a total of 500 XP points across categories', icon: 'Crown', requiredXp: 500, unlocked: false }
];

export const mockLeaderboard = [
  { rank: 1, name: 'Sajid Al-Khalil', xp: 1250, country: 'SA', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop' },
  { rank: 2, name: 'Elena Rostova', xp: 980, country: 'ES', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&fit=crop' },
  { rank: 3, name: 'Asad Hussain', xp: 810, country: 'PK', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop' },
  { rank: 4, name: 'Clara Silva', xp: 750, country: 'BR', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&fit=crop' },
  { rank: 5, name: 'Tariq Mahmood', xp: 620, country: 'PK', avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=100&fit=crop' }
];

export const localizedUI: { [key: string]: LocalizedUIStrings } = {
  en: {
    title: 'AI Teacher Quiz',
    startQuiz: 'Start Quiz Challenge',
    categories: 'Quiz Categories',
    aiTeacher: 'AI Language Tutor',
    adminPortal: 'Admin & Dev Board',
    leaderboard: 'Hall of Fame',
    settings: 'App Settings',
    xp: 'XP',
    coins: 'Coins',
    streak: 'Streak',
    level: 'LVL',
    selectLanguage: 'Select Language',
    next: 'Next',
    submit: 'Submit Answer',
    correct: 'Splendid! Correct Answer',
    incorrect: 'Keep Learning!',
    aiExplanation: 'AI Teacher Explanation',
    badges: 'Acquired Badges',
    dailyChallenge: 'Daily Islamic Quiz',
    rapidFire: 'Rapid Fire Word Match',
    multiplayer: 'Simulated Live Battle',
    askAi: 'Ask anything to your AI Teacher...',
    weakSubjects: 'Sub-optimal Subjects',
    recommendations: 'Recommended for You'
  },
  ur: {
    title: 'اے آئی ٹیچر کوئز',
    startQuiz: 'کوز چیلنج شروع کریں',
    categories: 'کوئز کیٹگریز',
    aiTeacher: 'اے آئی زبان استاد',
    adminPortal: 'ایڈمن اور ڈیولپر بورڈ',
    leaderboard: 'عالمی درجہ بندی',
    settings: 'ایپ سیٹنگز',
    xp: 'ایکس پی',
    coins: 'سکے',
    streak: 'سلسلہ',
    level: 'لیول',
    selectLanguage: 'زبان منتخب کریں',
    next: 'اگلا',
    submit: 'جواب جمع کریں',
    correct: 'بہت خوب! درست جواب',
    incorrect: 'سیکھتے رہیں!',
    aiExplanation: 'مصنوعی ذہانت استاد کی وضاحت',
    badges: 'حاصل کردہ بیجز',
    dailyChallenge: 'روزانہ اسلامی کوئز',
    rapidFire: 'تیز رفتار راؤنڈ',
    multiplayer: 'لائیو مقابلہ موڈ',
    askAi: 'اپنے اے آئی استاد سے کچھ بھی پڑھیں...',
    weakSubjects: 'مزید توجہ طلب مضامین',
    recommendations: 'آپ کے لیے سفارشی کوئز'
  },
  ar: {
    title: 'مسابقة معلم الذكاء الاصطناعي',
    startQuiz: 'ابدأ تحدي المسابقة',
    categories: 'أقسام المسابقات',
    aiTeacher: 'معلم الذكاء الاصطناعي',
    adminPortal: 'لوحة الإشراف والتطوير',
    leaderboard: 'قائمة المتصدرين',
    settings: 'إعدادات التطبيق',
    xp: 'نقاط خبرة',
    coins: 'العملات',
    streak: 'التتالي',
    level: 'المستوى',
    selectLanguage: 'اختر اللغة',
    next: 'التالي',
    submit: 'إرسال الإجابة',
    correct: 'رائع! إجابة صحيحة',
    incorrect: 'استمر في المحاولة!',
    aiExplanation: 'تفسير معلم الذكاء الاصطناعي',
    badges: 'الشارات المكتسبة',
    dailyChallenge: 'التحدي الإسلامي اليومي',
    rapidFire: 'الوضع السريع',
    multiplayer: 'تحدي لاعبين مباشر',
    askAi: 'اسأل معلم الذكاء الاصطناعي أي شيء...',
    weakSubjects: 'المواضيع الضعيفة لتطويرها',
    recommendations: 'موصى به لك خصيصاً'
  },
  es: {
    title: 'AI Teacher Quiz',
    startQuiz: 'Comenzar Desafío',
    categories: 'Categorías de Quiz',
    aiTeacher: 'Tutor de IA Integrado',
    adminPortal: 'Consola Administrador',
    leaderboard: 'Tabla de Clasificación',
    settings: 'Ajustes del Sistema',
    xp: 'XP',
    coins: 'Monedas',
    streak: 'Racha',
    level: 'Nivel',
    selectLanguage: 'Seleccionar Idioma',
    next: 'Siguiente',
    submit: 'Enviar Respuesta',
    correct: '¡Excelente! Respuesta Correcta',
    incorrect: '¡Sigue Aprendiendo!',
    aiExplanation: 'Explicación de la Profesora IA',
    badges: 'Insignias Ganadas',
    dailyChallenge: 'Desafío Diario Islámico',
    rapidFire: 'Ronda de Fuego Rápido',
    multiplayer: 'Batalla Multijugador',
    askAi: 'Pregúntale algo a tu Tutor de IA...',
    weakSubjects: 'Temas para Fortalecer',
    recommendations: 'Recomendado para Ti'
  },
  pt: {
    title: 'AI Teacher Quiz',
    startQuiz: 'Começar o Desafio',
    categories: 'Categorias do Quiz',
    aiTeacher: 'Tutor de IA Explicativo',
    adminPortal: 'Painel do Desenvolvedor',
    leaderboard: 'Classificação Geral',
    settings: 'Configurações',
    xp: 'XP',
    coins: 'Moedas',
    streak: 'Recorde',
    level: 'Nível',
    selectLanguage: 'Selecionar Idioma',
    next: 'Avançar',
    submit: 'Enviar Resposta',
    correct: 'Excelente! Resposta Correta',
    incorrect: 'Continue Aprendendo!',
    aiExplanation: 'Explicação do Professor IA',
    badges: 'Emblemas Conquistados',
    dailyChallenge: 'Quiz Islâmico Diário',
    rapidFire: 'Fogo Rápido',
    multiplayer: 'Duelo Cooperativo',
    askAi: 'Pergunte qualquer coisa ao Professor IA...',
    weakSubjects: 'Temas em Desenvolvimento',
    recommendations: 'Recomendado para Você'
  }
};
