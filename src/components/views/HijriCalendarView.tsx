import React, { useState, useMemo } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Star,
  Moon,
  Sparkles,
  ArrowLeftRight,
  FolderPlus,
  MapPin
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import {
  HIJRI_MONTHS,
  IMPORTANT_ISLAMIC_DATES,
  ImportantIslamicDate,
  buildHijriMonthGrid,
  getHijriComponents,
  hijriToGregorianDate
} from '../../data/islamicCalendarData';

const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS_UR = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
const GREG_MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const HijriCalendarView: React.FC = () => {
  const { language, openSaveModal } = useApp();
  const { currentTheme } = useTheme();

  const todayHijri = useMemo(() => getHijriComponents(new Date()), []);
  const [viewYear, setViewYear] = useState<number>(todayHijri.year);
  const [viewMonth, setViewMonth] = useState<number>(todayHijri.month);
  const [selectedDay, setSelectedDay] = useState<number>(todayHijri.day);
  const [eventFilter, setEventFilter] = useState<'all' | 'eid' | 'fasting' | 'history' | 'sacred'>('all');

  // Gregorian -> Hijri Converter State
  const [converterDateStr, setConverterDateStr] = useState<string>(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  });

  const convertedHijri = useMemo(() => {
    if (!converterDateStr) return todayHijri;
    const [y, m, d] = converterDateStr.split('-').map(Number);
    if (!y || !m || !d) return todayHijri;
    return getHijriComponents(new Date(y, m - 1, d, 12, 0, 0));
  }, [converterDateStr, todayHijri]);

  const currentMonthInfo = HIJRI_MONTHS[viewMonth - 1] || HIJRI_MONTHS[0];
  const monthCells = useMemo(() => buildHijriMonthGrid(viewYear, viewMonth), [viewYear, viewMonth]);
  const leadingEmptyCount = monthCells.length > 0 ? monthCells[0].weekday : 0;

  const selectedCell = useMemo(
    () => monthCells.find((c) => c.hijriDay === selectedDay) || monthCells[0],
    [monthCells, selectedDay]
  );

  const handlePrevMonth = () => {
    if (viewMonth === 1) {
      setViewYear((y) => y - 1);
      setViewMonth(12);
    } else {
      setViewMonth((m) => m - 1);
    }
    setSelectedDay(1);
  };

  const handleNextMonth = () => {
    if (viewMonth === 12) {
      setViewYear((y) => y + 1);
      setViewMonth(1);
    } else {
      setViewMonth((m) => m + 1);
    }
    setSelectedDay(1);
  };

  const handleGoToToday = () => {
    setViewYear(todayHijri.year);
    setViewMonth(todayHijri.month);
    setSelectedDay(todayHijri.day);
  };

  const handleJumpToEvent = (ev: ImportantIslamicDate) => {
    setViewMonth(ev.month);
    setSelectedDay(ev.day);
  };

  const filteredImportantDates = useMemo(() => {
    if (eventFilter === 'all') return IMPORTANT_ISLAMIC_DATES;
    return IMPORTANT_ISLAMIC_DATES.filter((e) => e.category === eventFilter);
  }, [eventFilter]);

  const getCategoryBadgeStyle = (category: ImportantIslamicDate['category']) => {
    switch (category) {
      case 'eid':
        return 'bg-[#EDF4F0] text-[#087F5B] border-[#087F5B]/30';
      case 'fasting':
        return 'bg-[#EEF4FA] text-[#26364A] border-[#17324D]/25';
      case 'sacred':
        return 'gold-pill';
      case 'history':
        return 'bg-[#FBF8F1] text-[#26364A] border-[#E6DFD1]';
    }
  };

  const getCategoryLabel = (category: ImportantIslamicDate['category']) => {
    if (language === 'ur') {
      switch (category) {
        case 'eid':
          return 'عید';
        case 'fasting':
          return 'روزہ';
        case 'sacred':
          return 'بابرکت';
        case 'history':
          return 'تاریخی';
      }
    }
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  return (
    <div className="space-y-7 pb-20">
      {/* Header Banner */}
      <div
        className="islamic-pattern-hero rounded-3xl p-5 sm:p-6 border shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-2xl text-white shadow-sm flex-shrink-0" style={{ backgroundColor: currentTheme.primary, boxShadow: '0 0 0 2px rgba(201, 164, 76, 0.4)' }}>
            <CalendarIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className={`font-black text-[#174C3A] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur' ? 'اسلامی ہجری کیلنڈر اور اہم ایام' : 'Islamic Hijri Calendar & Sacred Dates'}
            </h2>
            <p className={`text-body text-[#333333] mt-1 ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur'
                ? 'مکمل 12 ہجری مہینے، عیسوی تاریخوں سے مطابقت، جمعہ، ایامِ بیض اور سال کے تمام اہم اسلامی ایام۔'
                : 'Complete 12-month Hijri calendar synced with Gregorian dates, Fridays, Ayyam-ul-Beed, and major Islamic dates.'}
            </p>
          </div>
        </div>

        {/* Today Hijri Chip */}
        <div className="noor-card px-4 py-2.5 flex items-center justify-between md:justify-end gap-3" style={{ borderColor: 'rgba(201, 164, 76, 0.5)' }}>
          <div>
            <span className="small-label font-bold text-[#7A5810] uppercase block">
              {language === 'ur' ? 'آج کی ہجری تاریخ' : 'Today Hijri Date'}
            </span>
            <span className={`text-body font-black text-[#26364A] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur'
                ? `${todayHijri.day} ${todayHijri.monthNameUrdu} ${todayHijri.year}ھ`
                : `${todayHijri.day} ${todayHijri.monthNameEn} ${todayHijri.year} AH`}
            </span>
          </div>
          <button
            onClick={handleGoToToday}
            className="px-3.5 py-2 rounded-xl btn-text btn-primary-noor cursor-pointer flex-shrink-0"
            style={{ backgroundColor: currentTheme.primary }}
          >
            {language === 'ur' ? 'آج' : 'Today'}
          </button>
        </div>
      </div>

      {/* Calendar Grid + Selected Date Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Interactive Calendar Grid (8 cols) */}
        <div className="lg:col-span-8 noor-card p-4 sm:p-6 space-y-4">
          {/* Month & Year Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b" style={{ borderColor: currentTheme.borderColor }}>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevMonth}
                className="p-2 rounded-xl btn-secondary-noor text-[#26364A] cursor-pointer"
                aria-label="Previous Hijri Month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="text-center sm:text-left min-w-[165px]">
                <h3 className={`font-black text-[#C49A45] ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {language === 'ur'
                    ? `${currentMonthInfo.nameUrdu} ${viewYear}ھ`
                    : `${currentMonthInfo.nameEn} ${viewYear} AH`}
                </h3>
                <p className="small-label font-medium text-[#333333]">
                  {currentMonthInfo.nameArabic} • {language === 'ur' ? currentMonthInfo.nameEn : currentMonthInfo.nameUrdu}
                </p>
              </div>
              <button
                onClick={handleNextMonth}
                className="p-2 rounded-xl btn-secondary-noor text-[#26364A] cursor-pointer"
                aria-label="Next Hijri Month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={viewMonth}
                onChange={(e) => {
                  setViewMonth(Number(e.target.value));
                  setSelectedDay(1);
                }}
                className="px-2.5 py-2 rounded-xl bg-[#FBF8F1] border border-[#E6DFD1] btn-text text-[#26364A] cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
              >
                {HIJRI_MONTHS.map((m) => (
                  <option key={m.month} value={m.month}>
                    {m.month}. {language === 'ur' ? m.nameUrdu : m.nameEn}
                  </option>
                ))}
              </select>

              <select
                value={viewYear}
                onChange={(e) => {
                  setViewYear(Number(e.target.value));
                  setSelectedDay(1);
                }}
                className="px-2.5 py-2 rounded-xl bg-[#FBF8F1] border border-[#E6DFD1] btn-text text-[#26364A] cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
              >
                {[todayHijri.year - 2, todayHijri.year - 1, todayHijri.year, todayHijri.year + 1, todayHijri.year + 2].map((yr) => (
                  <option key={yr} value={yr}>
                    {yr} {language === 'ur' ? 'ھ' : 'AH'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Month Significance Bar */}
          <div className={`p-3.5 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1] text-body text-[#26364A] flex items-start gap-2.5 ${language === 'ur' ? 'font-urdu' : ''}`}>
            <Moon className="w-4 h-4 mt-1 flex-shrink-0 text-[#C9A44C]" />
            <span>{language === 'ur' ? currentMonthInfo.significanceUrdu : currentMonthInfo.significanceEn}</span>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center">
            {WEEKDAYS_EN.map((dayEn, idx) => (
              <div
                key={dayEn}
                className={`py-1.5 rounded-xl small-label font-black truncate ${
                  idx === 5 ? 'bg-[#EDF4F0] text-[#087F5B]' : 'text-[#333333]'
                }`}
              >
                {language === 'ur' ? WEEKDAYS_UR[idx] : dayEn}
              </div>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {Array.from({ length: leadingEmptyCount }).map((_, idx) => (
              <div key={`empty-${idx}`} className="h-14 sm:h-16 rounded-2xl bg-[#FBF8F1]/70" />
            ))}

            {monthCells.map((cell) => {
              const isSelected = selectedCell?.hijriDay === cell.hijriDay;
              const isFriday = cell.weekday === 5;
              const hasEvents = cell.events.length > 0;
              const gDay = cell.gregorianDate.getDate();
              const gMon = GREG_MONTHS_SHORT[cell.gregorianDate.getMonth()];

              return (
                <button
                  key={cell.hijriDay}
                  onClick={() => setSelectedDay(cell.hijriDay)}
                  className={`h-14 sm:h-16 rounded-2xl border p-1.5 flex flex-col items-center justify-between transition-all cursor-pointer relative ${
                    isSelected
                      ? 'text-white shadow-md scale-[1.02]'
                      : cell.isToday
                      ? 'bg-[#EDF4F0] text-[#26364A] font-bold'
                      : hasEvents
                      ? 'bg-[#FCF6E6] hover:bg-[#FCF6E6]/90 text-[#26364A]'
                      : isFriday
                      ? 'bg-[#EDF4F0]/45 hover:bg-[#EDF4F0]/80 text-[#26364A]'
                      : 'bg-white hover:bg-[#FBF8F1] text-[#26364A]'
                  }`}
                  style={{
                    backgroundColor: isSelected ? currentTheme.primary : undefined,
                    borderColor: isSelected
                      ? currentTheme.primary
                      : cell.isToday
                      ? currentTheme.primary
                      : hasEvents
                      ? '#C9A44C'
                      : currentTheme.borderColor,
                    boxShadow: isSelected ? '0 0 0 2px rgba(201, 164, 76, 0.45)' : undefined
                  }}
                >
                  <div className="w-full flex items-center justify-between px-0.5">
                    {cell.isAyyamulBeed ? (
                      <span
                        className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-[#087F5B]'}`}
                        title={language === 'ur' ? 'ایامِ بیض (مسنون روزہ)' : 'Ayyam-ul-Beed (White Days Fasting)'}
                      />
                    ) : (
                      <span />
                    )}
                    {hasEvents && (
                      <Star className={`w-2.5 h-2.5 ${isSelected ? 'text-[#FCF6E6] fill-[#FCF6E6]' : 'text-[#C9A44C] fill-[#C9A44C]'}`} />
                    )}
                  </div>

                  <span className="text-sm sm:text-base font-black leading-none tabular-nums">{cell.hijriDay}</span>

                  <span className={`text-[9px] sm:text-[10px] font-medium leading-none tabular-nums ${isSelected ? 'text-white/85' : 'text-[#333333]'}`}>
                    {gDay} {gMon}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 pt-2 border-t small-label text-[#333333]" style={{ borderColor: currentTheme.borderColor }}>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: currentTheme.primary }} />
              {language === 'ur' ? 'آج / منتخب دن' : 'Today / Selected'}
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="w-3 h-3 text-[#C9A44C] fill-[#C9A44C]" />
              {language === 'ur' ? 'اہم اسلامی تاریخ' : 'Important Islamic Date'}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#087F5B]" />
              {language === 'ur' ? 'ایامِ بیض (13، 14، 15 مسنون روزے)' : 'Ayyam-ul-Beed (13-15th Sunnah Fast)'}
            </span>
          </div>
        </div>

        {/* Right Side: Selected Day Details + Date Converter (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Selected Day Detail Card */}
          {selectedCell && (
            <div className="noor-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: currentTheme.borderColor }}>
                <div>
                  <span className="small-label font-bold uppercase tracking-wider text-[#333333] block">
                    {language === 'ur' ? 'منتخب تاریخ کی تفصیل' : 'Selected Date Details'}
                  </span>
                  <h4 className={`font-black text-[#1D5945] mt-0.5 ${language === 'ur' ? 'font-urdu' : ''}`}>
                    {language === 'ur'
                      ? `${selectedCell.hijriDay} ${currentMonthInfo.nameUrdu} ${selectedCell.hijriYear}ھ`
                      : `${selectedCell.hijriDay} ${currentMonthInfo.nameEn} ${selectedCell.hijriYear} AH`}
                  </h4>
                  <p className="small-label font-medium text-[#333333]">
                    {language === 'ur' ? WEEKDAYS_UR[selectedCell.weekday] : WEEKDAYS_EN[selectedCell.weekday]} •{' '}
                    {selectedCell.gregorianDate.toLocaleDateString('en-US', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </p>
                </div>

                {selectedCell.isToday && (
                  <span className="px-2.5 py-1 rounded-full small-label font-bold bg-[#EDF4F0] text-[#087F5B] border border-[#087F5B]/30 flex-shrink-0">
                    {language === 'ur' ? 'آج' : 'Today'}
                  </span>
                )}
              </div>

              {selectedCell.weekday === 5 && (
                <div className="p-3.5 rounded-2xl bg-[#EDF4F0] border border-[#087F5B]/25 text-body text-[#26364A]">
                  <span className="font-black block text-[#087F5B]">
                    {language === 'ur' ? 'جمعۃ المبارک کی سنتیں:' : 'Blessed Day of Jumu\'ah:'}
                  </span>
                  <span className={language === 'ur' ? 'urdu-translation block' : 'text-body block'}>
                    {language === 'ur'
                      ? 'غسل، مسواک، عمدہ لباس، سورۃ الکہف کی تلاوت اور کثرتِ درود شریف۔'
                      : 'Recite Surah Al-Kahf, send abundant Salawat, and arrive early for Jumu\'ah prayer.'}
                  </span>
                </div>
              )}

              {selectedCell.isAyyamulBeed && (
                <div className="p-3.5 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1] text-body text-[#26364A]">
                  <span className="font-black block text-[#087F5B]">
                    {language === 'ur' ? 'ایامِ بیض کا مسنون روزہ:' : 'Ayyam-ul-Beed Sunnah Fast:'}
                  </span>
                  <span className={language === 'ur' ? 'urdu-translation block' : 'text-body block'}>
                    {language === 'ur'
                      ? 'ہر قمری مہینے کی 13، 14 اور 15 تاریخ کے روزے پورے مہینے کے روزوں کے برابر اجر رکھتے ہیں۔'
                      : 'Fasting the 13th, 14th, and 15th of every Hijri month carries the reward of fasting continuously.'}
                  </span>
                </div>
              )}

              {selectedCell.events.length > 0 ? (
                <div className="space-y-2.5">
                  {selectedCell.events.map((ev) => (
                    <div key={ev.id} className="p-3.5 rounded-2xl bg-[#FCF6E6] border border-[#C9A44C]/45 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-body font-black text-[#26364A] ${language === 'ur' ? 'font-urdu' : ''}`}>
                          {language === 'ur' ? ev.titleUrdu : ev.titleEn}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full small-label font-bold border flex-shrink-0 ${getCategoryBadgeStyle(ev.category)}`}>
                          {getCategoryLabel(ev.category)}
                        </span>
                      </div>
                      <p className={language === 'ur' ? 'urdu-translation text-[#26364A] text-right' : 'text-body text-[#333333]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                        {language === 'ur' ? ev.descriptionUrdu : ev.descriptionEn}
                      </p>
                      <p className="small-label font-bold text-[#7A5810] bg-white/90 p-2.5 rounded-xl border border-[#C9A44C]/35">
                        {language === 'ur' ? `مسنون عمل: ${ev.recommendedActsUrdu}` : `Recommended: ${ev.recommendedActsEn}`}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                !selectedCell.isAyyamulBeed &&
                selectedCell.weekday !== 5 && (
                  <p className={`text-body text-[#333333] py-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                    {language === 'ur'
                      ? 'اس تاریخ کو ذکرِ الٰہی، مسنون دعاؤں اور فرائض کی پابندی کا اہتمام فرمائیں۔'
                      : 'Observe daily prayers, Quran recitation, and Sunnah adhkar on this blessed day.'}
                  </p>
                )
              )}

              <button
                onClick={() =>
                  openSaveModal({
                    type: 'custom_note',
                    title: `${selectedCell.hijriDay} ${currentMonthInfo.nameUrdu} ${selectedCell.hijriYear}ھ`,
                    translation:
                      selectedCell.events[0]
                        ? `${selectedCell.events[0].titleUrdu}: ${selectedCell.events[0].descriptionUrdu}`
                        : `Gregorian: ${selectedCell.gregorianDate.toDateString()}`,
                    source: language === 'ur' ? 'اسلامی ہجری کیلنڈر' : 'Islamic Hijri Calendar'
                  })
                }
                className="w-full py-2.5 rounded-xl border btn-text flex items-center justify-center gap-1.5 hover:bg-[#EDF4F0] transition-colors cursor-pointer"
                style={{ borderColor: currentTheme.primary, color: currentTheme.primary }}
              >
                <FolderPlus className="w-4 h-4" />
                <span>{language === 'ur' ? 'فولڈر میں محفوظ کریں' : 'Save Date to Folder'}</span>
              </button>
            </div>
          )}

          {/* Gregorian -> Hijri Converter */}
          <div className="noor-card p-5 space-y-3">
            <h4 className={`font-black text-[#243447] flex items-center gap-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
              <ArrowLeftRight className="w-4 h-4 flex-shrink-0" style={{ color: currentTheme.primary }} />
              <span>{language === 'ur' ? 'عیسوی تا ہجری کنورٹر' : 'Gregorian to Hijri Converter'}</span>
            </h4>
            <input
              type="date"
              value={converterDateStr}
              onChange={(e) => setConverterDateStr(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#FBF8F1] border border-[#E6DFD1] text-body font-bold text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
            />
            <div className="p-3 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1] text-center">
              <span className="small-label font-bold text-[#333333] block">
                {language === 'ur' ? 'مطابق ہجری تاریخ' : 'Corresponding Hijri Date'}
              </span>
              <span className={`text-body font-black text-[#26364A] block mt-0.5 ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur'
                  ? `${convertedHijri.day} ${convertedHijri.monthNameUrdu} ${convertedHijri.year}ھ`
                  : `${convertedHijri.day} ${convertedHijri.monthNameEn} ${convertedHijri.year} AH`}
              </span>
              <button
                onClick={() => {
                  setViewYear(convertedHijri.year);
                  setViewMonth(convertedHijri.month);
                  setSelectedDay(convertedHijri.day);
                }}
                className="mt-2 btn-text hover:underline cursor-pointer"
                style={{ color: currentTheme.primary }}
              >
                {language === 'ur' ? 'کیلنڈر میں اس مہینے پر جائیں' : 'Jump to this month in calendar'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* All Important Islamic Dates Directory */}
      <div className="noor-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className={`font-black text-[#C49A45] flex items-center gap-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
              <Sparkles className="w-5 h-5 flex-shrink-0 text-[#C9A44C]" />
              <span>{language === 'ur' ? 'اہم اسلامی تاریخیں اور فضائل' : 'Important Islamic Dates & Occasions'}</span>
            </h3>
            <p className={`text-body text-[#333333] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur'
                ? 'کسی بھی تقریب پر کلک کر کے براہِ راست کیلنڈر میں تاریخ دیکھیں۔'
                : 'Tap any occasion to jump straight to that date in the calendar.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', ur: 'تمام', en: 'All' },
                { id: 'eid', ur: 'عیدین', en: 'Eids' },
                { id: 'fasting', ur: 'روزے', en: 'Fasting' },
                { id: 'sacred', ur: 'بابرکت ایام', en: 'Sacred' },
                { id: 'history', ur: 'تاریخی', en: 'History' }
              ] as const
            ).map((tab) => {
              const isActive = eventFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setEventFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl btn-text border transition-all cursor-pointer ${
                    isActive ? 'btn-primary-noor' : 'btn-secondary-noor'
                  }`}
                  style={{
                    backgroundColor: isActive ? currentTheme.primary : undefined,
                    borderColor: isActive ? currentTheme.primary : currentTheme.borderColor
                  }}
                >
                  {language === 'ur' ? tab.ur : tab.en}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredImportantDates.map((ev) => {
            const mInfo = HIJRI_MONTHS[ev.month - 1];
            const gDate = hijriToGregorianDate(viewYear, ev.month, ev.day);
            return (
              <button
                key={ev.id}
                onClick={() => handleJumpToEvent(ev)}
                className="noor-card noor-card-interactive p-4 bg-[#FBF8F1] hover:bg-white text-left flex flex-col justify-between gap-2 cursor-pointer"
              >
                <div className="w-full space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="small-label font-black" style={{ color: currentTheme.primary }}>
                      {ev.day} {language === 'ur' ? mInfo.nameUrdu : mInfo.nameEn}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full small-label font-bold border ${getCategoryBadgeStyle(ev.category)}`}>
                      {getCategoryLabel(ev.category)}
                    </span>
                  </div>
                  <h4 className={`font-black text-[#1D5945] ${language === 'ur' ? 'font-urdu' : ''}`}>
                    {language === 'ur' ? ev.titleUrdu : ev.titleEn}
                  </h4>
                  <p className={`line-clamp-2 ${language === 'ur' ? 'urdu-translation text-[#333333] text-right' : 'text-body text-[#333333]'}`} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                    {language === 'ur' ? ev.descriptionUrdu : ev.descriptionEn}
                  </p>
                </div>

                <div className="w-full pt-2 border-t flex items-center justify-between small-label text-[#333333]" style={{ borderColor: currentTheme.borderColor }}>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A44C]" />
                    {viewYear} {language === 'ur' ? 'ھ:' : 'AH:'}{' '}
                    {gDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span className="font-bold" style={{ color: currentTheme.primary }}>
                    {language === 'ur' ? 'کیلنڈر دیکھیں ←' : 'View →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
