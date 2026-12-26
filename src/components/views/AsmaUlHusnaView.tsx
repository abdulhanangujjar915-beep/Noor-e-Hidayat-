import React, { useState, useRef, useEffect } from 'react';
import {
  Volume2,
  Play,
  Pause,
  Square,
  Search,
  FolderPlus,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  SkipForward
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import {
  ALLAH_99_NAMES,
  ASMA_UL_HUSNA_FULL_AUDIO_URL,
  AllahName
} from '../../data/asmaUlHusnaData';

export const AsmaUlHusnaView: React.FC = () => {
  const { language, openSaveModal, showToast } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePlayingNumber, setActivePlayingNumber] = useState<number | null>(null);
  const [isAutoReciting, setIsAutoReciting] = useState<boolean>(false);
  const [copiedNum, setCopiedNum] = useState<number | null>(null);

  // Full Nasheed/Recitation MP3 Player state
  const fullAudioRef = useRef<HTMLAudioElement | null>(null);
  const [isFullAudioPlaying, setIsFullAudioPlaying] = useState<boolean>(false);
  const [fullAudioProgress, setFullAudioProgress] = useState<number>(0);
  const [fullAudioTime, setFullAudioTime] = useState<number>(0);
  const [fullAudioDuration, setFullAudioDuration] = useState<number>(0);
  const [fullAudioError, setFullAudioError] = useState<string | null>(null);

  const autoReciteRef = useRef<boolean>(false);
  autoReciteRef.current = isAutoReciting;

  useEffect(() => {
    const audio = new Audio(ASMA_UL_HUSNA_FULL_AUDIO_URL);
    fullAudioRef.current = audio;

    const onTimeUpdate = () => {
      if (audio.duration && audio.duration > 0) {
        setFullAudioTime(audio.currentTime);
        setFullAudioProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    const onLoadedMetadata = () => {
      setFullAudioDuration(audio.duration || 0);
      setFullAudioError(null);
    };
    const onEnded = () => {
      setIsFullAudioPlaying(false);
      setFullAudioProgress(0);
    };
    const onError = () => {
      setFullAudioError(
        language === 'ur'
          ? 'مکمل آڈیو ٹریک لوڈ کرنے میں دشواری پیش آئی، آپ ہر نام کی الگ آڈیو سن سکتے ہیں۔'
          : 'Unable to load full MP3 stream. Individual name audio remains active.'
      );
      setIsFullAudioPlaying(false);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.pause();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [language]);

  const toggleFullAudio = () => {
    if (!fullAudioRef.current) return;
    if (isFullAudioPlaying) {
      fullAudioRef.current.pause();
      setIsFullAudioPlaying(false);
    } else {
      // Stop speech synthesis if active
      stopAutoRecite();
      fullAudioRef.current
        .play()
        .then(() => {
          setIsFullAudioPlaying(true);
          setFullAudioError(null);
        })
        .catch(() => {
          setFullAudioError(
            language === 'ur'
              ? 'براؤزر نے آڈیو روک دی۔ براہ کرم دوبارہ کلک کریں۔'
              : 'Could not start audio playback.'
          );
          setIsFullAudioPlaying(false);
        });
    }
  };

  // Subtle Web Audio chime for visual/audio confirmation when TTS isn't available
  const playSoftTone = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch {
      // Ignore if AudioContext is blocked
    }
  };

  const speakSingleName = (item: AllahName, onFinish?: () => void) => {
    // Pause full MP3 if running
    if (fullAudioRef.current && isFullAudioPlaying) {
      fullAudioRef.current.pause();
      setIsFullAudioPlaying(false);
    }

    setActivePlayingNumber(item.number);

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(item.arabic);
      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find((v) => v.lang.startsWith('ar'));
      if (arabicVoice) {
        utterance.voice = arabicVoice;
      }
      utterance.lang = 'ar-SA';
      utterance.rate = 0.85;
      utterance.pitch = 1.0;

      let completed = false;
      const finishHandler = () => {
        if (completed) return;
        completed = true;
        if (onFinish) {
          onFinish();
        } else {
          setActivePlayingNumber((curr) => (curr === item.number ? null : curr));
        }
      };

      utterance.onend = finishHandler;
      utterance.onerror = () => {
        playSoftTone();
        setTimeout(finishHandler, 900);
      };

      window.speechSynthesis.speak(utterance);

      // Safety timeout in case speechSynthesis hangs on some devices
      setTimeout(() => {
        if (!completed && !window.speechSynthesis.speaking) {
          finishHandler();
        }
      }, 2800);
    } else {
      playSoftTone();
      setTimeout(() => {
        if (onFinish) {
          onFinish();
        } else {
          setActivePlayingNumber(null);
        }
      }, 1200);
    }
  };

  const startAutoReciteFrom = (startIndex: number) => {
    setIsAutoReciting(true);
    const playStep = (idx: number) => {
      if (!autoReciteRef.current || idx >= ALLAH_99_NAMES.length) {
        setIsAutoReciting(false);
        setActivePlayingNumber(null);
        return;
      }
      const nameItem = ALLAH_99_NAMES[idx];
      speakSingleName(nameItem, () => {
        if (autoReciteRef.current) {
          setTimeout(() => playStep(idx + 1), 350);
        }
      });
    };
    autoReciteRef.current = true;
    playStep(startIndex);
  };

  const stopAutoRecite = () => {
    setIsAutoReciting(false);
    autoReciteRef.current = false;
    setActivePlayingNumber(null);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const filteredNames = ALLAH_99_NAMES.filter((n) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      String(n.number) === q ||
      n.arabic.includes(searchQuery) ||
      n.urduName.includes(searchQuery) ||
      n.urduMeaning.includes(searchQuery) ||
      n.transliteration.toLowerCase().includes(q) ||
      n.englishMeaning.toLowerCase().includes(q)
    );
  });

  const handleCopy = (item: AllahName) => {
    const text = `${item.number}. ${item.arabic} (${item.transliteration})\nاردو معنی: ${item.urduMeaning}\nEnglish: ${item.englishMeaning}\nحوالہ: ${item.reference}`;
    navigator.clipboard.writeText(text);
    setCopiedNum(item.number);
    showToast(language === 'ur' ? `${item.urduName} کاپی ہو گیا!` : `${item.transliteration} copied!`);
    setTimeout(() => setCopiedNum(null), 2000);
  };

  const formatSecs = (secs: number) => {
    if (!secs || isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-7 pb-20">
      {/* Header Banner */}
      <div
        className="islamic-pattern-hero rounded-3xl p-5 sm:p-7 border shadow-xs space-y-4 overflow-hidden"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 small-label font-bold px-3 py-1 rounded-full gold-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A44C]" />
              <span className={language === 'ur' ? 'font-urdu' : ''}>{language === 'ur' ? 'اسماء الحسنیٰ • اللہ کے 99 بابرکت نام' : 'Asma-ul-Husna · 99 Names of Allah'}</span>
            </div>
            <h2 className={`font-black text-[#174C3A] tracking-tight ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur' ? 'أَسْمَاءُ اللَّهِ الْحُسْنَىٰ (99 نام مع اردو معنی و آڈیو)' : '99 Names of Allah with Audio & Meanings'}
            </h2>
            <p className={`text-body text-[#333333] max-w-2xl ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur'
                ? 'صحیح بخاری و مسلم: بیشک اللہ کے ننانوے نام ہیں، جو شخص انہیں یاد کرے گا جنت میں داخل ہوگا۔ ہر نام پر کلک کر کے تلفظ سنیں یا مکمل تلاوت چلائیں۔'
                : 'Sahih Bukhari & Muslim: Verily Allah has 99 names; whoever memorizes and understands them will enter Paradise.'}
            </p>
          </div>

          {/* Sequential Auto-Play & Full MP3 Controls */}
          <div className="noor-card p-4 w-full md:w-80 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={toggleFullAudio}
                className="flex-1 px-3.5 py-2 rounded-xl btn-primary-noor btn-text flex items-center justify-center gap-1.5 cursor-pointer"
                style={{ backgroundColor: currentTheme.primary }}
              >
                {isFullAudioPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
                <span>{isFullAudioPlaying ? (language === 'ur' ? 'روکیں' : 'Pause MP3') : (language === 'ur' ? 'مکمل آڈیو' : 'Full Audio')}</span>
              </button>

              <button
                onClick={() => (isAutoReciting ? stopAutoRecite() : startAutoReciteFrom(0))}
                className={`px-3 py-2 rounded-xl border btn-text flex items-center gap-1.5 cursor-pointer transition-colors ${
                  isAutoReciting ? 'bg-[#17324D] text-white border-[#17324D]' : 'btn-secondary-noor'
                }`}
                title="Recite names 1 to 99 sequentially"
              >
                {isAutoReciting ? <Square className="w-3.5 h-3.5 fill-white" /> : <SkipForward className="w-4 h-4" />}
                <span>{isAutoReciting ? (language === 'ur' ? 'بند کریں' : 'Stop') : '1 → 99'}</span>
              </button>
            </div>

            {/* MP3 Progress Bar */}
            <div>
              <div className="w-full bg-[#EDF4F0] h-1.5 rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-150 rounded-full"
                  style={{ width: `${fullAudioProgress}%`, backgroundColor: currentTheme.primary }}
                />
              </div>
              <div className="flex items-center justify-between small-label text-[#333333] mt-1 tabular-nums">
                <span>{formatSecs(fullAudioTime)}</span>
                <span>{language === 'ur' ? 'مکمل اسماء الحسنیٰ' : 'Full Asma-ul-Husna'}</span>
                <span>{formatSecs(fullAudioDuration)}</span>
              </div>
              {fullAudioError && (
                <p className="small-label text-[#7A5810] mt-1">{fullAudioError}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="noor-card p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#333333]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'ur' ? 'نمبر (1-99)، عربی نام یا اردو معنی تلاش کریں...' : 'Search by number (1-99), Arabic, Urdu, or English...'}
            className="w-full pl-9 pr-3 py-2 text-body rounded-xl border border-[#E6DFD1] focus:outline-none focus:ring-1 focus:ring-[#087F5B] bg-[#FBF8F1] text-[#26364A]"
          />
        </div>
        <div className="small-label font-semibold text-[#26364A] px-2 tabular-nums">
          {language === 'ur'
            ? `کل اسماء: ${filteredNames.length} / 99`
            : `Showing ${filteredNames.length} of 99 Names`}
        </div>
      </div>

      {/* 99 Names Grid */}
      {filteredNames.length === 0 ? (
        <div className="noor-card p-10 text-center text-[#333333]">
          <BookOpen className="w-8 h-8 mx-auto text-[#E6DFD1] mb-2" />
          <p className="text-body">{language === 'ur' ? 'اس تلاش سے کوئی اسمِ مبارک نہیں ملا۔' : 'No matching name found.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNames.map((item) => {
            const isActive = activePlayingNumber === item.number;
            return (
              <div
                key={item.number}
                className="noor-card noor-card-interactive p-5 flex flex-col justify-between space-y-4"
                style={{
                  borderColor: isActive ? currentTheme.primary : currentTheme.borderColor,
                  boxShadow: isActive ? `0 0 0 2px rgba(201, 164, 76, 0.55), 0 10px 24px rgba(8, 127, 91, 0.08)` : undefined
                }}
              >
                {/* Top Metadata Line (Clean unboxed typography) */}
                <div className="flex items-center justify-between gap-2 small-label text-[#333333] border-b pb-2.5" style={{ borderColor: currentTheme.borderColor }}>
                  <span className="font-bold tabular-nums truncate" style={{ color: currentTheme.primary }}>
                    #{item.number} · {item.transliteration}
                  </span>
                  <span className="small-label px-2 py-0.5 rounded-full gold-pill flex-shrink-0">{item.reference}</span>
                </div>

                {/* Arabic Name & Urdu Name */}
                <div className="text-center py-2 space-y-1">
                  <p
                    className="arabic-quran font-bold text-[#26364A]"
                    style={fontSizeScale === 1 ? undefined : { fontSize: `${1.85 * fontSizeScale}rem` }}
                    dir="rtl"
                  >
                    {item.arabic}
                  </p>
                  <h3 className="font-extrabold text-[#1D5945] font-urdu">
                    {item.urduName}
                  </h3>
                </div>

                {/* Meanings */}
                <div className="space-y-2">
                  <div className="p-3.5 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1]">
                    <p className="urdu-translation text-[#26364A] text-right" dir="rtl">
                      {item.urduMeaning}
                    </p>
                  </div>
                  <p className="text-body text-[#333333]">
                    {item.englishMeaning}
                  </p>
                </div>

                {/* Footer Controls */}
                <div className="pt-2 border-t flex items-center justify-between gap-2" style={{ borderColor: currentTheme.borderColor }}>
                  <button
                    onClick={() => speakSingleName(item)}
                    className="px-3.5 py-2 rounded-xl btn-primary-noor btn-text flex items-center gap-1.5 cursor-pointer"
                    style={{ backgroundColor: currentTheme.primary }}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isActive ? (language === 'ur' ? 'جاری...' : 'Playing...') : (language === 'ur' ? 'تلفظ سنیں' : 'Listen')}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        openSaveModal({
                          type: 'custom_note',
                          title: `${item.number}. ${item.urduName} (${item.transliteration})`,
                          arabicText: item.arabic,
                          translation: `${item.urduMeaning} — ${item.englishMeaning}`,
                          source: item.reference
                        })
                      }
                      className="p-2 rounded-xl btn-secondary-noor text-[#26364A] cursor-pointer"
                      title={language === 'ur' ? 'فولڈر میں محفوظ کریں' : 'Save to folder'}
                    >
                      <FolderPlus className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleCopy(item)}
                      className="p-2 rounded-xl btn-secondary-noor text-[#26364A] cursor-pointer"
                      title={language === 'ur' ? 'کاپی کریں' : 'Copy'}
                    >
                      {copiedNum === item.number ? (
                        <Check className="w-4 h-4 text-[#087F5B]" />
                      ) : (
                        <Copy className="w-4 h-4 text-[#333333]" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
