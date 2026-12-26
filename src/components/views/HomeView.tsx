import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  BookOpen,
  Scroll,
  Clock,
  Compass,
  Play,
  Pause,
  FolderPlus,
  Coins,
  Repeat,
  ChevronRight,
  Baby,
  Moon,
  HeartHandshake,
  Languages,
  CheckCircle2,
  Calendar,
  Volume2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { DAILY_KNOWLEDGE_LIST } from '../../data/dailyKnowledge';
import { IMPORTANT_AYATS } from '../../data/quranData';
import { AUTHENTIC_HADITHS } from '../../data/hadithData';
import { calculatePrayerTimes, getHijriDate } from '../../utils/prayerTimes';
import { NavTab } from '../Navbar';
import { IslamicReciterAvatar } from '../IslamicReciterAvatar';

interface HomeViewProps {
  setActiveTab: (tab: NavTab) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setActiveTab }) => {
  const {
    language,
    setLanguage,
    selectedReciter,
    playAyat,
    togglePlayPause,
    isPlaying,
    currentPlayingAyat,
    openSaveModal,
    selectedCity,
    userCoords,
    useGpsLocation,
    asrMethod
  } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  const [now, setNow] = useState<Date>(new Date());
  const [archImageOk, setArchImageOk] = useState(true);
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hijri = getHijriDate(now);
  const lat = useGpsLocation && userCoords ? userCoords.lat : selectedCity.lat;
  const lng = useGpsLocation && userCoords ? userCoords.lng : selectedCity.lng;
  const prayerData = calculatePrayerTimes(lat, lng, now, asrMethod);

  const featuredAyat = IMPORTANT_AYATS[0]; // Ayat-ul-Kursi

  // Calculate live hours, minutes, seconds for prayer countdown
  const totalSecs = prayerData.nextPrayer.secondsRemaining;
  const hoursLeft = Math.floor(totalSecs / 3600);
  const minsLeft = Math.floor((totalSecs % 3600) / 60);
  const secsLeft = totalSecs % 60;

  return (
    <div className="space-y-8 pb-20">
      {/* 1. HERO SPOTLIGHT WITH SUNSET DUA & MOSQUE BACKGROUND */}
      <div className="rounded-[2rem] p-6 sm:p-9 lg:p-11 relative overflow-hidden border border-[#C9A44C]/45 shadow-[0_14px_40px_rgba(23,50,77,0.18)] min-h-[260px] sm:min-h-[300px] flex items-center bg-[#17324D]">
        {/* User Sunset Dua & Mosque Photograph */}
        {archImageOk && (
          <img
            src="/assets/aistudio/new_pic_8e97b704.jpg"
            alt="Sunset silhouette of a believer making dua beside a mosque"
            referrerPolicy="no-referrer"
            onError={() => setArchImageOk(false)}
            className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
          />
        )}
        {/* Balanced readable dusk scrim so both the praying figure & mosque remain vivid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#112438]/75 via-[#112438]/30 to-[#112438]/55"
        />

        <div className="relative z-10 w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-7 lg:gap-10">
          {/* Welcome & Date */}
          <div className="space-y-4 flex-1 max-w-2xl">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#F6E4B0] bg-[#112438]/65 backdrop-blur-xs border border-[#C9A44C]/65 px-3.5 py-1 rounded-full">
                <span>
                  {language === 'ur'
                    ? `${hijri.day} ${hijri.monthNameUrdu} ${hijri.year}ھ`
                    : `${hijri.day} ${hijri.monthNameEn} ${hijri.year} AH`}
                </span>
              </span>

              {/* One-tap Language Switcher Button */}
              <button
                onClick={() => setLanguage(language === 'ur' ? 'en' : 'ur')}
                className="px-3.5 py-1.5 rounded-full btn-text bg-white/95 text-[#26364A] shadow-sm flex items-center gap-1.5 cursor-pointer hover:bg-white transition-colors whitespace-nowrap shrink-0"
                title="Switch Language / زبان تبدیل کریں"
              >
                <Languages className="w-4 h-4 text-[#087F5B]" />
                <span>{language === 'ur' ? 'English زبان' : 'اردو زبان'}</span>
              </button>
            </div>

            <div className="space-y-2.5">
              <h2 className="tracking-tight leading-[1.45] !text-[#FFFFFF] !text-[clamp(1.5rem,3.4vw,2rem)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                {language === 'ur' ? 'اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ' : 'Assalamu Alaikum wa Rahmatullah'}
              </h2>
              <p
                className={`text-body font-medium text-[#FBF8F1] max-w-xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] ${language === 'ur' ? 'font-urdu text-[17px] leading-[2.3]' : 'leading-relaxed'}`}
                dir={language === 'ur' ? 'rtl' : 'ltr'}
              >
                {language === 'ur'
                  ? 'قرآن پاک مع مستند اردو ترجمہ، معروف قراء کی آوازیں، روزانہ کی مسنون دعائیں، بچوں کی اسلامی تعلیم اور رمضان سپیشل۔'
                  : 'Complete Islamic portal with Quran recitation & translation, daily duas, kids learning, Ramadan special, and prayer countdown.'}
              </p>
            </div>
          </div>

          {/* Crisp White Next Prayer Live Countdown Card */}
          <div
            className="w-full lg:w-auto bg-white/95 backdrop-blur-sm rounded-3xl p-5 sm:p-6 border shadow-[0_12px_34px_rgba(23,50,77,0.08)] flex flex-col sm:flex-row lg:flex-col items-center justify-between gap-4 text-center flex-shrink-0"
            style={{ borderColor: 'rgba(201, 164, 76, 0.5)' }}
          >
            <div>
              <span className="small-label font-bold text-[#7A5810] tracking-wide block">
                {language === 'ur' ? 'اگلی نماز کا کاؤنٹ ڈاؤن' : 'Next Prayer Countdown'}
              </span>
              <h3 className="mt-1 text-[#1D5945] tabular-nums">
                {language === 'ur' ? prayerData.nextPrayer.nameUrdu : prayerData.nextPrayer.name} ({prayerData.nextPrayer.time})
              </h3>
            </div>

            {/* Live Clock Ticker */}
            <div className="flex items-center gap-2 font-mono tabular-nums text-center">
              <div className="px-3 py-2 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1] text-[#26364A] font-black text-lg sm:text-xl min-w-[58px]">
                {String(hoursLeft).padStart(2, '0')}
                <span className="small-label block font-sans text-[#333333] font-bold">گھنٹے</span>
              </div>
              <span className="font-black text-[#C9A44C] text-xl">:</span>
              <div className="px-3 py-2 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1] text-[#26364A] font-black text-lg sm:text-xl min-w-[58px]">
                {String(minsLeft).padStart(2, '0')}
                <span className="small-label block font-sans text-[#333333] font-bold">منٹ</span>
              </div>
              <span className="font-black text-[#C9A44C] text-xl">:</span>
              <div
                className="px-3 py-2 rounded-2xl text-white font-black text-lg sm:text-xl min-w-[58px] shadow-sm ring-1 ring-[#C9A44C]/50"
                style={{ backgroundColor: currentTheme.primary }}
              >
                {String(secsLeft).padStart(2, '0')}
                <span className="small-label block font-sans text-[#EDF4F0] font-bold">سیکنڈ</span>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('namaz')}
              className="btn-text hover:underline flex items-center gap-1 cursor-pointer font-bold whitespace-nowrap"
              style={{ color: currentTheme.primary }}
            >
              <span>{language === 'ur' ? 'تمام اوقات و قبلہ دیکھیں' : 'View All Prayer Times'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. CRYSTAL-CLEAR 8-FEATURE DIRECT ACCESS GRID */}
      <div>
        <div className="flex items-center gap-3 mb-5">
          <h3 className="tracking-tight text-[#C49A45] bg-white/95 backdrop-blur-xs px-4 py-1.5 rounded-2xl border border-[#E6DFD1] shadow-xs">
            {language === 'ur' ? 'اہم اسلامی سیکشنز' : 'Main Islamic Sections'}
          </h3>
          <div className="flex-1 gold-divider-line" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Daily Duas */}
          <button
            onClick={() => setActiveTab('duas')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#FCF6E6] border border-[#C9A44C]/35 w-fit mb-3 text-xl">
              🤲
            </div>
            <div>
              <h4 className="text-[#1D5945] group-hover:text-[#174C3A] transition-colors">
                {language === 'ur' ? 'روزانہ کی مسنون دعائیں' : 'Daily Masnoon Duas'}
              </h4>
              <p className="text-body font-medium text-[#333333] mt-1">
                {language === 'ur' ? 'صبح شام، کھانا، سونا، سفر' : 'Morning, food, sleep, travel'}
              </p>
            </div>
          </button>

          {/* Quran & Translation */}
          <button
            onClick={() => setActiveTab('quran')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#EDF4F0] border border-[#087F5B]/20 w-fit mb-3 text-xl">
              📖
            </div>
            <div>
              <h4 className="text-[#1D5945] group-hover:text-[#174C3A] transition-colors">
                {language === 'ur' ? 'قرآن پاک و اردو ترجمہ' : 'Quran & Recitation'}
              </h4>
              <p className="text-body font-medium text-[#333333] mt-1">
                {language === 'ur' ? 'معروف قراء کی آوازیں' : 'Renowned Qari voices'}
              </p>
            </div>
          </button>

          {/* Kids Learning */}
          <button
            onClick={() => setActiveTab('kids')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#FCF6E6] border border-[#C9A44C]/35 w-fit mb-3 text-xl">
              🌟
            </div>
            <div>
              <h4 className="text-[#1D5945] group-hover:text-[#174C3A] transition-colors">
                {language === 'ur' ? 'بچوں کی اسلامی تعلیم' : 'Kids Islamic Learning'}
              </h4>
              <p className="text-body font-medium text-[#333333] mt-1">
                {language === 'ur' ? 'چھ کلمے، ارکان، وضو' : '6 Kalimas, Pillars, Wudu'}
              </p>
            </div>
          </button>

          {/* Ramadan Special */}
          <button
            onClick={() => setActiveTab('ramadan')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#EDF4F0] border border-[#087F5B]/20 w-fit mb-3 text-xl">
              🌙
            </div>
            <div>
              <h4 className="text-[#1D5945] group-hover:text-[#174C3A] transition-colors">
                {language === 'ur' ? 'رمضان المبارک سپیشل' : 'Ramadan Special'}
              </h4>
              <p className="text-body font-medium text-[#333333] mt-1">
                {language === 'ur' ? 'سحری، افطاری، تراویح' : 'Sehri, Iftar, Tarawih'}
              </p>
            </div>
          </button>

          {/* Prayer & Qibla */}
          <button
            onClick={() => setActiveTab('namaz')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#EDF4F0] border border-[#087F5B]/20 w-fit mb-3 text-xl">
              🧭
            </div>
            <div>
              <h4 className="text-[#1D5945] group-hover:text-[#174C3A] transition-colors">
                {language === 'ur' ? 'نماز کے اوقات و قبلہ' : 'Prayer Times & Qibla'}
              </h4>
              <p className="text-body font-medium text-[#333333] mt-1">
                {language === 'ur' ? 'GPS خودکار سمت' : 'Live Compass & Azan'}
              </p>
            </div>
          </button>

          {/* Hadith */}
          <button
            onClick={() => setActiveTab('hadith')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#FCF6E6] border border-[#C9A44C]/35 w-fit mb-3 text-xl">
              📜
            </div>
            <div>
              <h4 className="text-[#1D5945] group-hover:text-[#174C3A] transition-colors">
                {language === 'ur' ? 'صحیح احادیث مبارکہ' : 'Sahih Hadith'}
              </h4>
              <p className="text-body font-medium text-[#333333] mt-1">
                {language === 'ur' ? 'صحیح مسلم و بخاری' : 'Muslim & Bukhari'}
              </p>
            </div>
          </button>

          {/* Tasbeeh */}
          <button
            onClick={() => setActiveTab('tools')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#EDF4F0] border border-[#087F5B]/20 w-fit mb-3 text-xl">
              📿
            </div>
            <div>
              <h4 className="text-[#1D5945] group-hover:text-[#174C3A] transition-colors">
                {language === 'ur' ? 'ڈیجیٹل تسبیح کاؤنٹر' : 'Tasbeeh Counter'}
              </h4>
              <p className="text-body font-medium text-[#333333] mt-1">
                {language === 'ur' ? 'اذکار و صلوٰۃ' : 'Adhkar with vibration'}
              </p>
            </div>
          </button>

          {/* Zakat */}
          <button
            onClick={() => setActiveTab('tools')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#FCF6E6] border border-[#C9A44C]/35 w-fit mb-3 text-xl">
              💰
            </div>
            <div>
              <h4 className="text-[#1D5945] group-hover:text-[#174C3A] transition-colors">
                {language === 'ur' ? 'شرعی زکوٰۃ کیلکولیٹر' : 'Zakat Calculator'}
              </h4>
              <p className="text-body font-medium text-[#333333] mt-1">
                {language === 'ur' ? 'سونے چاندی کا نصاب' : 'Nisab & 2.5% rate'}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* 2B. SIX NEW ISLAMIC KNOWLEDGE & SPIRITUAL SECTIONS */}
      <div>
        <div className="flex items-center gap-3 mb-5">
          <h3 className="tracking-tight text-[#C49A45] bg-white/95 backdrop-blur-xs px-4 py-1.5 rounded-2xl border border-[#E6DFD1] shadow-xs">
            {language === 'ur' ? 'نئے اسلامی سیکشنز' : 'Islamic Knowledge & Study'}
          </h3>
          <div className="flex-1 gold-divider-line" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 99 Names of Allah */}
          <button
            onClick={() => setActiveTab('names99')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between items-start cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#FCF6E6] border border-[#C9A44C]/35 w-fit mb-3 text-xl">
              ✨
            </div>
            <div className="w-full">
              <h4 className="service-card-heading !text-[18px] !font-bold !text-[#174C3A] transition-colors">
                {language === 'ur' ? 'اسماء الحسنیٰ (99 نام)' : '99 Names of Allah'}
              </h4>
              <p className="service-card-desc text-[16px] leading-relaxed font-normal text-[#333333] mt-1">
                {language === 'ur' ? 'عربی، اردو معانی و تلاوت' : 'Arabic, Urdu & Audio'}
              </p>
            </div>
          </button>

          {/* Saved Digital Tasbeeh */}
          <button
            onClick={() => setActiveTab('tasbeeh')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between items-start cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#EDF4F0] border border-[#087F5B]/20 w-fit mb-3 text-xl">
              🔢
            </div>
            <div className="w-full">
              <h4 className="service-card-heading !text-[18px] !font-bold !text-[#174C3A] transition-colors">
                {language === 'ur' ? 'ڈیجیٹل تسبیح (محفوظ)' : 'Saved Tasbeeh'}
              </h4>
              <p className="service-card-desc text-[16px] leading-relaxed font-normal text-[#333333] mt-1">
                {language === 'ur' ? 'خودکار محفوظ ریکارڈ' : 'Auto-saved progress'}
              </p>
            </div>
          </button>

          {/* Hijri Calendar */}
          <button
            onClick={() => setActiveTab('calendar')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between items-start cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#FCF6E6] border border-[#C9A44C]/35 w-fit mb-3 text-xl">
              📅
            </div>
            <div className="w-full">
              <h4 className="service-card-heading !text-[18px] !font-bold !text-[#174C3A] transition-colors">
                {language === 'ur' ? 'اسلامی ہجری کیلنڈر' : 'Hijri Calendar'}
              </h4>
              <p className="service-card-desc text-[16px] leading-relaxed font-normal text-[#333333] mt-1">
                {language === 'ur' ? 'اہم اسلامی تاریخیں' : 'Sacred dates & converter'}
              </p>
            </div>
          </button>

          {/* Islamic Quiz */}
          <button
            onClick={() => setActiveTab('quiz')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between items-start cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#EDF4F0] border border-[#087F5B]/20 w-fit mb-3 text-xl">
              🏆
            </div>
            <div className="w-full">
              <h4 className="service-card-heading !text-[18px] !font-bold !text-[#174C3A] transition-colors">
                {language === 'ur' ? 'اسلامی معلومات کوئز' : 'Islamic Quiz'}
              </h4>
              <p className="service-card-desc text-[16px] leading-relaxed font-normal text-[#333333] mt-1">
                {language === 'ur' ? 'سوالات، جوابات و اسکور' : 'Questions & high scores'}
              </p>
            </div>
          </button>

          {/* Islamic Books */}
          <button
            onClick={() => setActiveTab('books')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between items-start cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#FCF6E6] border border-[#C9A44C]/35 w-fit mb-3 text-xl">
              📚
            </div>
            <div className="w-full">
              <h4 className="service-card-heading !text-[18px] !font-bold !text-[#174C3A] transition-colors">
                {language === 'ur' ? 'اسلامی کتب خانہ' : 'Islamic Books'}
              </h4>
              <p className="service-card-desc text-[16px] leading-relaxed font-normal text-[#333333] mt-1">
                {language === 'ur' ? 'تفسیر، حدیث و سیرت' : 'Tafsir, Hadith & Seerah'}
              </p>
            </div>
          </button>

          {/* Islamic Videos */}
          <button
            onClick={() => setActiveTab('videos')}
            className="p-5 noor-card noor-card-interactive text-left flex flex-col justify-between items-start cursor-pointer group"
          >
            <div className="p-2.5 rounded-2xl bg-[#EDF4F0] border border-[#087F5B]/20 w-fit mb-3 text-xl">
              🎥
            </div>
            <div className="w-full">
              <h4 className="service-card-heading !text-[18px] !font-bold !text-[#174C3A] transition-colors">
                {language === 'ur' ? 'اسلامی ویڈیوز و بیانات' : 'Islamic Videos'}
              </h4>
              <p className="service-card-desc text-[16px] leading-relaxed font-normal text-[#333333] mt-1">
                {language === 'ur' ? 'سیرت، دروس و لیکچرز' : 'Lectures & Seerah'}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* 3. FEATURED QURANIC AYAT MANUSCRIPT CARD */}
      <div className="manuscript-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: currentTheme.borderColor }}>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-xs ring-1 ring-[#C9A44C]/45 flex-shrink-0"
              style={{ backgroundColor: currentTheme.primary }}
            >
              <BookOpen className="w-5 h-5 text-[#F6E4B0]" />
            </div>
            <div>
              <h3 className="text-[#1D5945]">
                {language === 'ur' ? 'آیت الکرسی مع سلیس اردو ترجمہ' : 'Ayat-ul-Kursi with Urdu Translation'}
              </h3>
              <p className="small-label text-[#333333] flex items-center gap-2">
                <span>سورۃ البقرہ</span>
                <span aria-hidden="true" className="text-[#C9A44C]">·</span>
                <span className="tabular-nums">{language === 'ur' ? 'آیت 255' : 'Ayah 255'}</span>
              </p>
            </div>
          </div>
          <span className="font-amiri text-[19px] text-[#D6B56D] font-bold">
            القرآن الکریم
          </span>
        </div>

        {/* Arabic Quran Manuscript Sanctuary */}
        <div className="arabic-manuscript-box p-6 sm:p-8 text-right">
          <p
            className="arabic-quran text-[#26364A]"
            style={{ fontSize: `${1.85 * fontSizeScale}rem` }}
            dir="rtl"
          >
            {featuredAyat.arabicText}
          </p>
        </div>

        {/* Ornamental Geometric Hairline Divider */}
        <div className="ornament-divider" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#C9A44C] flex-shrink-0">
            <path d="M8 0.5 L10.2 5.8 L15.5 8 L10.2 10.2 L8 15.5 L5.8 10.2 L0.5 8 L5.8 5.8 Z" stroke="currentColor" strokeWidth="1.1" fill="#FCF6E8" />
          </svg>
        </div>

        {/* Clear Urdu Translation Reading Box */}
        <div className="urdu-reading-box p-5 sm:p-6 space-y-1.5">
          <span className="small-label font-bold block text-[#153D43]">
            {language === 'ur' ? 'اردو ترجمہ' : 'Urdu Translation'}
          </span>
          <p className="urdu-translation text-[#333333]" dir="rtl">
            {featuredAyat.urduTranslation}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t" style={{ borderColor: currentTheme.borderColor }}>
          <button
            onClick={() => {
              if (currentPlayingAyat?.id === featuredAyat.id) {
                togglePlayPause();
              } else {
                playAyat(featuredAyat);
              }
            }}
            className="px-5 py-2.5 rounded-xl btn-text btn-primary-noor flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            {currentPlayingAyat?.id === featuredAyat.id && isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-white" />
                <span>{language === 'ur' ? 'توقف' : 'Pause'}</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white ml-0.5" />
                <span>
                  {language === 'ur'
                    ? `تلاوت سنیں (${selectedReciter.nameUrdu})`
                    : `Listen (${selectedReciter.name})`}
                </span>
              </>
            )}
          </button>

          <button
            onClick={() =>
              openSaveModal({
                type: 'ayat',
                title: `${featuredAyat.surahNameUrdu} (${featuredAyat.ayatNumber})`,
                arabicText: featuredAyat.arabicText,
                translation: featuredAyat.urduTranslation,
                source: `سورة ${featuredAyat.surahNameUrdu}: ${featuredAyat.ayatNumber}`
              })
            }
            className="px-4 py-2.5 rounded-xl btn-secondary-noor btn-text flex items-center gap-1.5 cursor-pointer"
          >
            <FolderPlus className="w-4 h-4" style={{ color: currentTheme.primary }} />
            <span>{language === 'ur' ? 'فولڈر میں محفوظ کریں' : 'Save to Folder'}</span>
          </button>
        </div>
      </div>

      {/* 4. ACTIVE RECITER SELECTION PILL (ISLAMIC EMBLEM) */}
      <div className="noor-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <IslamicReciterAvatar
            reciter={selectedReciter}
            size="md"
            borderColor={currentTheme.accent}
          />
          <div>
            <span className="small-label text-[#826012] font-bold uppercase tracking-wider block">
              {language === 'ur' ? 'منتخب قاری صاحب:' : 'Active Reciter Voice:'}
            </span>
            <h4 className="text-[#1D5945]">
              {language === 'ur' ? selectedReciter.nameUrdu : selectedReciter.name}
            </h4>
            <span className="small-label text-[#333333]">
              {selectedReciter.country} • {selectedReciter.style.split('-')[0]}
            </span>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('quran')}
          className="px-4 py-2.5 rounded-xl border btn-text btn-secondary-noor cursor-pointer"
          style={{ color: currentTheme.primary, borderColor: currentTheme.primary }}
        >
          {language === 'ur' ? 'قاری صاحب تبدیل کریں' : 'Change Reciter Voice'}
        </button>
      </div>
    </div>
  );
};
