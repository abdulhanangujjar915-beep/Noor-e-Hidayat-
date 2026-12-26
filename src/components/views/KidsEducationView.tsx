import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Heart,
  Smile,
  CheckCircle,
  Copy,
  Check,
  FolderPlus,
  ArrowRight,
  Star
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import {
  SIX_KALIMAS,
  FIVE_PILLARS,
  WUZU_STEPS,
  KIDS_MANNERS
} from '../../data/kidsEducationData';

export const KidsEducationView: React.FC = () => {
  const { language, openSaveModal, showToast } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  // Active sub-tab: 'kalimas' | 'pillars' | 'wuzu' | 'manners'
  const [activeTab, setActiveTab] = useState<'kalimas' | 'pillars' | 'wuzu' | 'manners'>('kalimas');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const subTabs = [
    { id: 'kalimas', labelUrdu: 'چھ کلمے', labelEn: '6 Kalimas', icon: '📖' },
    { id: 'pillars', labelUrdu: 'اسلام کے 5 ارکان', labelEn: '5 Pillars', icon: '🏛️' },
    { id: 'wuzu', labelUrdu: 'وضو کا طریقہ', labelEn: 'Wudu Steps', icon: '💧' },
    { id: 'manners', labelUrdu: 'اسلامی آداب', labelEn: 'Good Manners', icon: '🌱' },
  ];

  const handleCopyKalima = (kalima: typeof SIX_KALIMAS[0], idx: number) => {
    const text = `${kalima.nameUrdu}\n\n${kalima.arabic}\n\nاردو: ${kalima.urduTranslation}\n\nEnglish: ${kalima.englishTranslation}`;
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    showToast(language === 'ur' ? 'کلمہ کاپی ہو گیا!' : 'Kalima copied to clipboard!');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-7 pb-20">
      {/* View Header */}
      <div
        className="islamic-pattern-hero p-5 sm:p-7 rounded-3xl border shadow-[0_4px_20px_rgba(23,50,77,0.04)]"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <div className="flex items-center gap-2.5 mb-2">
          <span className="text-2xl">🌟</span>
          <h2 className="tracking-tight font-extrabold text-[#174C3A]">
            {language === 'ur' ? 'بچوں کے لیے بنیادی اسلامی تعلیم و تربیت' : 'Kids Islamic Education & Manners'}
          </h2>
        </div>
        <p className={`text-body text-[#333333] max-w-2xl ${language === 'ur' ? 'font-urdu' : ''}`}>
          {language === 'ur'
            ? 'بچوں کے لیے چھ کلمے، اسلام کے بنیادی ارکان، وضو کا آسان طریقہ اور روزمرہ کے اچھے اسلامی آداب۔'
            : 'Easy learning for children: 6 Kalimas, 5 Pillars of Islam, Step-by-Step Wudu guide, and daily Sunnah manners.'}
        </p>
      </div>

      {/* Sub Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
        {subTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl btn-text whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'text-white shadow-sm ring-1 ring-[#C9A44C]/50'
                  : 'btn-secondary-noor'
              }`}
              style={{
                backgroundColor: isActive ? currentTheme.primary : undefined,
              }}
            >
              <span>{tab.icon}</span>
              <span>{language === 'ur' ? tab.labelUrdu : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* 1. SIX KALIMAS */}
      {activeTab === 'kalimas' && (
        <div className="space-y-5">
          {SIX_KALIMAS.map((k, idx) => (
            <div
              key={k.number}
              className="noor-card p-5 sm:p-6 space-y-4 hover:shadow-[0_10px_24px_rgba(23,50,77,0.06)]"
            >
              <div className="flex items-center justify-between border-b pb-3.5" style={{ borderColor: currentTheme.borderColor }}>
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-bold small-label text-white shadow-xs flex-shrink-0 ring-1 ring-[#C9A44C]/40"
                    style={{ backgroundColor: currentTheme.primary }}
                  >
                    {k.number}
                  </span>
                  <h3 className="text-[#1D5945]">
                    {language === 'ur' ? k.nameUrdu : k.nameEn}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() =>
                      openSaveModal({
                        type: 'custom_note',
                        title: k.nameUrdu,
                        arabicText: k.arabic,
                        translation: k.urduTranslation,
                        source: 'چھ کلمے'
                      })
                    }
                    className="p-2 rounded-xl btn-secondary-noor cursor-pointer"
                    title="Save to folder"
                  >
                    <FolderPlus className="w-4 h-4 text-[#087F5B]" />
                  </button>
                  <button
                    onClick={() => handleCopyKalima(k, idx)}
                    className="p-2 rounded-xl btn-secondary-noor cursor-pointer"
                    title="Copy Kalima"
                  >
                    {copiedIndex === idx ? <Check className="w-4 h-4 text-[#087F5B]" /> : <Copy className="w-4 h-4 text-[#333333]" />}
                  </button>
                </div>
              </div>

              {/* Arabic Kalima Box (26px Amiri) */}
              <div className="bg-[#FBF8F1] p-4 sm:p-5 rounded-2xl border border-[#E6DFD1] text-right">
                <p
                  className="arabic-dua text-[#26364A]"
                  style={{ fontSize: `${1.625 * fontSizeScale}rem` }}
                  dir="rtl"
                >
                  {k.arabic}
                </p>
              </div>

              {/* Urdu Translation (17px Noto Nastaliq Urdu) */}
              <div className="p-4 rounded-2xl bg-[#EDF4F0]/60 border border-[#087F5B]/15">
                <span className="small-label font-bold uppercase tracking-wider block mb-1.5 text-[#153D43]">
                  {language === 'ur' ? 'اردو ترجمہ (بچوں کے لیے آسان مفہوم):' : 'Urdu Translation:'}
                </span>
                <p className="urdu-translation text-[#333333]" dir="rtl">
                  {k.urduTranslation}
                </p>
              </div>

              {/* English Translation */}
              <div className="p-3.5 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1]">
                <span className="small-label font-bold text-[#333333] uppercase tracking-wider block mb-1">
                  English Meaning:
                </span>
                <p className="text-body text-[#333333] italic">
                  {k.englishTranslation}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. FIVE PILLARS OF ISLAM */}
      {activeTab === 'pillars' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FIVE_PILLARS.map((p) => (
            <div
              key={p.step}
              className="noor-card p-5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-bold small-label text-white flex-shrink-0 ring-1 ring-[#C9A44C]/40"
                    style={{ backgroundColor: currentTheme.primary }}
                  >
                    {p.step}
                  </span>
                  <h3 className="text-[#1D5945]">
                    {language === 'ur' ? p.titleUrdu : p.titleEn}
                  </h3>
                </div>
                <p className={language === 'ur' ? 'urdu-translation text-[#333333]' : 'text-body text-[#333333] font-medium'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                  {language === 'ur' ? p.descUrdu : p.descEn}
                </p>
              </div>

              <div className="pt-2.5 border-t small-label text-[#333333] flex items-center justify-between" style={{ borderColor: currentTheme.borderColor }}>
                <span>رکن نمبر {p.step}</span>
                <span className="gold-pill px-2.5 py-0.5 rounded-full font-bold">بنیادِ دین</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. STEP-BY-STEP WUZU GUIDE */}
      {activeTab === 'wuzu' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#EDF4F0] border border-[#153D43]/20 text-body font-medium text-[#153D43] flex items-center gap-2.5">
            <span className="text-xl">💧</span>
            <p className={language === 'ur' ? 'font-urdu' : ''}>
              {language === 'ur'
                ? 'وضو نماز کی چابی اور نصف ایمان ہے۔ ہر عضو کو ترتیب سے تین تین بار دھونا سنت ہے۔'
                : 'Wudu is the key to prayer and purity is half of faith. Follow each step sequentially.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WUZU_STEPS.map((w) => (
              <div
                key={w.step}
                className="noor-card p-5 space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center font-bold small-label text-white shadow-xs flex-shrink-0"
                    style={{ backgroundColor: currentTheme.primary }}
                  >
                    {w.step}
                  </span>
                  <h4 className="text-[#1D5945]">
                    {language === 'ur' ? w.titleUrdu : w.titleEn}
                  </h4>
                </div>
                <p className={language === 'ur' ? 'urdu-translation text-[#333333]' : 'text-body text-[#333333]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                  {language === 'ur' ? w.descUrdu : w.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. GOOD ISLAMIC MANNERS */}
      {activeTab === 'manners' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {KIDS_MANNERS.map((m, idx) => (
            <div
              key={idx}
              className="noor-card p-5 space-y-2.5"
            >
              <h4 className="flex items-center gap-2 text-[#1D5945]">
                <span>🌱</span>
                <span>{language === 'ur' ? m.titleUrdu : m.titleEn}</span>
              </h4>
              <p className={language === 'ur' ? 'urdu-translation text-[#333333]' : 'text-body text-[#333333] font-medium'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                {language === 'ur' ? m.descUrdu : m.descEn}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
