import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Sparkles,
  X,
  Send,
  Trash2,
  Copy,
  Check,
  FolderPlus,
  Square,
  RotateCcw,
  AlertCircle,
  MessageCircle,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  isError?: boolean;
}

const STORAGE_KEY = 'noor_ai_chat_history_v1';
const MAX_STORED_MESSAGES = 40;

const QUICK_PROMPTS_UR = [
  'نماز میں خشوع کیسے پیدا کریں؟',
  'رزق اور برکت کی مسنون دعا بتائیں',
  'زکوٰۃ کا نصاب اور شرح کیا ہے؟',
  'صبح اور شام کے مسنون اذکار',
];

const QUICK_PROMPTS_EN = [
  'How to build focus (Khushu) in Salah?',
  'Share a Masnoon Dua for sustenance & barakah',
  'What is the Nisab and rate for Zakat?',
  'Authentic morning & evening Adhkar',
];

function containsArabicScript(text: string): boolean {
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text);
}

function isPredominantlyArabicVerse(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return false;
  // Detect Arabic diacritics (tashkeel) or Quranic symbols, strong indicator of an Arabic ayah/dua line
  const hasTashkeel = /[\u064B-\u065F\u0670\u06D6-\u06ED]/.test(trimmed);
  const arabicChars = (trimmed.match(/[\u0600-\u06FF]/g) || []).length;
  const nonSpaceChars = trimmed.replace(/\s+/g, '').length;
  return hasTashkeel && nonSpaceChars > 0 && arabicChars / nonSpaceChars > 0.7;
}

