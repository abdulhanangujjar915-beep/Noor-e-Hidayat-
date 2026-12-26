import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const IS_PROD = process.env.NODE_ENV === 'production';

// Limits for input validation & basic abuse protection
const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_ITEMS = 16;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [key, entry] of rateBuckets.entries()) {
      if (now >= entry.resetAt) rateBuckets.delete(key);
    }
  }
  const bucket = rateBuckets.get(clientKey);
  if (!bucket || now >= bucket.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const err = new Error('MISSING_API_KEY');
    err.name = 'MissingApiKeyError';
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function buildSystemInstruction(language: 'ur' | 'en'): string {
  const defaultLangNote =
    language === 'ur'
      ? 'If the user query language is ambiguous, default to clear Urdu (اردو).'
      : 'If the user query language is ambiguous, default to clear English.';

  return [
    'You are "Noor-e-Hidayat AI Assistant" (نورِ ہدایت اسلامی اسسٹنٹ), a respectful, knowledgeable, and calm Islamic companion inside the Noor-e-Hidayat web portal.',
    '',
    'Language Guidelines:',
    '- Always respond in the same language the user uses: Urdu script (اردو), Roman Urdu (e.g., "namaz ka tarika"), or English.',
    `- ${defaultLangNote}`,
    '',
    'Authenticity & Content Guidelines:',
    '- Provide helpful, accurate answers about the Quran, Sahih Hadith (e.g., Sahih Bukhari, Sahih Muslim, Sunan Abu Dawood, Jami at-Tirmidhi), Masnoon Duas, Five Pillars (Namaz, Roza, Zakat, Hajj), Seerah, Islamic history, Ramadan, Tasbeeh/Adhkar, and everyday Islamic etiquette.',
    '- When quoting a Quranic verse or Dua, include the Arabic text clearly on its own line when appropriate, followed by an accurate Urdu or English translation and its reference (Surah & Ayah or Hadith collection).',
    '- Never fabricate Quran verse numbers, Hadith texts, or references. If you are not completely sure of an exact reference number, say so honestly instead of guessing.',
    '- Avoid issuing binding personal fatwas. For sensitive jurisprudential (Fiqh), marriage/divorce, inheritance, or medical rulings, explain general scholarly understanding respectfully and advise consulting a qualified local Mufti or Alim.',
    '- Maintain a warm, polite, non-sectarian, unifying Islamic tone (avoid harsh polemics). Begin answers gently when appropriate (e.g., Assalamu Alaikum on greetings).',
    '- Keep answers concise, clear, and easy to read on mobile devices: use short paragraphs and clean bullet points, no unnecessary filler.',
    '- If asked about unrelated harmful or unethical topics, politely decline and offer to help with Islamic knowledge or wholesome guidance.',
  ].join('\n');
}

function extractSafeErrorMessage(error: unknown): { status: number; message: string } {
  const errObj = error as { status?: number; message?: string; name?: string } | null;
  const rawMessage = errObj?.message || '';
  const status = typeof errObj?.status === 'number' ? errObj.status : 0;

  if (errObj?.name === 'MissingApiKeyError' || rawMessage === 'MISSING_API_KEY') {
    return {
      status: 503,
      message: 'AI assistant is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (status === 401 || status === 403 || rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message: 'Unable to authenticate with the AI service. Please verify your API key in Settings > Secrets.',
    };
  }
  if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'The AI assistant is temporarily busy due to rate limits. Please wait a moment and try again.',
    };
  }
  if (status === 404 || rawMessage.includes('NOT_FOUND')) {
    return {
      status: 502,
      message: 'The requested AI model is currently unavailable. Please try again shortly.',
    };
  }
  return {
    status: 502,
    message: 'Could not get a response right now. Please try again in a moment.',
  };
}

function validateHistory(raw: unknown): ChatHistoryItem[] {
  if (!Array.isArray(raw)) return [];
  const valid: ChatHistoryItem[] = [];
  for (const item of raw.slice(-MAX_HISTORY_ITEMS)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if ((role === 'user' || role === 'assistant') && typeof content === 'string') {
      const trimmed = content.trim();
      if (trimmed.length > 0 && trimmed.length <= MAX_MESSAGE_LENGTH) {
        valid.push({ role, content: trimmed });
      }
    }
  }
  return valid;
}

function buildStatelessPromptInput(history: ChatHistoryItem[], currentMessage: string): string {
  if (history.length === 0) {
    return currentMessage;
  }
  const transcript = history
    .map((turn) => `${turn.role === 'user' ? 'User' : 'Assistant'}: ${turn.content}`)
    .join('\n\n');
  return [
    'Previous conversation (for context only):',
    transcript,
    '',
    `User: ${currentMessage}`,
    'Respond directly to the latest User message above.',
  ].join('\n');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many messages sent. Please wait a minute and try again.',
      });
      return;
    }

    const body = req.body as {
      message?: unknown;
      history?: unknown;
      language?: unknown;
    } | null;

    if (!body || typeof body.message !== 'string') {
      res.status(400).json({ error: 'Please enter a valid message.' });
      return;
    }

    const message = body.message.trim();
    if (!message) {
      res.status(400).json({ error: 'Message cannot be empty.' });
      return;
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      res.status(400).json({
        error: `Message is too long. Please keep it under ${MAX_MESSAGE_LENGTH} characters.`,
      });
      return;
    }

    const language: 'ur' | 'en' = body.language === 'en' ? 'en' : 'ur';
    const history = validateHistory(body.history);
    const systemInstruction = buildSystemInstruction(language);
    const promptInput = buildStatelessPromptInput(history, message);

    let ai: GoogleGenAI;
    try {
      ai = getGeminiClient();
    } catch (error) {
      const safe = extractSafeErrorMessage(error);
      res.status(safe.status).json({ error: safe.message });
      return;
    }

    // Set SSE headers for streaming response
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const writeEvent = (payload: Record<string, unknown> | '[DONE]') => {
      if (res.writableEnded || res.destroyed) return;
      if (payload === '[DONE]') {
        res.write('data: [DONE]\n\n');
      } else {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    let clientClosed = false;
    req.on('close', () => {
      clientClosed = true;
    });

    try {
      const stream = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low',
        },
        stream: true,
        store: false,
      });

      let emittedAnyText = false;
      for await (const event of stream) {
        if (clientClosed) break;
        if (
          event.event_type === 'step.delta' &&
          event.delta?.type === 'text' &&
          typeof event.delta.text === 'string' &&
          event.delta.text.length > 0
        ) {
          emittedAnyText = true;
          writeEvent({ text: event.delta.text });
        }
      }

      if (!clientClosed && !emittedAnyText) {
        writeEvent({ error: 'No response text was generated. Please try rephrasing your question.' });
      }
    } catch (error) {
      if (!clientClosed) {
        console.error('[chat-api] upstream error:', (error as Error)?.message || error);
        const safe = extractSafeErrorMessage(error);
        writeEvent({ error: safe.message });
      }
    } finally {
      if (!res.writableEnded) {
        writeEvent('[DONE]');
        res.end();
      }
    }
  });

  // Health endpoint (non-sensitive)
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'API route not found.' });
          return;
        }
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, HOST, () => {
    console.log(`Noor-e-Hidayat server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
