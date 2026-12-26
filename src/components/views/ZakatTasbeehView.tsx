import React, { useState } from 'react';
import {
  Coins,
  Repeat,
  RotateCcw,
  Volume2,
  VolumeX,
  Vibrate,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FolderPlus,
  HelpCircle,
  DollarSign,
  TrendingUp,
  Download,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { TASBEEH_PRESETS } from '../../data/tasbeehPresets';
import {
  ZakatAssets,
  DEFAULT_RATES,
  calculateZakat,
  SILVER_NISAB_GRAMS,
  GOLD_NISAB_GRAMS
} from '../../utils/zakatCalculator';
import { TasbeehPreset } from '../../types';

export const ZakatTasbeehView: React.FC = () => {
  const { language, openSaveModal, showToast } = useApp();
  const { currentTheme } = useTheme();

  // Active sub-tab: 'tasbeeh' | 'zakat'
  const [activeTab, setActiveTab] = useState<'tasbeeh' | 'zakat'>('tasbeeh');

  // ================= TASBEEH STATE =================
  const [selectedDhikr, setSelectedDhikr] = useState<TasbeehPreset>(TASBEEH_PRESETS[0]);
  const [count, setCount] = useState<number>(0);
  const [target, setTarget] = useState<number>(33);
  const [laps, setLaps] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [vibrateEnabled, setVibrateEnabled] = useState<boolean>(true);

  // Play subtle web audio beep/click
  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(580, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch {
      // AudioContext unavailable
    }
  };

  const handleTasbeehClick = () => {
    playClickSound();
    if (vibrateEnabled && 'vibrate' in navigator) {
      navigator.vibrate(35);
    }

    const nextCount = count + 1;
    if (target > 0 && nextCount >= target) {
      setCount(0);
      setLaps((l) => l + 1);
      // Confetti celebration
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
      showToast(language === 'ur' ? 'ماشاء اللہ! ایک چکر مکمل ہو گیا!' : 'MashaAllah! Cycle completed!');
    } else {
      setCount(nextCount);
    }
  };

  const resetTasbeeh = () => {
    setCount(0);
    setLaps(0);
  };

  // ================= ZAKAT STATE =================
  const [currency, setCurrency] = useState<keyof typeof DEFAULT_RATES>('PKR');
  const rates = DEFAULT_RATES[currency];

  const [nisabStandard, setNisabStandard] = useState<'silver' | 'gold'>('silver');
  const [assets, setAssets] = useState<ZakatAssets>({
    goldGrams: 0,
    goldRatePerGram: rates.goldPerGram,
    silverGrams: 0,
    silverRatePerGram: rates.silverPerGram,
    cashInHand: 0,
    bankBalance: 0,
    businessGoods: 0,
    sharesAndInvestments: 0,
    moneyOwedToYou: 0,
    otherAssets: 0,
    debtsOwed: 0,
    immediateBills: 0,
    currency: rates.currencySymbol
  });

  const handleCurrencyChange = (newCur: keyof typeof DEFAULT_RATES) => {
    setCurrency(newCur);
    const newRates = DEFAULT_RATES[newCur];
    setAssets((prev: ZakatAssets) => ({
      ...prev,
      goldRatePerGram: newRates.goldPerGram,
      silverRatePerGram: newRates.silverPerGram,
      currency: newRates.currencySymbol
    }));
  };

  const zakatResult = calculateZakat(assets, nisabStandard);

  const saveZakatSummary = () => {
    const summary = `کل مالیت: ${assets.currency} ${zakatResult.totalAssets.toLocaleString()} | واجب الادا زکوٰۃ (2.5%): ${assets.currency} ${zakatResult.zakatDue.toLocaleString()} (معیار: ${nisabStandard === 'silver' ? 'نصابِ چاندی' : 'نصابِ سونا'})`;
    openSaveModal({
      type: 'zakat',
      title: `زکوٰۃ کا سالانہ حساب (${zakatResult.calculationDate})`,
      translation: summary,
      source: 'زکوٰۃ کیلکولیٹر'
    });
  };

  return (
    <div className="space-y-7 pb-20">
      {/* Top Segment Switcher */}
      <div className="flex items-center justify-center">
        <div className="noor-card inline-flex p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab('tasbeeh')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl btn-text transition-all cursor-pointer ${
              activeTab === 'tasbeeh'
                ? 'btn-primary-noor'
                : 'text-[#26364A] hover:bg-[#FBF8F1]'
            }`}
            style={{
              backgroundColor: activeTab === 'tasbeeh' ? currentTheme.primary : 'transparent'
            }}
          >
            <Repeat className="w-4 h-4" />
            <span>{language === 'ur' ? 'تسبیح کاؤنٹر' : 'Tasbeeh Counter'}</span>
          </button>

          <button
            onClick={() => setActiveTab('zakat')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl btn-text transition-all cursor-pointer ${
              activeTab === 'zakat'
                ? 'btn-primary-noor'
                : 'text-[#26364A] hover:bg-[#FBF8F1]'
            }`}
            style={{
              backgroundColor: activeTab === 'zakat' ? currentTheme.primary : 'transparent'
            }}
          >
            <Coins className="w-4 h-4" />
            <span>{language === 'ur' ? 'زکوٰۃ کیلکولیٹر' : 'Zakat Calculator'}</span>
          </button>
        </div>
      </div>

      {/* ================= SECTION 1: TASBEEH COUNTER ================= */}
      {activeTab === 'tasbeeh' && (
        <div className="space-y-7">
          {/* Dhikr Preset Picker */}
          <div className="noor-card p-5 space-y-3">
            <label className="small-label font-bold text-[#26364A] uppercase tracking-wider block">
              {language === 'ur' ? 'ذکر و تسبیح کا انتخاب:' : 'Select Dhikr / Adhkar:'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {TASBEEH_PRESETS.map((p) => {
                const isSelected = selectedDhikr.id === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedDhikr(p);
                      setTarget(p.recommendedCount);
                      setCount(0);
                    }}
                    className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#EDF4F0] border-[#087F5B] ring-2 ring-[#C9A44C]/60 shadow-xs'
                        : 'bg-white border-[#E6DFD1] hover:bg-[#FBF8F1]'
                    }`}
                  >
                    <p className="font-amiri text-lg font-bold text-[#26364A] line-clamp-1">
                      {p.arabic}
                    </p>
                    <span className="small-label text-[#333333] mt-1 line-clamp-1">
                      {p.transliteration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Dhikr Display & Main Clicker */}
          <div className="noor-card islamic-pattern-hero p-6 sm:p-8 flex flex-col items-center justify-center space-y-6 text-center overflow-hidden">
            {/* Arabic & Translation */}
            <div className="space-y-2 max-w-lg">
              <p className="arabic-quran font-extrabold text-[#26364A]" dir="rtl">
                {selectedDhikr.arabic}
              </p>
              <p className="text-body font-bold text-[#087F5B]">
                {selectedDhikr.transliteration}
              </p>
              <p className={language === 'ur' ? 'urdu-translation text-[#26364A]' : 'text-body text-[#333333]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                {language === 'ur' ? selectedDhikr.urduTranslation : selectedDhikr.englishTranslation}
              </p>
            </div>

            {/* Target Selectors */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {[33, 99, 100, 1000, 0].map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setTarget(t);
                    setCount(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl btn-text transition-colors cursor-pointer ${
                    target === t
                      ? 'bg-[#17324D] text-white'
                      : 'btn-secondary-noor'
                  }`}
                >
                  {t === 0 ? (language === 'ur' ? 'بے شمار' : 'Free') : t}
                </button>
              ))}
            </div>

            {/* Giant Circular Tactile Clicker */}
            <div className="relative flex items-center justify-center my-2">
              {/* Outer progress ring */}
              <div
                className="w-56 h-56 sm:w-64 sm:h-64 rounded-full border-8 border-[#EDF4F0] flex items-center justify-center shadow-inner relative bg-white"
                style={{ boxShadow: '0 0 0 2px rgba(201, 164, 76, 0.35)' }}
              >
                {/* Clickable inner button */}
                <button
                  onClick={handleTasbeehClick}
                  className="w-44 h-44 sm:w-52 sm:h-52 rounded-full text-white shadow-xl flex flex-col items-center justify-center transition-transform active:scale-95 select-none cursor-pointer group"
                  style={{
                    backgroundColor: currentTheme.primary,
                    boxShadow: '0 10px 24px rgba(8, 127, 91, 0.28), inset 0 0 0 2px rgba(201, 164, 76, 0.45)'
                  }}
                >
                  <span className="text-5xl sm:text-6xl font-extrabold tracking-tight font-mono">
                    {count}
                  </span>
                  <span className="text-xs uppercase tracking-widest mt-1 opacity-90">
                    {target > 0 ? `/ ${target}` : (language === 'ur' ? 'کلک کریں' : 'TAP')}
                  </span>
                </button>
              </div>
            </div>

            {/* Stats & Utility Controls */}
            <div className="flex items-center justify-between w-full max-w-sm pt-3 border-t" style={{ borderColor: currentTheme.borderColor }}>
              {/* Sound & Vibrate toggles */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`p-2 rounded-xl border cursor-pointer transition-colors ${
                    soundEnabled ? 'bg-[#EDF4F0] text-[#087F5B] border-[#087F5B]/35' : 'bg-white text-[#333333] border-[#E6DFD1]'
                  }`}
                  title="Toggle sound click"
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setVibrateEnabled(!vibrateEnabled)}
                  className={`p-2 rounded-xl border cursor-pointer transition-colors ${
                    vibrateEnabled ? 'bg-[#EDF4F0] text-[#087F5B] border-[#087F5B]/35' : 'bg-white text-[#333333] border-[#E6DFD1]'
                  }`}
                  title="Toggle vibration"
                >
                  <Vibrate className="w-4 h-4" />
                </button>
              </div>

              {/* Laps counter */}
              <div className="small-label font-semibold text-[#26364A]">
                <span>{language === 'ur' ? 'چکر (Laps): ' : 'Laps: '}</span>
                <span className="text-[#087F5B] font-bold tabular-nums">{laps}</span>
              </div>

              {/* Reset */}
              <button
                onClick={resetTasbeeh}
                className="px-3 py-2 rounded-xl btn-secondary-noor hover:text-red-700 hover:bg-red-50 cursor-pointer btn-text flex items-center gap-1"
                title="Reset counter"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{language === 'ur' ? 'صفر کریں' : 'Reset'}</span>
              </button>
            </div>

            {/* Dhikr Virtue Card */}
            <div className="p-4 rounded-2xl gold-pill urdu-translation text-[#26364A] max-w-lg text-right flex items-start gap-2.5" dir="rtl">
              <Sparkles className="w-4 h-4 text-[#C9A44C] flex-shrink-0 mt-2" />
              <p>
                <strong>فضیلت: </strong>
                {selectedDhikr.virtueUrdu}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= SECTION 2: ZAKAT CALCULATOR ================= */}
      {activeTab === 'zakat' && (
        <div className="space-y-7">
          {/* Settings & Currency Header */}
          <div className="noor-card p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h3 className={`font-bold text-[#1D5945] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur' ? 'شرعی زکوٰۃ کیلکولیٹر' : 'Shariah Zakat Calculator'}
              </h3>
              <p className={`text-body text-[#333333] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur'
                  ? 'سونے یا چاندی کے نصاب کے مطابق 2.5 فیصد واجب الادا زکوٰۃ کا درست تعین'
                  : 'Calculate your annual 2.5% Zakat obligation based on Gold or Silver Nisab'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label className="small-label text-[#333333] font-medium">
                {language === 'ur' ? 'کرنسی:' : 'Currency:'}
              </label>
              <select
                value={currency}
                onChange={(e) => handleCurrencyChange(e.target.value as any)}
                className="btn-text p-2 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
              >
                <option value="PKR">PKR (روپیہ)</option>
                <option value="USD">USD ($)</option>
                <option value="SAR">SAR (ریال)</option>
                <option value="AED">AED (درہم)</option>
                <option value="GBP">GBP (£)</option>
                <option value="EUR">EUR (€)</option>
                <option value="INR">INR (₹)</option>
              </select>
            </div>
          </div>

          {/* Nisab Selector Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <button
              onClick={() => setNisabStandard('silver')}
              className={`noor-card p-4 text-left cursor-pointer ${
                nisabStandard === 'silver'
                  ? 'bg-[#EDF4F0] border-[#087F5B] ring-2 ring-[#C9A44C]/60'
                  : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="btn-text font-bold text-[#26364A]">
                  {language === 'ur' ? 'چاندی کا نصاب (جمہور علماء کا راجح قول)' : 'Silver Nisab (Precautionary Standard)'}
                </span>
                <span className="small-label font-semibold px-2.5 py-0.5 rounded-full bg-[#EDF4F0] text-[#087F5B] border border-[#087F5B]/25 flex-shrink-0">
                  {SILVER_NISAB_GRAMS}g (52.5 تولہ)
                </span>
              </div>
              <p className="text-body font-bold text-[#087F5B] mt-1 tabular-nums">
                {assets.currency} {zakatResult.silverNisabValue.toLocaleString()}
              </p>
            </button>

            <button
              onClick={() => setNisabStandard('gold')}
              className={`noor-card p-4 text-left cursor-pointer ${
                nisabStandard === 'gold'
                  ? 'bg-[#EDF4F0] border-[#087F5B] ring-2 ring-[#C9A44C]/60'
                  : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="btn-text font-bold text-[#26364A]">
                  {language === 'ur' ? 'سونے کا نصاب' : 'Gold Nisab'}
                </span>
                <span className="small-label font-semibold px-2.5 py-0.5 rounded-full gold-pill flex-shrink-0">
                  {GOLD_NISAB_GRAMS}g (7.5 تولہ)
                </span>
              </div>
              <p className="text-body font-bold text-[#087F5B] mt-1 tabular-nums">
                {assets.currency} {zakatResult.goldNisabValue.toLocaleString()}
              </p>
            </button>
          </div>

          {/* Inputs Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Zakatable Assets */}
            <div className="noor-card p-5 space-y-4">
              <div className="flex items-center gap-2 border-b pb-3" style={{ borderColor: currentTheme.borderColor }}>
                <TrendingUp className="w-5 h-5 text-[#087F5B]" />
                <h4 className={`font-bold text-[#243447] ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {language === 'ur' ? '1. قابلِ زکوٰۃ اثاثہ جات' : '1. Zakatable Assets'}
                </h4>
              </div>

              {/* Gold */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="small-label text-[#333333] font-bold block mb-1">
                    {language === 'ur' ? 'سونا (گرام):' : 'Gold (Grams):'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={assets.goldGrams || ''}
                    onChange={(e) => setAssets({ ...assets, goldGrams: parseFloat(e.target.value) || 0 })}
                    placeholder="0"
                    className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="small-label text-[#333333] font-bold block mb-1">
                    {language === 'ur' ? 'سونے کا ریٹ فی گرام:' : 'Gold Rate / gram:'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={assets.goldRatePerGram || ''}
                    onChange={(e) => setAssets({ ...assets, goldRatePerGram: parseFloat(e.target.value) || 0 })}
                    className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                  />
                </div>
              </div>

              {/* Silver */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="small-label text-[#333333] font-bold block mb-1">
                    {language === 'ur' ? 'چاندی (گرام):' : 'Silver (Grams):'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={assets.silverGrams || ''}
                    onChange={(e) => setAssets({ ...assets, silverGrams: parseFloat(e.target.value) || 0 })}
                    placeholder="0"
                    className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="small-label text-[#333333] font-bold block mb-1">
                    {language === 'ur' ? 'چاندی کا ریٹ فی گرام:' : 'Silver Rate / gram:'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={assets.silverRatePerGram || ''}
                    onChange={(e) => setAssets({ ...assets, silverRatePerGram: parseFloat(e.target.value) || 0 })}
                    className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                  />
                </div>
              </div>

              {/* Cash & Bank */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="small-label text-[#333333] font-bold block mb-1">
                    {language === 'ur' ? 'نقدی رقم (Cash):' : 'Cash in Hand:'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={assets.cashInHand || ''}
                    onChange={(e) => setAssets({ ...assets, cashInHand: parseFloat(e.target.value) || 0 })}
                    placeholder="0"
                    className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="small-label text-[#333333] font-bold block mb-1">
                    {language === 'ur' ? 'بینک بیلنس:' : 'Bank Balance:'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={assets.bankBalance || ''}
                    onChange={(e) => setAssets({ ...assets, bankBalance: parseFloat(e.target.value) || 0 })}
                    placeholder="0"
                    className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                  />
                </div>
              </div>

              {/* Business Goods & Investments */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="small-label text-[#333333] font-bold block mb-1">
                    {language === 'ur' ? 'تجارتی مالِ تجارت:' : 'Business Stock/Goods:'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={assets.businessGoods || ''}
                    onChange={(e) => setAssets({ ...assets, businessGoods: parseFloat(e.target.value) || 0 })}
                    placeholder="0"
                    className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="small-label text-[#333333] font-bold block mb-1">
                    {language === 'ur' ? 'حصص اور سرمایہ کاری:' : 'Shares & Investments:'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={assets.sharesAndInvestments || ''}
                    onChange={(e) => setAssets({ ...assets, sharesAndInvestments: parseFloat(e.target.value) || 0 })}
                    placeholder="0"
                    className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                  />
                </div>
              </div>

              {/* Receivables */}
              <div>
                <label className="small-label text-[#333333] font-bold block mb-1">
                  {language === 'ur' ? 'وصول طلب قرضہ جات (جو واپس ملنے کی امید ہو):' : 'Receivable Loans (Expected back):'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={assets.moneyOwedToYou || ''}
                  onChange={(e) => setAssets({ ...assets, moneyOwedToYou: parseFloat(e.target.value) || 0 })}
                  placeholder="0"
                  className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                />
              </div>
            </div>

            {/* Deductions & Final Result Card */}
            <div className="space-y-5">
              {/* Liabilities */}
              <div className="noor-card p-5 space-y-4">
                <div className="flex items-center gap-2 border-b pb-3" style={{ borderColor: currentTheme.borderColor }}>
                  <Coins className="w-5 h-5 text-[#C9A44C]" />
                  <h4 className={`font-bold text-[#243447] ${language === 'ur' ? 'font-urdu' : ''}`}>
                    {language === 'ur' ? '2. منہا کرنے والی واجبات' : '2. Deductible Liabilities'}
                  </h4>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="small-label text-[#333333] font-bold block mb-1">
                      {language === 'ur' ? 'قرض جو ادا کرنا ہو:' : 'Debts Owed by You:'}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={assets.debtsOwed || ''}
                      onChange={(e) => setAssets({ ...assets, debtsOwed: parseFloat(e.target.value) || 0 })}
                      placeholder="0"
                      className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                    />
                  </div>
                  <div>
                    <label className="small-label text-[#333333] font-bold block mb-1">
                      {language === 'ur' ? 'فوری بل / واجبات:' : 'Immediate Due Bills:'}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={assets.immediateBills || ''}
                      onChange={(e) => setAssets({ ...assets, immediateBills: parseFloat(e.target.value) || 0 })}
                      placeholder="0"
                      className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                    />
                  </div>
                </div>
              </div>

              {/* Computation Result */}
              <div
                className="noor-card p-6 space-y-4"
                style={{ borderColor: 'rgba(201, 164, 76, 0.5)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: currentTheme.borderColor }}>
                  <span className="text-body font-bold text-[#26364A]">
                    {language === 'ur' ? 'زکوٰۃ کا خلاصہ و نتیجہ' : 'Calculation Summary'}
                  </span>
                  <span
                    className={`small-label font-bold px-3 py-1 rounded-full ${
                      zakatResult.isEligibleForZakat
                        ? 'bg-[#EDF4F0] text-[#087F5B] border border-[#087F5B]/30'
                        : 'bg-[#FBF8F1] text-[#333333] border border-[#E6DFD1]'
                    }`}
                  >
                    {zakatResult.isEligibleForZakat
                      ? (language === 'ur' ? 'صاحبِ نصاب (زکوٰۃ واجب ہے)' : 'Zakat Obligatory')
                      : (language === 'ur' ? 'نصاب سے کم' : 'Below Nisab')}
                  </span>
                </div>

                <div className="space-y-2 text-body">
                  <div className="flex items-center justify-between text-[#333333]">
                    <span>{language === 'ur' ? 'کل قابلِ زکوٰۃ اثاثے:' : 'Total Zakatable Assets:'}</span>
                    <span className="font-semibold text-[#26364A] tabular-nums">
                      {assets.currency} {zakatResult.totalAssets.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#333333]">
                    <span>{language === 'ur' ? 'منہا شدہ قرض و واجبات:' : 'Total Deductions:'}</span>
                    <span className="font-semibold text-red-700 tabular-nums">
                      - {assets.currency} {zakatResult.totalLiabilities.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#26364A] font-bold pt-2 border-t" style={{ borderColor: currentTheme.borderColor }}>
                    <span>{language === 'ur' ? 'خالص مالیت:' : 'Net Zakatable Wealth:'}</span>
                    <span className="tabular-nums">
                      {assets.currency} {zakatResult.netZakatableWealth.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Big Zakat Due Banner */}
                <div
                  className="p-4 rounded-2xl text-center space-y-1 border"
                  style={{
                    backgroundColor: currentTheme.primaryLight,
                    borderColor: 'rgba(201, 164, 76, 0.45)'
                  }}
                >
                  <span className="small-label font-bold text-[#26364A] uppercase tracking-wider block">
                    {language === 'ur' ? 'واجب الادا زکوٰۃ (2.5%)' : 'Total Zakat Due (2.5%)'}
                  </span>
                  <h3
                    className="font-extrabold tabular-nums text-[#174C3A]"
                  >
                    {assets.currency} {zakatResult.zakatDue.toLocaleString()}
                  </h3>
                </div>

                {/* Save to Folder Button */}
                <button
                  onClick={saveZakatSummary}
                  className="w-full py-2.5 rounded-xl btn-primary-noor btn-text flex items-center justify-center gap-2 cursor-pointer"
                  style={{ backgroundColor: currentTheme.primary }}
                >
                  <FolderPlus className="w-4 h-4" />
                  <span>{language === 'ur' ? 'زکوٰۃ کی رپورٹ فولڈر میں محفوظ کریں' : 'Save Zakat Summary to Folder'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
