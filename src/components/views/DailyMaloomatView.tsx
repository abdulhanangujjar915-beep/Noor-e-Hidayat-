import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Scroll,
  Heart,
  FolderPlus,
  Calendar,
  Clock,
  CheckCircle,
  Share2,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { DAILY_KNOWLEDGE_LIST, ISLAMIC_MONTHS } from '../../data/dailyKnowledge';
import { getHijriDate } from '../../utils/prayerTimes';

export const DailyMaloomatView: React.FC = () => {
  const { language, openSaveModal } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  const [activeDayIndex, setActiveDayIndex] = useState<number>(0);
  const dailyData = DAILY_KNOWLEDGE_LIST[activeDayIndex] || DAILY_KNOWLEDGE_LIST[0];
  const hijri = getHijriDate();

  const islamicEvents = [
    { titleUrdu: 'رمضان المبارک کا آغاز', titleEn: 'Start of Ramadan', monthUrdu: 'رمضان المبارک', status: 'برکتوں اور بخشش کا مہینہ' },
    { titleUrdu: 'لیلۃ القدر', titleEn: 'Laylatul Qadr', monthUrdu: 'رمضان کی طاق راتیں', status: 'ہزار مہینوں سے افضل رات' },
    { titleUrdu: 'عید الفطر', titleEn: 'Eid al-Fitr', monthUrdu: '1 شوال المکرم', status: 'مسلمانوں کا خوشی کا تہوار' },
    { titleUrdu: 'یومِ عرفہ اور حج', titleEn: 'Day of Arafah & Hajj', monthUrdu: '9 ذوالحجہ', status: 'مغفرت اور دعا کا عظیم دن' },
    { titleUrdu: 'عید الاضحیٰ', titleEn: 'Eid al-Adha', monthUrdu: '10 ذوالحجہ', status: 'سنتِ ابراہیمی اور قربانی' },
    { titleUrdu: 'یومِ عاشورہ', titleEn: 'Day of Ashura', monthUrdu: '10 محرم الحرام', status: 'روزہ رکھنے کی مسنون فضیلت' },
  ];

  return (
    <div className="space-y-7 pb-20">
      {/* Title Header */}
      <div
        className="rounded-3xl p-5 sm:p-7 border islamic-pattern-hero shadow-[0_4px_20px_rgba(23,50,77,0.04)] space-y-2"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <h2 className="tracking-tight text-[#174C3A]">
          {language === 'ur' ? 'روزانہ کی اسلامی معلومات و حکمت' : 'Daily Islamic Knowledge & Wisdom'}
        </h2>
        <p className={`text-body text-[#333333] max-w-2xl ${language === 'ur' ? 'font-urdu' : ''}`}>
          {language === 'ur'
            ? 'ہر دن کے لیے منتخب قرآنی آیت، حدیثِ رسول ﷺ، مسنون عمل، دعا اور تاریخی واقعہ۔'
            : 'Curated daily verses, prophetic traditions, Sunnah habits, supplications, and history.'}
        </p>
      </div>

      {/* Date Switcher Pill Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 noor-card p-4">
        <div className="flex items-center gap-2.5">
          <Calendar className="w-5 h-5 flex-shrink-0" style={{ color: currentTheme.primary }} />
          <div>
            <h4 className="text-[#1D5945]">
              {language === 'ur'
                ? `${hijri.day} ${hijri.monthNameUrdu} ${hijri.year}ھ`
                : `${hijri.day} ${hijri.monthNameEn} ${hijri.year} AH`}
            </h4>
            <span className="small-label text-[#333333]">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {DAILY_KNOWLEDGE_LIST.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setActiveDayIndex(idx)}
              className={`px-3.5 py-2 rounded-xl btn-text transition-colors cursor-pointer ${
                activeDayIndex === idx
                  ? 'text-white shadow-xs'
                  : 'bg-[#FBF8F1] border border-[#E6DFD1] text-[#26364A] hover:bg-[#EDF4F0]'
              }`}
              style={{
                backgroundColor: activeDayIndex === idx ? currentTheme.primary : undefined
              }}
            >
              {language === 'ur' ? `دن ${idx + 1}` : `Day ${idx + 1}`}
            </button>
          ))}
        </div>
      </div>

      {/* Daily Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Daily Ayat Card */}
        <div className="manuscript-card p-6 sm:p-7 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b pb-3.5" style={{ borderColor: currentTheme.borderColor }}>
              <span className="small-label font-bold text-[#087F5B]">
                {language === 'ur' ? 'آج کی آیتِ مبارکہ' : 'Ayat of the Day'}
              </span>
              <span className="small-label text-[#7A5810] font-semibold">
                {dailyData.ayat.reference}
              </span>
            </div>

            <div className="arabic-manuscript-box p-5 sm:p-6 text-right">
              <p
                className="arabic-quran text-[#26364A]"
                style={{ fontSize: `${1.8 * fontSizeScale}rem` }}
                dir="rtl"
              >
                {dailyData.ayat.arabic}
              </p>
            </div>

            <div className="ornament-divider" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#C9A44C] flex-shrink-0">
                <path d="M8 0.5 L10.2 5.8 L15.5 8 L10.2 10.2 L8 15.5 L5.8 10.2 L0.5 8 L5.8 5.8 Z" stroke="currentColor" strokeWidth="1.1" fill="#FCF6E8" />
              </svg>
            </div>

            <p className={language === 'ur' ? 'urdu-translation text-[#26364A]' : 'text-body text-[#26364A] font-medium'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
              {language === 'ur' ? dailyData.ayat.translationUrdu : dailyData.ayat.translationEn}
            </p>

            <div className="p-4 urdu-reading-box urdu-translation text-[#26364A]" dir="rtl">
              <strong>{language === 'ur' ? 'روحانی تدبر: ' : 'Reflection: '}</strong>
              <span>{dailyData.ayat.reflection}</span>
            </div>
          </div>

          <div className="pt-3 border-t flex justify-end" style={{ borderColor: currentTheme.borderColor }}>
            <button
              onClick={() =>
                openSaveModal({
                  type: 'ayat',
                  title: 'آج کی قرآنی آیت',
                  arabicText: dailyData.ayat.arabic,
                  translation: dailyData.ayat.translationUrdu,
                  source: dailyData.ayat.reference
                })
              }
              className="px-3.5 py-2 rounded-xl btn-secondary-noor btn-text flex items-center gap-1.5 cursor-pointer"
            >
              <FolderPlus className="w-4 h-4 text-[#087F5B]" />
              <span>{language === 'ur' ? 'فولڈر میں محفوظ کریں' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* 2. Daily Hadith Card */}
        <div className="manuscript-card p-6 sm:p-7 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b pb-3.5" style={{ borderColor: currentTheme.borderColor }}>
              <span className="small-label font-bold text-[#7A5810]">
                {language === 'ur' ? 'آج کی حدیثِ مبارکہ' : 'Hadith of the Day'}
              </span>
              <span className="small-label text-[#333333] font-semibold">
                {dailyData.hadith.book}
              </span>
            </div>

            <div className="arabic-manuscript-box p-5 sm:p-6 text-right">
              <p
                className="arabic-dua text-[#26364A]"
                style={{ fontSize: `${1.68 * fontSizeScale}rem` }}
                dir="rtl"
              >
                {dailyData.hadith.arabic}
              </p>
            </div>

            <div className="ornament-divider" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#C9A44C] flex-shrink-0">
                <path d="M8 0.5 L10.2 5.8 L15.5 8 L10.2 10.2 L8 15.5 L5.8 10.2 L0.5 8 L5.8 5.8 Z" stroke="currentColor" strokeWidth="1.1" fill="#FCF6E8" />
              </svg>
            </div>

            <p className={language === 'ur' ? 'urdu-translation text-[#26364A]' : 'text-body text-[#26364A] font-medium'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
              {language === 'ur' ? dailyData.hadith.translationUrdu : dailyData.hadith.translationEn}
            </p>

            <div className="p-4 virtue-callout-box urdu-translation text-[#5C410A]" dir="rtl">
              <strong>{language === 'ur' ? 'عملی سبق: ' : 'Practical Lesson: '}</strong>
              <span>{dailyData.hadith.lesson}</span>
            </div>
          </div>

          <div className="pt-3 border-t flex justify-end" style={{ borderColor: currentTheme.borderColor }}>
            <button
              onClick={() =>
                openSaveModal({
                  type: 'hadith',
                  title: 'آج کی حدیثِ مبارکہ',
                  arabicText: dailyData.hadith.arabic,
                  translation: dailyData.hadith.translationUrdu,
                  source: dailyData.hadith.book
                })
              }
              className="px-3.5 py-2 rounded-xl btn-secondary-noor btn-text flex items-center gap-1.5 cursor-pointer"
            >
              <FolderPlus className="w-4 h-4 text-[#087F5B]" />
              <span>{language === 'ur' ? 'فولڈر میں محفوظ کریں' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* 3. Daily Sunnah Card */}
        <div className="noor-card p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#087F5B] small-label font-bold uppercase tracking-wider">
            <span className="p-1.5 rounded-lg bg-[#EDF4F0]">🌱</span>
            <span>{language === 'ur' ? 'آج کی مسنون سنت' : 'Sunnah of the Day'}</span>
          </div>

          <h4 className="text-[#1D5945]">
            {language === 'ur' ? dailyData.sunnah.titleUrdu : dailyData.sunnah.titleEn}
          </h4>

          <p className={language === 'ur' ? 'urdu-translation text-[#333333]' : 'text-body text-[#333333]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
            {language === 'ur' ? dailyData.sunnah.descriptionUrdu : dailyData.sunnah.descriptionEn}
          </p>

          <div className="p-3.5 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1] urdu-translation text-[#26364A]" dir="rtl">
            <strong className="text-[#087F5B] font-semibold">{language === 'ur' ? 'برکت و فائدہ: ' : 'Benefit: '}</strong>
            <span>{dailyData.sunnah.benefit}</span>
          </div>
        </div>

        {/* 4. Daily Supplication (Dua) Card */}
        <div className="noor-card p-5 sm:p-6 space-y-3 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#826012] small-label font-bold uppercase tracking-wider">
                <span className="p-1.5 rounded-lg bg-[#FCF6E6]">🤲</span>
                <span>{language === 'ur' ? 'روزانہ کی مسنون دعا' : 'Daily Dua'}</span>
              </div>
              <span className="small-label text-[#333333]">
                {dailyData.duaOfTheDay.whenToRecite}
              </span>
            </div>

            <h4 className="text-[#1D5945]">
              {language === 'ur' ? dailyData.duaOfTheDay.titleUrdu : dailyData.duaOfTheDay.titleEn}
            </h4>

            <div className="arabic-manuscript-box p-5 text-right">
              <p className="arabic-dua text-[#26364A]" style={{ fontSize: `${1.65 * fontSizeScale}rem` }} dir="rtl">
                {dailyData.duaOfTheDay.arabic}
              </p>
            </div>

            <p className={language === 'ur' ? 'urdu-translation text-[#333333]' : 'text-body text-[#333333] font-medium'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
              {language === 'ur' ? dailyData.duaOfTheDay.urdu : dailyData.duaOfTheDay.english}
            </p>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={() =>
                openSaveModal({
                  type: 'dua',
                  title: dailyData.duaOfTheDay.titleUrdu,
                  arabicText: dailyData.duaOfTheDay.arabic,
                  translation: dailyData.duaOfTheDay.urdu,
                  source: 'مسنون دعا'
                })
              }
              className="px-3.5 py-2 rounded-xl btn-secondary-noor btn-text flex items-center gap-1.5 cursor-pointer"
            >
              <FolderPlus className="w-4 h-4 text-[#087F5B]" />
              <span>{language === 'ur' ? 'فولڈر میں محفوظ کریں' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. Seerat & History Card */}
      <div className="noor-card p-5 sm:p-7 space-y-3">
        <div className="flex items-center gap-2 text-[#826012] small-label font-bold uppercase tracking-wider">
          <span className="p-1.5 rounded-lg bg-[#FCF6E6]">📜</span>
          <span>{language === 'ur' ? 'سیرت النبی ﷺ اور اسلامی تاریخ' : 'Prophetic History & Seerat'}</span>
        </div>

        <h3 className="text-[#C49A45]">
          {language === 'ur' ? dailyData.seeratEvent.titleUrdu : dailyData.seeratEvent.titleEn}
        </h3>

        <p className={language === 'ur' ? 'urdu-translation text-[#333333]' : 'text-body text-[#333333]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
          {language === 'ur' ? dailyData.seeratEvent.detailUrdu : dailyData.seeratEvent.detailEn}
        </p>
      </div>

      {/* 6. Islamic Calendar & Key Events */}
      <div className="noor-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5" style={{ color: currentTheme.primary }} />
          <h3 className="text-[#C49A45]">
            {language === 'ur' ? 'اہم اسلامی ایام و مقدس مناسبات' : 'Sacred Islamic Dates'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {islamicEvents.map((evt, i) => (
            <div key={i} className="p-4 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1] space-y-1.5">
              <span className="small-label font-bold gold-pill px-3 py-0.5 rounded-full inline-block">
                {evt.monthUrdu}
              </span>
              <h4 className="text-[#1D5945]">
                {language === 'ur' ? evt.titleUrdu : evt.titleEn}
              </h4>
              <p className="text-body text-[#333333]">
                {evt.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
