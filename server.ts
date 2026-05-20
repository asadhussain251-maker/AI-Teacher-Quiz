import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Initialize Gemini client on the server
// The API key is sourced server-side from process.env.GEMINI_API_KEY.
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // Elegant fallback/graceful error handling if key is missing
    console.warn("GEMINI_API_KEY environment variable is not defined. AI features will operate with smart simulated fallbacks.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || 'MOCK_KEY_REPLACE',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

const ai = getGeminiClient();

// API endpoint 1: Explain a quiz answer (AI Teacher core)
app.post('/api/gemini/explain', async (req, res) => {
  try {
    const { question, userAnswer, correctAnswer, language, category, explanation } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        success: true,
        explanation: `[Simulated AI Teacher] Splendid! The correct answer is indeed "${correctAnswer}". Under the category "${category}", this displays key structural principles. (Setup your GEMINI_API_KEY in the Secrets panel to activate actual live generative tutoring!)`
      });
    }

    const languageInstruction = language === 'ur' ? 'Write Urdu in normal Urdu script.' :
                                language === 'ar' ? 'Write Arabic in clear Arabic script with vowel diacritics where helpful.' :
                                `Respond in the requested language code: ${language}.`;

    const prompt = `You are a warm, supportive, and world-class AI Teacher. Explain this quiz question and its scientific/historical reasoning.
Category: ${category}
Question: ${question}
User answered: ${userAnswer}
Correct answer: ${correctAnswer}
Original explanation hint: ${explanation}

Please write your explanation in the selected language: "${language}".
${languageInstruction}

Your response must be:
1. Warm, encouraging, and highly educational (act like an interactive tutor).
2. Clearly explain WHY "${correctAnswer}" is correct, and if the user was wrong, politely clarify their mistake in a supportive manner.
3. Keep it within 3-4 concise, beautiful paragraphs. Keep explanations polished, accurate, and deeply educational.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    const text = response.text || "Could not generate explanation.";
    res.json({ success: true, explanation: text });
  } catch (err: any) {
    console.error("Gemini Explain error:", err);
    res.status(500).json({ success: false, error: err.message || "Internal AI Server Error" });
  }
});

// API endpoint 2: AI Study Chat (Interactive AI Teacher Classroom Helper)
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { messages, language, userStats } = req.body;
    // messages: array of { role: 'user'|'model', text: string }
    
    if (!process.env.GEMINI_API_KEY) {
      const lastMsg = messages[messages.length - 1]?.text || 'Hello';
      return res.json({
        success: true,
        reply: `Hello there, scholar! I am your AI Teacher. Since GEMINI_API_KEY is not configured yet in the Settings secrets, here is an educational tip: "${lastMsg}" is a fascinating topic. Keep testing your knowledge with the current quiz modules!`
      });
    }

    const systemInstruction = `You are "AI Voice Teacher", an interactive, supportive personal tutor on the "AI Teacher Quiz" app.
Your goals:
- Answer students' educational questions kindly and guide them step-by-step.
- Present answers concisely in a way suitable for voice read-out (clear, engaging, conversational, and avoiding excessive nested bullet lists).
- Help the student study categories like Islamic Knowledge, World Politics, Current Affairs, World War History, General Knowledge, and AI/Tech.
- Current language preference is: "${language}". Always respond primary in this language.
- Keep responses friendly, encouraging, and under 150 words if possible for easy digest.`;

    // Map system to chats parameters
    const contents = messages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const reply = response.text || "I apologize, but I couldn't formulate a reply. Please try again.";
    res.json({ success: true, reply });
  } catch (err: any) {
    console.error("Gemini Chat error:", err);
    res.status(500).json({ success: false, error: err.message || "Internal AI Chat Error" });
  }
});

// API endpoint 3: AI Dynamic Question Generator (For customized quizzes)
app.post('/api/gemini/generate-question', async (req, res) => {
  try {
    const { category, subcategory, language } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      // Return a simulated high-quality AI generated question
      const randomId = 'ai-gen-' + Math.floor(Math.random() * 1000);
      return res.json({
        success: true,
        question: {
          id: randomId,
          category: category || 'general-knowledge',
          subcategory: subcategory || 'AI Generated',
          type: 'mcq',
          questionText: `Which of the following describes a key objective of localized modern artificial intelligence?`,
          choices: [
            'Simulating neural structures via biological links',
            'Enabling highly personalized multi-lingual educational experiences',
            'Exposing sensitive API keys directly in local client bundles',
            'Preventing users from accessing offline progress parameters'
          ],
          correctAnswer: 'Enabling highly personalized multi-lingual educational experiences',
          explanation: 'AI models can dynamically translate and optimize content delivery to suit the unique demographic of global learners.',
          translations: {
            es: {
              questionText: '¿Cuál de los siguientes describe un objetivo clave de la inteligencia artificial moderna localizada?',
              choices: [
                'Simulación de estructuras neuronales mediante enlaces biológicos',
                'Habilitación de experiencias educativas multilingües altamente personalizadas',
                'Exposición directa de claves de API confidenciales en paquetes cliente locales',
                'Evitar que los usuarios accedan a los parámetros de progreso sin conexión'
              ],
              correctAnswer: 'Habilitación de experiencias educativas multilingües altamente personalizadas',
              explanation: 'Los modelos de IA pueden traducir dinámicamente el contenido para adaptarse al perfil de aprendizaje de cada alumno.'
            }
          }
        }
      });
    }

    const prompt = `Generate a brand new, highly accurate educational quiz question for the category: "${category}" and subcategory: "${subcategory}".
The question should be formatted as a single JSON object conforming to this schema:
{
  "type": "mcq" | "boolean" | "fill",
  "questionText": "The question in English",
  "choices": ["Option A", "Option B", "Option C", "Option D"] (only if type is "mcq"),
  "correctAnswer": "Exact string of correct answer in English",
  "explanation": "A short, engaging explanation in English.",
  "translations": {
    "es": { "questionText": "...", "choices": ["..."], "correctAnswer": "...", "explanation": "..." },
    "ur": { "questionText": "...", "choices": ["..."], "correctAnswer": "...", "explanation": "..." },
    "ar": { "questionText": "...", "choices": ["..."], "correctAnswer": "...", "explanation": "..." },
    "pt": { "questionText": "...", "choices": ["..."], "correctAnswer": "...", "explanation": "..." }
  }
}

Guidelines for quality:
- Ensure historical/religious facts are completely verified and accurate.
- Format the JSON precisely, without any outer markdown wrapper or comments, so it is parseable.
- Generate translation text appropriately for other languages (Spanish, Urdu, Arabic, Portuguese).
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.8,
      }
    });

    const responseText = response.text || "{}";
    const cleanJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const questionData = JSON.parse(cleanJson);
    questionData.id = 'ai-gen-' + Math.floor(Math.random() * 10000);
    questionData.category = category || 'general-knowledge';
    questionData.subcategory = subcategory || 'AI Generated';

    res.json({ success: true, question: questionData });
  } catch (err: any) {
    console.error("Generate question error:", err);
    res.status(500).json({ success: false, error: err.message || "Failed to generate dynamic AI Q" });
  }
});

// Configure Vite or Static server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Teacher Quiz server listening on port ${PORT}`);
  });
}

startServer();
