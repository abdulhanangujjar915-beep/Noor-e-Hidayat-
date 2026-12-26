import React, { useState } from 'react';
import {
  Moon,
  Sun,
  Palette,
  Type,
  Languages,
  Wifi,
  WifiOff,
  Compass,
  Clock,
  Sparkles
} from 'lucide-react';
import { useTheme, THEMES } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import { getHijriDate, calculatePrayerTimes } from '../utils/prayerTimes';
import { ThemeId } from '../types';

export const Header: React.FC = () => {
  const { currentTheme, themeId, setThemeId, fontSizeScale, setFontSizeScale } = useTheme();
  const { language, setLanguage, selectedCity, userCoords, useGpsLocation, asrMethod } = useApp();
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const hijri = getHijriDate();
  const today = new Date();
  const lat = useGpsLocation && userCoords ? userCoords.lat : selectedCity.lat;
  const lng = useGpsLocation && userCoords ? userCoords.lng : selectedCity.lng;
  const prayerData = calculatePrayerTimes(lat, lng, today, asrMethod);

  const toggleLanguage = () => {
    setLanguage(language === 'ur' ? 'en' : 'ur');
  };

  const increaseFontSize = () => {
    if (fontSizeScale < 1.3) setFontSizeScale(Math.round((fontSizeScale + 0.1) * 10) / 10);
  };

  const decreaseFontSize = () => {
    if (fontSizeScale > 0.9) setFontSizeScale(Math.round((fontSizeScale - 0.1) * 10) / 10);
  };

  return (
    <header
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b transition-colors duration-200 shadow-[0_1px_8px_rgba(23,50,77,0.04)]"
      style={{ borderColor: currentTheme.borderColor }}
    >
      {/* Top Banner Bar */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/assets/aistudio/Noor-e-Hidayat_Islamic_Emblem_5f50cfd3.png"
            alt={language === 'ur' ? 'نورِ ہدایت لوگو' : 'Noor-e-Hidayat Emblem Logo'}
            referrerPolicy="no-referrer"
            className="h-12 sm:h-14 w-auto object-contain flex-shrink-0 select-none drop-shadow-[0_1px_2px_rgba(23,76,58,0.12)]"
          />
          <div className="min-w-0">
            <h1 className="sr-only">
              {language === 'ur' ? 'نورِ ہدایت - جامع اسلامی پورٹل' : 'Noor-e-Hidayat - Complete Islamic Portal'}
            </h1>
            <p className="small-label font-semibold text-[#174C3A] hidden sm:block truncate">
              {language === 'ur'
                ? `${hijri.day} ${hijri.monthNameUrdu} ${hijri.year}ھ • ${selectedCity.nameUrdu}`
                : `${hijri.day} ${hijri.monthNameEn} ${hijri.year} AH • ${selectedCity.name}`}
            </p>
          </div>
        </div>

        {/* Center: Next Prayer Pill (Desktop/Tablet) */}
        <div
          className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full border bg-[#FBF8F1] small-label text-[#26364A] flex-shrink-0"
          style={{ borderColor: currentTheme.borderColor }}
        >
          <Clock className="w-4 h-4 flex-shrink-0" style={{ color: currentTheme.primary }} />
          <span>
            {language === 'ur' ? 'اگلی نماز:' : 'Next Prayer:'}{' '}
            <strong className="font-bold text-[#26364A]">
              {language === 'ur' ? prayerData.nextPrayer.nameUrdu : prayerData.nextPrayer.name} ({prayerData.nextPrayer.time})
            </strong>
          </span>
          <span
            className="px-2.5 py-0.5 rounded-full font-bold small-label"
            style={{ backgroundColor: currentTheme.primaryLight, color: currentTheme.primary }}
          >
            {prayerData.nextPrayer.timeRemainingFormatted}
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          {/* Offline Status Badge */}
          <div
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl small-label font-semibold border"
            style={{
              backgroundColor: isOnline ? '#EDF4F0' : '#FCF6E6',
              borderColor: isOnline ? 'rgba(8, 127, 91, 0.25)' : 'rgba(201, 164, 76, 0.45)',
              color: isOnline ? '#087F5B' : '#7A5810'
            }}
            title={isOnline ? 'Online (Audio & Text ready)' : 'Offline mode active'}
          >
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span>{isOnline ? (language === 'ur' ? 'آن لائن' : 'Online') : (language === 'ur' ? 'آف لائن فعال' : 'Offline')}</span>
          </div>

          {/* Font Scale Button */}
          <div
            className="flex items-center border rounded-xl overflow-hidden bg-[#FBF8F1] text-[#26364A]"
            style={{ borderColor: currentTheme.borderColor }}
          >
            <button
              onClick={decreaseFontSize}
              className="px-2.5 py-1.5 small-label hover:bg-[#EDF4F0] transition-colors font-semibold cursor-pointer"
              title="Decrease text size"
            >
              A-
            </button>
            <span className="text-[11px] px-0.5 text-[#94A8B8] select-none">|</span>
            <button
              onClick={increaseFontSize}
              className="px-2.5 py-1.5 small-label hover:bg-[#EDF4F0] transition-colors font-bold cursor-pointer"
              title="Increase text size"
            >
              A+
            </button>
          </div>

          {/* Theme Palette Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsThemeOpen(!isThemeOpen)}
              className="p-2 sm:px-3 sm:py-1.5 rounded-xl border flex items-center gap-1.5 small-label font-semibold btn-secondary-noor cursor-pointer"
              style={{ borderColor: currentTheme.borderColor }}
              title="Choose theme"
            >
              <Palette className="w-4 h-4" style={{ color: currentTheme.primary }} />
              <span className="hidden sm:inline">{language === 'ur' ? currentTheme.nameUrdu : currentTheme.name}</span>
            </button>

            {isThemeOpen && (
              <div
                className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                style={{ borderColor: currentTheme.borderColor }}
              >
                <div className="small-label font-bold text-[#333333] px-2.5 py-1.5 uppercase tracking-wider">
                  {language === 'ur' ? 'پرسکون رنگ و تھیمز' : 'Light Themes'}
                </div>
                {Object.values(THEMES).map((th) => (
                  <button
                    key={th.id}
                    onClick={() => {
                      setThemeId(th.id);
                      setIsThemeOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-[14px] transition-colors text-left cursor-pointer ${
                      themeId === th.id ? 'bg-[#EDF4F0] font-bold text-[#26364A]' : 'hover:bg-[#FBF8F1] text-[#26364A]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full border border-[#C9A44C]/50 shadow-xs" style={{ backgroundColor: th.primary }} />
                      <span>{language === 'ur' ? th.nameUrdu : th.name}</span>
                    </div>
                    {themeId === th.id && <span className="small-label font-bold" style={{ color: currentTheme.primary }}>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="px-3 py-1.5 rounded-xl border flex items-center gap-1.5 btn-text btn-secondary-noor cursor-pointer"
            style={{ borderColor: currentTheme.borderColor }}
            title="Switch Language"
          >
            <Languages className="w-4 h-4" style={{ color: currentTheme.primary }} />
            <span>{language === 'ur' ? 'EN' : 'اردو'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Sub-Header: Hijri Date & Prayer Countdown */}
      <div
        className="md:hidden px-3 py-1.5 bg-[#FBF8F1] border-t flex items-center justify-between gap-2 small-label text-[#333333]"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <div className="flex items-center gap-1 truncate">
          <span className="font-semibold text-[#26364A]">
            {hijri.day} {hijri.monthNameUrdu} {hijri.year}ھ
          </span>
          <span className="text-[#C9A44C]">•</span>
          <span>{selectedCity.nameUrdu}</span>
        </div>
        <div className="flex items-center gap-1 font-bold flex-shrink-0" style={{ color: currentTheme.primary }}>
          <Clock className="w-3.5 h-3.5" />
          <span>
            {prayerData.nextPrayer.nameUrdu}: {prayerData.nextPrayer.time}
          </span>
          <span className="text-[#333333] font-normal hidden xs:inline">({prayerData.nextPrayer.timeRemainingFormatted})</span>
        </div>
      </div>
    </header>
  );
};