function renderInlineBold(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-bold text-[#17324D]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

function SafeMessageContent({ text, isUser }: { text: string; isUser: boolean }) {
  if (isUser) {
    const isRtl = containsArabicScript(text);
    return (
      <p
        dir={isRtl ? 'rtl' : 'auto'}
        className={`text-[15px] leading-relaxed whitespace-pre-wrap break-words ${isRtl ? 'font-urdu leading-loose text-right' : 'text-left'}`}
      >
        {text}
      </p>
    );
  }

  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Bullet list group
    if (/^[-•*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-•*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-•*]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="space-y-1.5 my-2">
          {items.map((item, idx) => {
            const itemRtl = containsArabicScript(item);
            return (
              <li
                key={`li-${idx}`}
                dir={itemRtl ? 'rtl' : 'auto'}
                className={`flex items-start gap-2 text-[15px] text-[#1E364D] ${itemRtl ? 'font-urdu leading-[2.1] text-right' : 'leading-relaxed text-left'}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A44C] mt-2.5 flex-shrink-0" />
                <span className="min-w-0 flex-1">{renderInlineBold(item, `li-${i}-${idx}`)}</span>
              </li>
            );
          })}
        </ul>
      );
      continue;
    }

    // Standalone Arabic verse / Dua highlight block
    if (isPredominantlyArabicVerse(trimmed)) {
      blocks.push(
        <div
          key={`ar-${i}`}
          dir="rtl"
          className="my-2.5 px-3.5 py-2.5 rounded-xl bg-[#FCF9F2] border border-[#C9A44C]/35 border-r-4 border-r-[#C9A44C] font-amiri text-[21px] sm:text-[22px] leading-[2.05] text-[#17324D] text-right break-words"
        >
          {trimmed}
        </div>
      );
      i += 1;
      continue;
    }

    // Regular paragraph or markdown heading line
    const cleanedHeading = trimmed.startsWith('### ')
      ? trimmed.slice(4)
      : trimmed.startsWith('## ')
        ? trimmed.slice(3)
        : null;

    if (cleanedHeading) {
      const hRtl = containsArabicScript(cleanedHeading);
      blocks.push(
        <p
          key={`h-${i}`}
          dir={hRtl ? 'rtl' : 'auto'}
          className={`text-[15px] font-bold text-[#17324D] mt-2.5 mb-1 ${hRtl ? 'font-urdu leading-loose text-right' : 'text-left'}`}
        >
          {renderInlineBold(cleanedHeading, `h-${i}`)}
        </p>
      );
      i += 1;
      continue;
    }

    const pRtl = containsArabicScript(trimmed);
    blocks.push(
      <p
        key={`p-${i}`}
        dir={pRtl ? 'rtl' : 'auto'}
        className={`text-[15px] text-[#1E364D] my-1.5 break-words ${pRtl ? 'font-urdu leading-[2.15] text-right' : 'leading-relaxed text-left'}`}
      >
        {renderInlineBold(trimmed, `p-${i}`)}
      </p>
    );
    i += 1;
  }

  return <div>{blocks}</div>;
}

function loadSavedMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (m) =>
          m &&
          typeof m.id === 'string' &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string'
      )
      .slice(-MAX_STORED_MESSAGES);
  } catch {
    return [];
  }
}

export const IslamicChatbot: React.FC = () => {
  const { language, currentPlayingAyat, openSaveModal, showToast } = useApp();
  const { currentTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadSavedMessages());
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      const toStore = messages.filter((m) => !m.isError && m.content.trim().length > 0).slice(-MAX_STORED_MESSAGES);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isStreaming]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => textareaRef.current?.focus(), 120);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  }, []);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isStreaming) return;

      setLastFailedPrompt(null);
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }

      const historyPayload = messages
        .filter((m) => !m.isError && m.content.trim().length > 0)
        .slice(-14)
        .map((m) => ({ role: m.role, content: m.content }));

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: trimmed,
        createdAt: new Date().toISOString(),
      };

      const assistantId = `a-${Date.now() + 1}`;
      const assistantPlaceholder: ChatMessage = {
        id: assistantId,
        role: 'assistant',
        content: '',
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMsg, assistantPlaceholder]);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            history: historyPayload,
            language,
          }),
          signal: controller.signal,
        });

        const contentType = res.headers.get('content-type') || '';

        if (!res.ok || !contentType.includes('text/event-stream')) {
          let errText =
            language === 'ur'
              ? 'معذرت، اس وقت جواب موصول نہیں ہو سکا۔ دوبارہ کوشش کریں۔'
              : 'Sorry, could not get a response right now. Please try again.';
          try {
            const errJson = await res.json();
            if (errJson && typeof errJson.error === 'string') {
              errText = errJson.error;
            }
          } catch {
            // Keep default message
          }
          setLastFailedPrompt(trimmed);
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, content: errText, isError: true } : m))
          );
          return;
        }

        const reader = res.body?.getReader();
        if (!reader) {
          throw new Error('Missing response stream.');
        }

        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';
        let streamError: string | null = null;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine.startsWith('data:')) continue;
            const dataStr = trimmedLine.slice(5).trim();
            if (!dataStr || dataStr === '[DONE]') continue;

            try {
              const parsed = JSON.parse(dataStr) as { text?: string; error?: string };
              if (typeof parsed.error === 'string') {
                streamError = parsed.error;
              } else if (typeof parsed.text === 'string') {
                accumulated += parsed.text;
                const snapshot = accumulated;
                setMessages((prev) =>
                  prev.map((m) => (m.id === assistantId ? { ...m, content: snapshot } : m))
                );
              }
            } catch {
              // Ignore malformed SSE chunk
            }
          }
        }

        if (streamError && !accumulated) {
          setLastFailedPrompt(trimmed);
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, content: streamError!, isError: true } : m))
          );
        } else if (streamError) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: `${accumulated}\n\n${streamError}`, isError: true } : m
            )
          );
        } else if (!accumulated.trim()) {
          setLastFailedPrompt(trimmed);
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    content:
                      language === 'ur'
                        ? 'جواب موصول نہیں ہوا۔ براہ کرم اپنا سوال دوبارہ پوچھیں۔'
                        : 'No answer was returned. Please try asking again.',
                    isError: true,
                  }
                : m
            )
          );
        }
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') {
          setMessages((prev) =>
            prev.filter((m) => !(m.id === assistantId && m.content.trim().length === 0))
          );
          return;
        }
        setLastFailedPrompt(trimmed);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content:
                    language === 'ur'
                      ? 'انٹرنیٹ یا سرور سے رابطہ نہیں ہو سکا۔ دوبارہ کوشش کریں۔'
                      : 'Network error while reaching the assistant. Please try again.',
                  isError: true,
                }
              : m
          )
        );
      } finally {
        abortRef.current = null;
        setIsStreaming(false);
      }
    },
    [isStreaming, language, messages]
  );

  const handleClearChat = () => {
    stopStreaming();
    setMessages([]);
    setLastFailedPrompt(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    showToast(language === 'ur' ? 'گفتگو صاف کر دی گئی' : 'Chat cleared');
  };

  const handleCopy = async (msg: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      setTimeout(() => setCopiedId((prev) => (prev === msg.id ? null : prev)), 1800);
    } catch {
      showToast(language === 'ur' ? 'کاپی نہیں ہو سکا' : 'Could not copy');
    }
  };

  const handleSaveToFolder = (msg: ChatMessage) => {
    const firstLine = msg.content.split('\n').find((l) => l.trim().length > 0) || 'Islamic Guidance';
    const shortTitle = firstLine.replace(/\*\*/g, '').replace(/^#+\s*/, '').slice(0, 60);
    openSaveModal({
      type: 'custom_note',
      title: shortTitle,
      translation: msg.content,
      source: language === 'ur' ? 'نورِ ہدایت AI اسسٹنٹ' : 'Noor-e-Hidayat AI Assistant',
    });
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 108)}px`;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const quickPrompts = language === 'ur' ? QUICK_PROMPTS_UR : QUICK_PROMPTS_EN;
  const launcherBottomClass = currentPlayingAyat
    ? 'bottom-[178px] md:bottom-[120px]'
    : 'bottom-[78px] md:bottom-6';

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={language === 'ur' ? 'نورِ ہدایت AI چیٹ بوٹ کھولیں' : 'Open Noor-e-Hidayat AI Chatbot'}
          className={`fixed right-3 sm:right-6 ${launcherBottomClass} z-40 flex items-center gap-2 px-4 py-3 rounded-full text-white shadow-[0_8px_28px_rgba(8,127,91,0.34)] ring-2 ring-[#C9A44C]/65 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer`}
          style={{ backgroundColor: currentTheme.primary }}
        >
          <span className="relative flex items-center justify-center">
            <MessageCircle className="w-5 h-5" />
            <Sparkles className="w-3 h-3 text-[#F6E4B0] absolute -top-1.5 -right-1.5" />
          </span>
          <span className={`btn-text tracking-tight ${language === 'ur' ? 'font-urdu text-[15px] leading-none pt-0.5' : ''}`}>
            {language === 'ur' ? 'AI اسسٹنٹ' : 'Islamic AI'}
          </span>
        </button>
      )}

      {/* Chat Drawer / Modal */}
      {isOpen && (
        <div
          className="fixed inset-x-2 bottom-2 sm:inset-x-auto sm:right-6 sm:bottom-5 z-50 w-auto sm:w-[430px] h-[86dvh] sm:h-[610px] max-h-[88vh] flex flex-col rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#E6DFD1] shadow-[0_20px_54px_rgba(23,50,77,0.2)] animate-in fade-in slide-in-from-bottom-4 duration-200"
          role="dialog"
          aria-label={language === 'ur' ? 'نورِ ہدایت AI اسلامی چیٹ بوٹ' : 'Noor-e-Hidayat AI Islamic Chatbot'}
        >
          {/* Header */}
          <div className="islamic-pattern-hero px-4 py-3.5 border-b border-[#E6DFD1] flex items-center justify-between gap-2 flex-shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-sm ring-1 ring-[#C9A44C]/60 flex-shrink-0"
                style={{ backgroundColor: currentTheme.primary }}
              >
                <Sparkles className="w-5 h-5 text-[#F6E4B0]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className={`!text-[17px] font-bold text-[#243447] truncate ${language === 'ur' ? 'font-urdu leading-snug' : ''}`}>
                    {language === 'ur' ? 'نورِ ہدایت AI' : 'Noor-e-Hidayat AI'}
                  </h4>
                  <span className="gold-pill text-[11px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0">
                    AI
                  </span>
                </div>
                <p className={`text-[12px] text-[#49637A] truncate ${language === 'ur' ? 'font-urdu leading-relaxed' : ''}`}>
                  {language === 'ur' ? 'قرآن، حدیث، دعا اور اسلامی سوالات' : 'Quran, Hadith, Duas & Islamic Q&A'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 flex-shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="p-2 rounded-xl text-[#49637A] hover:text-[#17324D] hover:bg-[#EDF4F0] transition-colors cursor-pointer"
                  title={language === 'ur' ? 'گفتگو صاف کریں' : 'Clear chat'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl text-[#49637A] hover:text-[#17324D] hover:bg-[#EDF4F0] transition-colors cursor-pointer"
                title={language === 'ur' ? 'بند کریں' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3.5 bg-[#FBF8F1]"
          >
            {messages.length === 0 ? (
              <div className="space-y-4">
                {/* Welcome Card */}
                <div className="noor-card p-4 text-center space-y-2.5">
                  <div className="w-11 h-11 rounded-2xl mx-auto flex items-center justify-center bg-[#EDF4F0] text-[#087F5B] ring-1 ring-[#C9A44C]/40">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <p className="font-amiri text-[22px] font-bold text-[#17324D]" dir="rtl">
                    السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ
                  </p>
                  <p
                    className={`text-[14.5px] text-[#49637A] ${language === 'ur' ? 'font-urdu leading-[2.15]' : 'leading-relaxed'}`}
                    dir={language === 'ur' ? 'rtl' : 'ltr'}
                  >
                    {language === 'ur'
                      ? 'آپ اردو، رومن اردو یا انگلش میں قرآن، صحیح احادیث، دعاؤں، نماز، روزہ اور زکوٰۃ سے متعلق کوئی بھی سوال پوچھ سکتے ہیں۔'
                      : 'Ask any question in English, Urdu, or Roman Urdu about the Quran, Sahih Hadith, Duas, Salah, Fasting, Zakat, or Islamic guidance.'}
                  </p>
                </div>

                {/* Quick Prompt Chips */}
                <div className="space-y-2">
                  <p
                    className={`small-label font-bold text-[#49637A] px-1 ${language === 'ur' ? 'font-urdu text-right' : 'text-left'}`}
                    dir={language === 'ur' ? 'rtl' : 'ltr'}
                  >
                    {language === 'ur' ? 'مقبول سوالات:' : 'Quick questions:'}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {quickPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        dir={language === 'ur' ? 'rtl' : 'ltr'}
                        className={`w-full px-3.5 py-2.5 rounded-2xl bg-white border border-[#E6DFD1] hover:border-[#087F5B]/45 hover:bg-[#EDF4F0]/60 text-[#17324D] text-[14px] font-semibold transition-all cursor-pointer shadow-xs ${
                          language === 'ur' ? 'font-urdu text-right leading-[2]' : 'text-left'
                        }`}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg) => {
                const isUser = msg.role === 'user';
                const isEmptyStreaming = !isUser && !msg.content && isStreaming;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 shadow-xs ${
                        isUser
                          ? 'text-white rounded-br-md'
                          : msg.isError
                            ? 'bg-[#FCF6E6] border border-[#C9A44C]/55 text-[#7A5810] rounded-bl-md'
                            : 'bg-white border border-[#E6DFD1] text-[#1E364D] rounded-bl-md'
                      }`}
                      style={isUser ? { backgroundColor: currentTheme.primary } : undefined}
                    >
                      {!isUser && !msg.isError && (
                        <div className="flex items-center gap-1.5 mb-1.5 pb-1 border-b border-[#E6DFD1]/70">
                          <Sparkles className="w-3.5 h-3.5 text-[#C9A44C]" />
                          <span className="text-[12px] font-bold text-[#17324D]">
                            {language === 'ur' ? 'نورِ ہدایت اسسٹنٹ' : 'Noor-e-Hidayat AI'}
                          </span>
                        </div>
                      )}

                      {isEmptyStreaming ? (
                        <div className="flex items-center gap-1.5 py-1.5 px-1">
                          <span className="w-2 h-2 rounded-full bg-[#087F5B]/70 animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-2 h-2 rounded-full bg-[#C9A44C]/85 animate-bounce" style={{ animationDelay: '140ms' }} />
                          <span className="w-2 h-2 rounded-full bg-[#087F5B]/70 animate-bounce" style={{ animationDelay: '280ms' }} />
                        </div>
                      ) : msg.isError ? (
                        <div className="space-y-2">
                          <div className="flex items-start gap-2 text-[14px]">
                            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#7A5810]" />
                            <p className="leading-relaxed">{msg.content}</p>
                          </div>
                          {lastFailedPrompt && (
                            <button
                              type="button"
                              onClick={() => sendMessage(lastFailedPrompt)}
                              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#17324D] bg-white px-2.5 py-1 rounded-lg border border-[#C9A44C]/50 hover:bg-[#FCF9F2] cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>{language === 'ur' ? 'دوبارہ کوشش کریں' : 'Retry'}</span>
                            </button>
                          )}
                        </div>
                      ) : (
                        <SafeMessageContent text={msg.content} isUser={isUser} />
                      )}
                    </div>

                    {/* Message Actions (Assistant Only, when content finished) */}
                    {!isUser && !msg.isError && msg.content.trim().length > 0 && !isStreaming && (
                      <div className="flex items-center gap-1 mt-1 px-1">
                        <button
                          type="button"
                          onClick={() => handleCopy(msg)}
                          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#49637A] hover:text-[#087F5B] px-2 py-0.5 rounded-lg hover:bg-white transition-colors cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#087F5B]" />
                              <span className="text-[#087F5B]">{language === 'ur' ? 'کاپی ہو گیا' : 'Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{language === 'ur' ? 'کاپی' : 'Copy'}</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveToFolder(msg)}
                          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#49637A] hover:text-[#17324D] px-2 py-0.5 rounded-lg hover:bg-white transition-colors cursor-pointer"
                        >
                          <FolderPlus className="w-3.5 h-3.5" />
                          <span>{language === 'ur' ? 'فولڈر میں محفوظ' : 'Save'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Input Composer */}
          <div className="p-3 bg-white border-t border-[#E6DFD1] flex-shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-end gap-2 bg-[#FBF8F1] border border-[#E6DFD1] focus-within:border-[#087F5B] focus-within:ring-2 focus-within:ring-[#087F5B]/15 rounded-2xl p-1.5 transition-all"
            >
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={handleTextareaChange}
                onKeyDown={handleKeyDown}
                maxLength={2000}
                dir="auto"
                placeholder={
                  language === 'ur'
                    ? 'سوال لکھیں... (اردو، رومن اردو یا English)'
                    : 'Ask in English, Urdu, or Roman Urdu...'
                }
                className="flex-1 bg-transparent resize-none outline-none px-2.5 py-2 text-[15px] text-[#17324D] placeholder:text-[#6B8296] max-h-[108px] leading-relaxed"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#17324D] text-white hover:bg-[#1E3F60] transition-colors flex-shrink-0 cursor-pointer"
                  title={language === 'ur' ? 'روکیں' : 'Stop'}
                >
                  <Square className="w-4 h-4 fill-white" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="w-10 h-10 rounded-xl flex items-center justify-center btn-primary-noor disabled:opacity-45 disabled:cursor-not-allowed flex-shrink-0 cursor-pointer"
                  title={language === 'ur' ? 'بھیجیں' : 'Send'}
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
            </form>

            <p className={`text-[11.5px] text-[#6B8296] text-center mt-1.5 ${language === 'ur' ? 'font-urdu leading-relaxed' : ''}`}>
              {language === 'ur'
                ? 'اہم فقہی یا ذاتی مسائل کے لیے مقامی مستند عالمِ دین سے رجوع فرمائیں۔'
                : 'For binding personal rulings (fatwas), please consult a qualified local scholar.'}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
