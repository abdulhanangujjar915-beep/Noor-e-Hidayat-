import React, { useState, useEffect, useMemo } from 'react';
import {
  Repeat,
  RotateCcw,
  Volume2,
  VolumeX,
  Vibrate,
  Plus,
  Minus,
  CheckCircle2,
  Sparkles,
  Trophy,
  Calendar,
  Trash2,
  FolderPlus,
  BookmarkCheck,
  History
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { TASBEEH_PRESETS } from '../../data/tasbeehPresets';
import { TasbeehPreset } from '../../types';

interface TasbeehStatsEntry {
  currentCount: number;
  laps: number;
  lifetimeCount: number;
  lastUpdated: string;
}

interface TasbeehSavedProgress {
  activeDhikrId: string;
  target: number;
  statsByDhikr: Record<string, TasbeehStatsEntry>;
  dailyTotals: Record<string, number>; // YYYY-MM-DD -> count
  soundEnabled: boolean;
  vibrateEnabled: boolean;
}

const STORAGE_KEY_PROGRESS = 'noor_tasbeeh_saved_progress_v1';
const STORAGE_KEY_CUSTOM = 'noor_custom_tasbeeh_v1';

const getTodayDateKey = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const DEFAULT_PROGRESS: TasbeehSavedProgress = {
  activeDhikrId: TASBEEH_PRESETS[0].id,
  target: 33,
  statsByDhikr: {},
  dailyTotals: {},
  soundEnabled: true,
  vibrateEnabled: true
};

export const TasbeehCounterView: React.FC = () => {
  const { language, showToast, openSaveModal } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  // Load saved custom dhikrs
  const [customDhikrs, setCustomDhikrs] = useState<TasbeehPreset[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_CUSTOM);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Load saved progress
  const [progress, setProgress] = useState<TasbeehSavedProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PROGRESS);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...DEFAULT_PROGRESS,
          ...parsed,
          statsByDhikr: parsed.statsByDhikr || {},
          dailyTotals: parsed.dailyTotals || {}
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  // Persist custom dhikrs
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CUSTOM, JSON.stringify(customDhikrs));
    } catch {
      // ignore
    }
  }, [customDhikrs]);

  // Persist tasbeeh progress automatically on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  // Custom Dhikr creation state
  const [showAddCustom, setShowAddCustom] = useState(false);
  const [customArabic, setCustomArabic] = useState('');
  const [customUrdu, setCustomUrdu] = useState('');
  const [customEn, setCustomEn] = useState('');
  const [customTarget, setCustomTarget] = useState<number>(33);

  const allDhikrs = useMemo(() => [...TASBEEH_PRESETS, ...customDhikrs], [customDhikrs]);

  const activeDhikr = useMemo(
    () => allDhikrs.find((d) => d.id === progress.activeDhikrId) || TASBEEH_PRESETS[0],
    [allDhikrs, progress.activeDhikrId]
  );

  const activeEntry: TasbeehStatsEntry = progress.statsByDhikr[activeDhikr.id] || {
    currentCount: 0,
    laps: 0,
    lifetimeCount: 0,
    lastUpdated: new Date().toISOString()
  };

  const todayKey = getTodayDateKey();
  const todayTotal = progress.dailyTotals[todayKey] || 0;

  const grandLifetimeTotal = useMemo(
    () => Object.values(progress.statsByDhikr).reduce((sum, item) => sum + (item.lifetimeCount || 0), 0),
    [progress.statsByDhikr]
  );

  const totalCompletedLaps = useMemo(
    () => Object.values(progress.statsByDhikr).reduce((sum, item) => sum + (item.laps || 0), 0),
    [progress.statsByDhikr]
  );

  const playClickTone = (isCycleComplete: boolean) => {
    if (!progress.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isCycleComplete ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(isCycleComplete ? 880 : 620, ctx.currentTime);
      gain.gain.setValueAtTime(isCycleComplete ? 0.14 : 0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (isCycleComplete ? 0.25 : 0.06));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + (isCycleComplete ? 0.25 : 0.06));
    } catch {
      // audio context blocked or unsupported
    }
  };

  const handleTap = () => {
    if (progress.vibrateEnabled && navigator.vibrate) {
      navigator.vibrate(18);
    }

    const current = activeEntry.currentCount;
    const nextRaw = current + 1;
    const targetVal = progress.target;
    const isTargetHit = targetVal > 0 && nextRaw >= targetVal;

    playClickTone(isTargetHit);

    if (isTargetHit) {
      if (progress.vibrateEnabled && navigator.vibrate) {
        navigator.vibrate([40, 30, 60]);
      }
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.7 }
      });
      showToast(
        language === 'ur'
          ? `ماشاء اللہ! ${activeDhikr.transliteration} کا ${targetVal} کا دور مکمل ہو گیا۔`
          : `MashaAllah! Completed ${targetVal} of ${activeDhikr.transliteration}.`
      );
    }

    setProgress((prev) => {
      const prevEntry = prev.statsByDhikr[activeDhikr.id] || {
        currentCount: 0,
        laps: 0,
        lifetimeCount: 0,
        lastUpdated: new Date().toISOString()
      };
      const nextCount = isTargetHit ? 0 : prevEntry.currentCount + 1;
      const nextLaps = isTargetHit ? prevEntry.laps + 1 : prevEntry.laps;
      const prevToday = prev.dailyTotals[todayKey] || 0;

      return {
        ...prev,
        statsByDhikr: {
          ...prev.statsByDhikr,
          [activeDhikr.id]: {
            currentCount: nextCount,
            laps: nextLaps,
            lifetimeCount: prevEntry.lifetimeCount + 1,
            lastUpdated: new Date().toISOString()
          }
        },
        dailyTotals: {
          ...prev.dailyTotals,
          [todayKey]: prevToday + 1
        }
      };
    });
  };

  const handleUndo = () => {
    if (activeEntry.currentCount <= 0) return;
    setProgress((prev) => {
      const prevEntry = prev.statsByDhikr[activeDhikr.id];
      if (!prevEntry || prevEntry.currentCount <= 0) return prev;
      const prevToday = prev.dailyTotals[todayKey] || 0;
      return {
        ...prev,
        statsByDhikr: {
          ...prev.statsByDhikr,
          [activeDhikr.id]: {
            ...prevEntry,
            currentCount: Math.max(0, prevEntry.currentCount - 1),
            lifetimeCount: Math.max(0, prevEntry.lifetimeCount - 1),
            lastUpdated: new Date().toISOString()
          }
        },
        dailyTotals: {
          ...prev.dailyTotals,
          [todayKey]: Math.max(0, prevToday - 1)
        }
      };
    });
  };

  const handleResetCycle = () => {
    setProgress((prev) => {
      const prevEntry = prev.statsByDhikr[activeDhikr.id] || {
        currentCount: 0,
        laps: 0,
        lifetimeCount: 0,
        lastUpdated: new Date().toISOString()
      };
      return {
        ...prev,
        statsByDhikr: {
          ...prev.statsByDhikr,
          [activeDhikr.id]: {
            ...prevEntry,
            currentCount: 0,
            lastUpdated: new Date().toISOString()
          }
        }
      };
    });
    showToast(language === 'ur' ? 'موجودہ گنتی صفر کر دی گئی (محفوظ ریکارڈ برقرار ہے)۔' : 'Current cycle reset (lifetime record preserved).');
  };

  const handleResetDhikrAll = (dhikrId: string) => {
    setProgress((prev) => {
      const nextStats = { ...prev.statsByDhikr };
      delete nextStats[dhikrId];
      return {
        ...prev,
        statsByDhikr: nextStats
      };
    });
    showToast(language === 'ur' ? 'اس ذکر کی تمام پیشرفت ری سیٹ کر دی گئی۔' : 'Progress for this dhikr cleared.');
  };

  const handleSelectDhikr = (dhikr: TasbeehPreset) => {
    setProgress((prev) => ({
      ...prev,
      activeDhikrId: dhikr.id,
      target: dhikr.recommendedCount
    }));
  };

  const handleAddCustomDhikr = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customArabic.trim() && !customUrdu.trim()) return;
    const newPreset: TasbeehPreset = {
      id: `custom_${Date.now()}`,
      arabic: customArabic.trim() || customUrdu.trim(),
      transliteration: customEn.trim() || customUrdu.trim() || 'Custom Dhikr',
      urduTranslation: customUrdu.trim() || customArabic.trim(),
      englishTranslation: customEn.trim() || 'Personal Dhikr',
      recommendedCount: customTarget,
      virtueUrdu: 'ذاتی مسنون ذکر و تسبیح — اللہ تعالیٰ قبول فرمائے۔'
    };
    setCustomDhikrs((prev) => [...prev, newPreset]);
    setProgress((prev) => ({
      ...prev,
      activeDhikrId: newPreset.id,
      target: customTarget
    }));
    setCustomArabic('');
    setCustomUrdu('');
    setCustomEn('');
    setCustomTarget(33);
    setShowAddCustom(false);
    showToast(language === 'ur' ? 'نیا ذکر شامل اور منتخب کر لیا گیا!' : 'Custom dhikr added & selected!');
  };

  const handleDeleteCustomDhikr = (id: string) => {
    setCustomDhikrs((prev) => prev.filter((d) => d.id !== id));
    if (progress.activeDhikrId === id) {
      setProgress((prev) => ({
        ...prev,
        activeDhikrId: TASBEEH_PRESETS[0].id,
        target: TASBEEH_PRESETS[0].recommendedCount
      }));
    }
  };

  const progressRatio = progress.target > 0 ? Math.min(1, activeEntry.currentCount / progress.target) : 0;
  const ringCircumference = 2 * Math.PI * 100;
  const strokeOffset = ringCircumference * (1 - progressRatio);

  return (
    <div className="space-y-7 pb-20">
      {/* Header Banner */}
      <div
        className="islamic-pattern-hero rounded-3xl p-5 sm:p-6 border shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-2xl text-white shadow-sm flex-shrink-0" style={{ backgroundColor: currentTheme.primary, boxShadow: '0 0 0 2px rgba(201, 164, 76, 0.4)' }}>
            <Repeat className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className={`font-black text-[#174C3A] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur' ? 'ڈیجیٹل تسبیح کاؤنٹر (محفوظ ریکارڈ)' : 'Digital Tasbeeh Counter with Saved Progress'}
              </h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full small-label font-bold gold-pill">
                <BookmarkCheck className="w-3.5 h-3.5 text-[#C9A44C]" />
                {language === 'ur' ? 'خودکار محفوظ' : 'Auto-Saved'}
              </span>
            </div>
            <p className={`text-body text-[#333333] mt-1 ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur'
                ? 'آپ کی ہر تسبیح، روزانہ کی گنتی اور مکمل کیے گئے ادوار خودکار محفوظ رہتے ہیں چاہے صفحہ بند کر دیں۔'
                : 'Every count, completed cycle, and daily total is automatically saved locally on your device.'}
            </p>
          </div>
        </div>

        {/* Summary KPI Chips */}
        <div className="grid grid-cols-3 gap-2 w-full md:w-auto">
          <div className="noor-card px-3 py-2 text-center">
            <span className="small-label font-bold text-[#333333] block">
              {language === 'ur' ? 'آج کا ذکر' : 'Today'}
            </span>
            <span className="text-lg font-black text-[#26364A] font-mono tabular-nums">{todayTotal.toLocaleString()}</span>
          </div>
          <div className="noor-card px-3 py-2 text-center" style={{ borderColor: 'rgba(201, 164, 76, 0.5)' }}>
            <span className="small-label font-bold text-[#333333] block">
              {language === 'ur' ? 'مکمل چکر' : 'Cycles'}
            </span>
            <span className="text-lg font-black font-mono tabular-nums" style={{ color: currentTheme.primary }}>
              {totalCompletedLaps.toLocaleString()}
            </span>
          </div>
          <div className="noor-card px-3 py-2 text-center">
            <span className="small-label font-bold text-[#333333] block">
              {language === 'ur' ? 'کل مجموعہ' : 'Lifetime'}
            </span>
            <span className="text-lg font-black text-[#26364A] font-mono tabular-nums">{grandLifetimeTotal.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Top: Dhikr Presets & Custom Dhikr Manager (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="noor-card p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-black text-[#1D5945] flex items-center gap-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                <Sparkles className="w-4 h-4 flex-shrink-0 text-[#C9A44C]" />
                <span>{language === 'ur' ? 'مسنون اذکار منتخب کریں' : 'Select Dhikr / Adhkar'}</span>
              </h3>
              <button
                onClick={() => setShowAddCustom(!showAddCustom)}
                className="px-3 py-1.5 rounded-xl btn-text btn-primary-noor flex items-center gap-1 cursor-pointer flex-shrink-0"
                style={{ backgroundColor: currentTheme.primary }}
              >
                <Plus className="w-4 h-4" />
                <span>{language === 'ur' ? 'نیا ذکر' : 'Add Custom'}</span>
              </button>
            </div>

            {showAddCustom && (
              <form
                onSubmit={handleAddCustomDhikr}
                className="p-3.5 rounded-2xl bg-[#FBF8F1] border space-y-2.5"
                style={{ borderColor: currentTheme.borderColor }}
              >
                <p className="small-label font-bold text-[#26364A]">
                  {language === 'ur' ? 'اپنی پسند کا نیا ذکر یا وظیفہ شامل کریں:' : 'Add Your Custom Dhikr:'}
                </p>
                <input
                  type="text"
                  dir="rtl"
                  placeholder={language === 'ur' ? 'عربی متن (مثلاً: یَا حَیُّ یَا قَیُّومُ)' : 'Arabic Text (e.g. يَا حَيُّ يَا قَيُّومُ)'}
                  value={customArabic}
                  onChange={(e) => setCustomArabic(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6DFD1] text-body font-amiri text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                />
                <input
                  type="text"
                  placeholder={language === 'ur' ? 'اردو مفہوم / عنوان' : 'Urdu Translation / Title'}
                  value={customUrdu}
                  onChange={(e) => setCustomUrdu(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6DFD1] text-body text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={language === 'ur' ? 'انگریزی / تلفظ' : 'Transliteration / English'}
                    value={customEn}
                    onChange={(e) => setCustomEn(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#E6DFD1] text-body text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                  />
                  <select
                    value={customTarget}
                    onChange={(e) => setCustomTarget(Number(e.target.value))}
                    className="px-2.5 py-2 rounded-xl bg-white border border-[#E6DFD1] btn-text text-[#26364A] font-bold"
                  >
                    <option value={33}>33</option>
                    <option value={99}>99</option>
                    <option value={100}>100</option>
                    <option value={313}>313</option>
                    <option value={1000}>1000</option>
                  </select>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddCustom(false)}
                    className="px-3 py-1.5 rounded-xl btn-text btn-secondary-noor cursor-pointer"
                  >
                    {language === 'ur' ? 'منسوخ' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-xl btn-text btn-primary-noor cursor-pointer"
                    style={{ backgroundColor: currentTheme.primary }}
                  >
                    {language === 'ur' ? 'شامل کریں' : 'Save Dhikr'}
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
              {allDhikrs.map((preset) => {
                const isSelected = activeDhikr.id === preset.id;
                const entry = progress.statsByDhikr[preset.id];
                const isCustom = preset.id.startsWith('custom_');

                return (
                  <div
                    key={preset.id}
                    onClick={() => handleSelectDhikr(preset)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative ${
                      isSelected ? 'shadow-xs bg-[#EDF4F0]' : 'bg-[#FBF8F1] hover:bg-white'
                    }`}
                    style={{
                      borderColor: isSelected ? currentTheme.primary : currentTheme.borderColor,
                      boxShadow: isSelected ? `0 0 0 1px rgba(201, 164, 76, 0.55)` : undefined
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-amiri text-xl text-[#26364A] font-bold leading-relaxed" dir="rtl">
                          {preset.arabic}
                        </p>
                        <p className={`text-body font-bold text-[#26364A] mt-0.5 truncate ${language === 'ur' ? 'font-urdu' : ''}`}>
                          {language === 'ur' ? preset.urduTranslation : preset.transliteration}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <span
                          className="px-2.5 py-0.5 rounded-full small-label font-bold"
                          style={{
                            backgroundColor: isSelected ? currentTheme.primary : '#FCF6E6',
                            color: isSelected ? '#FFFFFF' : '#7A5810'
                          }}
                        >
                          {preset.recommendedCount}×
                        </span>
                        {entry && entry.lifetimeCount > 0 && (
                          <span className="small-label font-mono font-bold text-[#087F5B]">
                            {entry.lifetimeCount} {language === 'ur' ? 'کل' : 'total'}
                          </span>
                        )}
                      </div>
                    </div>

                    {isCustom && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteCustomDhikr(preset.id);
                        }}
                        className="mt-1 small-label text-rose-700 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{language === 'ur' ? 'حذف کریں' : 'Delete'}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Saved Progress History Breakdown */}
          <div className="noor-card p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`font-black text-[#1D5945] flex items-center gap-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                <History className="w-4 h-4 flex-shrink-0" style={{ color: currentTheme.primary }} />
                <span>{language === 'ur' ? 'محفوظ شدہ تسبیحات' : 'Saved Progress Log'}</span>
              </h3>
              <span className="small-label font-bold text-[#333333] flex-shrink-0">
                <Calendar className="w-3.5 h-3.5 inline mr-1 text-[#C9A44C]" />
                {todayKey}
              </span>
            </div>

            {Object.keys(progress.statsByDhikr).length === 0 ? (
              <p className={`text-body text-[#333333] py-3 text-center ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur'
                  ? 'تسبیح پڑھنا شروع کریں، آپ کی پیشرفت یہاں خودکار محفوظ ہو گی۔'
                  : 'Start counting to see your saved progress across all adhkar.'}
              </p>
            ) : (
              <div className="space-y-2">
                {Object.entries(progress.statsByDhikr)
                  .filter(([, entry]) => entry.lifetimeCount > 0 || entry.currentCount > 0)
                  .map(([id, entry]) => {
                    const dhikr = allDhikrs.find((d) => d.id === id);
                    if (!dhikr) return null;
                    return (
                      <div
                        key={id}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-[#FBF8F1] border text-body"
                        style={{ borderColor: currentTheme.borderColor }}
                      >
                        <div className="min-w-0 flex-1 pr-2">
                          <span className="font-bold text-[#26364A] block truncate">{dhikr.transliteration}</span>
                          <span className="small-label text-[#333333]">
                            {language === 'ur'
                              ? `جاری: ${entry.currentCount} • چکر: ${entry.laps}`
                              : `Active: ${entry.currentCount} • Cycles: ${entry.laps}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E6DFD1] font-mono font-bold text-[#087F5B] small-label tabular-nums">
                            {entry.lifetimeCount.toLocaleString()}
                          </span>
                          <button
                            onClick={() => handleResetDhikrAll(id)}
                            className="p-1.5 rounded-lg text-[#333333] hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                            title={language === 'ur' ? 'ریکارڈ صاف کریں' : 'Clear Record'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>

        {/* Right/Center: Interactive Digital Tasbeeh Counter (7 cols) */}
        <div className="lg:col-span-7 noor-card p-5 sm:p-7 flex flex-col items-center space-y-5">
          {/* Active Dhikr Display */}
          <div className="w-full text-center space-y-2.5 pb-4 border-b" style={{ borderColor: currentTheme.borderColor }}>
            <p
              className="arabic-quran text-[#26364A] font-bold"
              style={fontSizeScale === 1 ? undefined : { fontSize: `${1.85 * fontSizeScale}rem` }}
              dir="rtl"
            >
              {activeDhikr.arabic}
            </p>
            <p className="text-body font-bold text-[#087F5B]">
              {activeDhikr.transliteration}
            </p>
            <p className={language === 'ur' ? 'urdu-translation text-[#26364A]' : 'text-body text-[#333333]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
              {language === 'ur' ? activeDhikr.urduTranslation : activeDhikr.englishTranslation}
            </p>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full gold-pill small-label font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A44C] flex-shrink-0" />
              <span className="font-urdu leading-relaxed">{activeDhikr.virtueUrdu}</span>
            </div>
          </div>

          {/* Target & Audio/Vibrate Controls */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="small-label font-bold text-[#333333] mr-1">
                {language === 'ur' ? 'ہدف:' : 'Target:'}
              </span>
              {[33, 99, 100, 1000, 0].map((val) => {
                const isActive = progress.target === val;
                return (
                  <button
                    key={val}
                    onClick={() => setProgress((prev) => ({ ...prev, target: val }))}
                    className={`px-3 py-1.5 rounded-xl btn-text border transition-all cursor-pointer ${
                      isActive ? 'btn-primary-noor' : 'btn-secondary-noor'
                    }`}
                    style={{
                      backgroundColor: isActive ? currentTheme.primary : undefined,
                      borderColor: isActive ? currentTheme.primary : currentTheme.borderColor
                    }}
                  >
                    {val === 0 ? (language === 'ur' ? 'لامحدود' : 'Open') : val}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
                className={`p-2 rounded-xl border flex items-center gap-1 cursor-pointer transition-colors ${
                  progress.soundEnabled ? 'bg-[#EDF4F0] text-[#087F5B] border-[#087F5B]/35' : 'bg-[#FBF8F1] text-[#333333] border-[#E6DFD1]'
                }`}
                title={language === 'ur' ? 'آواز' : 'Sound'}
              >
                {progress.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setProgress((prev) => ({ ...prev, vibrateEnabled: !prev.vibrateEnabled }))}
                className={`p-2 rounded-xl border flex items-center gap-1 cursor-pointer transition-colors ${
                  progress.vibrateEnabled ? 'bg-[#EDF4F0] text-[#087F5B] border-[#087F5B]/35' : 'bg-[#FBF8F1] text-[#333333] border-[#E6DFD1]'
                }`}
                title={language === 'ur' ? 'وائبریشن' : 'Vibration'}
              >
                <Vibrate className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Circular Progress Counter Button */}
          <div className="relative flex items-center justify-center py-2">
            <svg className="w-60 h-60 sm:w-64 sm:h-64 -rotate-90" viewBox="0 0 220 220">
              <circle
                cx="110"
                cy="110"
                r="100"
                fill="none"
                stroke="#EDF4F0"
                strokeWidth="12"
              />
              <circle
                cx="110"
                cy="110"
                r="100"
                fill="none"
                stroke={currentTheme.primary}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={progress.target > 0 ? strokeOffset : 0}
                className="transition-all duration-200"
              />
            </svg>

            <button
              onClick={handleTap}
              className="absolute w-44 h-44 sm:w-48 sm:h-48 rounded-full shadow-lg flex flex-col items-center justify-center transition-transform active:scale-95 cursor-pointer select-none border-4 border-white"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${currentTheme.primary}, ${currentTheme.primaryHover})`,
                boxShadow: '0 10px 26px rgba(8, 127, 91, 0.25), 0 0 0 2px rgba(201, 164, 76, 0.45)'
              }}
              aria-label="Increment Tasbeeh Counter"
            >
              <span className="text-[11px] font-bold uppercase tracking-widest text-white/85">
                {language === 'ur' ? 'تسبیح پڑھیں' : 'TAP TO COUNT'}
              </span>
              <span className="text-5xl sm:text-6xl font-black text-white font-mono my-1 tabular-nums">
                {activeEntry.currentCount}
              </span>
              <span className="text-xs font-bold text-[#FCF6E6] tabular-nums">
                {progress.target > 0
                  ? `/ ${progress.target}`
                  : language === 'ur'
                  ? 'مسلسل گنتی'
                  : 'Open Count'}
              </span>
            </button>
          </div>

          {/* Current Dhikr Saved Stats Strip */}
          <div className="w-full grid grid-cols-3 gap-2.5 text-center">
            <div className="p-3 rounded-2xl bg-[#FBF8F1] border" style={{ borderColor: currentTheme.borderColor }}>
              <span className="small-label font-bold text-[#333333] block">
                {language === 'ur' ? 'مکمل ادوار' : 'Completed Cycles'}
              </span>
              <span className="text-xl font-black text-[#26364A] font-mono flex items-center justify-center gap-1 mt-0.5 tabular-nums">
                <Trophy className="w-4 h-4 text-[#C9A44C]" />
                {activeEntry.laps}
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-[#EDF4F0] border" style={{ borderColor: 'rgba(8, 127, 91, 0.25)' }}>
              <span className="small-label font-bold text-[#333333] block">
                {language === 'ur' ? 'اس ذکر کا کل' : 'Dhikr Lifetime'}
              </span>
              <span className="text-xl font-black font-mono mt-0.5 block tabular-nums" style={{ color: currentTheme.primary }}>
                {activeEntry.lifetimeCount}
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-[#FBF8F1] border" style={{ borderColor: currentTheme.borderColor }}>
              <span className="small-label font-bold text-[#333333] block">
                {language === 'ur' ? 'باقی گنتی' : 'Remaining'}
              </span>
              <span className="text-xl font-black text-[#26364A] font-mono mt-0.5 block tabular-nums">
                {progress.target > 0 ? Math.max(0, progress.target - activeEntry.currentCount) : '∞'}
              </span>
            </div>
          </div>

          {/* Action Footer */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 pt-3 border-t" style={{ borderColor: currentTheme.borderColor }}>
            <div className="flex items-center gap-2">
              <button
                onClick={handleUndo}
                disabled={activeEntry.currentCount <= 0}
                className="px-3.5 py-2 rounded-xl btn-secondary-noor btn-text disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
                <span>{language === 'ur' ? 'ایک کم کریں' : 'Undo (-1)'}</span>
              </button>

              <button
                onClick={handleResetCycle}
                className="px-3.5 py-2 rounded-xl btn-secondary-noor btn-text flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{language === 'ur' ? 'چکر ری سیٹ' : 'Reset Cycle'}</span>
              </button>
            </div>

            <button
              onClick={() =>
                openSaveModal({
                  type: 'dua',
                  title: `${activeDhikr.transliteration} (${activeEntry.lifetimeCount}×)`,
                  arabicText: activeDhikr.arabic,
                  translation: `${activeDhikr.urduTranslation} — ${activeDhikr.virtueUrdu}`,
                  source: language === 'ur' ? 'ڈیجیٹل تسبیح کاؤنٹر' : 'Digital Tasbeeh'
                })
              }
              className="px-4 py-2 rounded-xl border btn-text flex items-center gap-1.5 hover:bg-[#EDF4F0] transition-colors cursor-pointer"
              style={{ borderColor: currentTheme.primary, color: currentTheme.primary }}
            >
              <FolderPlus className="w-4 h-4" />
              <span>{language === 'ur' ? 'فولڈر میں محفوظ' : 'Save to Folder'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
