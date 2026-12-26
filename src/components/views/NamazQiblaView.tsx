import React, { useState, useEffect, useRef } from 'react';
import {
  Clock,
  Compass,
  MapPin,
  Navigation,
  Volume2,
  VolumeX,
  Play,
  Square,
  Sparkles,
  CheckCircle2,
  Info,
  Sliders,
  RotateCw
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import {
  POPULAR_CITIES,
  calculatePrayerTimes,
  CityLocation,
  PrayerTimesResult
} from '../../utils/prayerTimes';
import { calculateQibla, KAABA_COORDINATES } from '../../utils/qibla';

export const NamazQiblaView: React.FC = () => {
  const {
    language,
    selectedCity,
    setSelectedCity,
    userCoords,
    useGpsLocation,
    setUseGpsLocation,
    requestGpsLocation,
    asrMethod,
    setAsrMethod,
    showToast
  } = useApp();
  const { currentTheme } = useTheme();

  // Azan audio preview
  const azanAudioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlayingAzan, setIsPlayingAzan] = useState(false);
  const [selectedAzanTrack, setSelectedAzanTrack] = useState<string>('makkah');

  // Device orientation (mobile compass)
  const [deviceHeading, setDeviceHeading] = useState<number>(0);
  const [hasCompassSensor, setHasCompassSensor] = useState<boolean>(false);
  const [manualHeading, setManualHeading] = useState<number>(0);

  const azanTracks = [
    { id: 'makkah', nameUrdu: 'اذانِ مکہ مکرمہ', nameEn: 'Makkah Al-Mukarramah Azan', url: 'https://cdn.aladhan.com/audio/adhans/1.mp3' },
    { id: 'madinah', nameUrdu: 'اذانِ مدینہ منورہ', nameEn: 'Madinah Al-Munawwarah Azan', url: 'https://cdn.aladhan.com/audio/adhans/2.mp3' },
    { id: 'alafasy', nameUrdu: 'اذانِ مشاری العفاسی', nameEn: 'Mishary Alafasy Azan', url: 'https://cdn.aladhan.com/audio/adhans/3.mp3' },
  ];

  const currentLat = useGpsLocation && userCoords ? userCoords.lat : selectedCity.lat;
  const currentLng = useGpsLocation && userCoords ? userCoords.lng : selectedCity.lng;

  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const prayerData: PrayerTimesResult = calculatePrayerTimes(
    currentLat,
    currentLng,
    currentTime,
    asrMethod
  );

  const qiblaData = calculateQibla(currentLat, currentLng);

  // Device Orientation Handler for Real Compass
  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      // iOS webkitCompassHeading or standard alpha
      let heading = (e as any).webkitCompassHeading;
      if (typeof heading === 'undefined' && e.alpha !== null) {
        heading = (360 - e.alpha) % 360;
      }
      if (typeof heading !== 'undefined') {
        setDeviceHeading(Math.round(heading));
        setHasCompassSensor(true);
      }
    };

    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation, true);
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  const toggleAzanPlayback = () => {
    if (isPlayingAzan) {
      if (azanAudioRef.current) {
        azanAudioRef.current.pause();
        azanAudioRef.current.currentTime = 0;
      }
      setIsPlayingAzan(false);
    } else {
      const track = azanTracks.find((t) => t.id === selectedAzanTrack) || azanTracks[0];
      const audio = new Audio(track.url);
      azanAudioRef.current = audio;
      audio.play()
        .then(() => setIsPlayingAzan(true))
        .catch(() => {
          showToast(language === 'ur' ? 'اذان کی آڈیو لوڈ نہ ہو سکی' : 'Azan audio failed to load');
          setIsPlayingAzan(false);
        });
      audio.onended = () => setIsPlayingAzan(false);
    }
  };

  useEffect(() => {
    return () => {
      if (azanAudioRef.current) {
        azanAudioRef.current.pause();
      }
    };
  }, []);

  // Effective Heading
  const effectiveHeading = hasCompassSensor ? deviceHeading : manualHeading;
  // Angle difference between heading and Qibla
  const relativeQiblaAngle = (qiblaData.qiblaBearing - effectiveHeading + 360) % 360;
  const isFacingQibla = Math.abs(relativeQiblaAngle) < 5 || Math.abs(relativeQiblaAngle - 360) < 5;

  const prayersList = [
    { id: 'fajr', name: 'Fajr', nameUrdu: 'فجر', time: prayerData.fajr, icon: '🌅' },
    { id: 'sunrise', name: 'Sunrise', nameUrdu: 'طلوعِ آفتاب', time: prayerData.sunrise, icon: '☀️' },
    { id: 'dhuhr', name: 'Dhuhr', nameUrdu: 'ظہر', time: prayerData.dhuhr, icon: '🌞' },
    { id: 'asr', name: 'Asr', nameUrdu: 'عصر', time: prayerData.asr, icon: '⛅' },
    { id: 'maghrib', name: 'Maghrib', nameUrdu: 'مغرب', time: prayerData.maghrib, icon: '🌇' },
    { id: 'isha', name: 'Isha', nameUrdu: 'عشاء', time: prayerData.isha, icon: '🌙' },
    { id: 'tahajjud', name: 'Tahajjud', nameUrdu: 'تہجد و سحری', time: prayerData.tahajjud, icon: '✨' },
  ];

  return (
    <div className="space-y-7 pb-20">
      {/* View Header & Location Controls */}
      <div className="noor-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 sm:p-5">
        <div>
          <h2 className={`font-bold text-[#174C3A] tracking-tight ${language === 'ur' ? 'font-urdu' : ''}`}>
            {language === 'ur' ? 'نماز کے اوقات اور قبلہ نما' : 'Prayer Times & Qibla Direction'}
          </h2>
          <p className={`text-body text-[#333333] ${language === 'ur' ? 'font-urdu' : ''}`}>
            {language === 'ur'
              ? `${selectedCity.nameUrdu} (${useGpsLocation ? 'جی پی ایس مقام' : 'منتخب شہر'}) • سورج کے مدار کے مطابق درست حساب`
              : `${selectedCity.name} (${useGpsLocation ? 'GPS location' : 'Selected City'}) • Calculated by solar coordinates`}
          </p>
        </div>

        {/* Location selector buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={useGpsLocation ? 'gps' : selectedCity.name}
            onChange={(e) => {
              const val = e.target.value;
              if (val === 'gps') {
                requestGpsLocation();
              } else {
                setUseGpsLocation(false);
                const found = POPULAR_CITIES.find((c) => c.name === val);
                if (found) setSelectedCity(found);
              }
            }}
            className="btn-text p-2 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B] flex-1 sm:flex-initial min-w-0"
          >
            {useGpsLocation && <option value="gps">📍 {language === 'ur' ? 'میرا موجودہ مقام (GPS)' : 'My Location (GPS)'}</option>}
            {POPULAR_CITIES.map((c) => (
              <option key={c.name} value={c.name}>
                {language === 'ur' ? `${c.nameUrdu} (${c.countryUrdu})` : `${c.name}, ${c.country}`}
              </option>
            ))}
          </select>

          <button
            onClick={requestGpsLocation}
            className="px-3 py-2 rounded-xl border btn-text flex items-center gap-1 transition-colors cursor-pointer flex-shrink-0"
            style={{
              backgroundColor: useGpsLocation ? currentTheme.primaryLight : '#FFFFFF',
              borderColor: useGpsLocation ? currentTheme.primary : currentTheme.borderColor,
              color: useGpsLocation ? currentTheme.primary : '#17324D'
            }}
            title="Auto-detect GPS location"
          >
            <Navigation className="w-4 h-4" />
            <span className="hidden sm:inline">{language === 'ur' ? 'GPS' : 'GPS'}</span>
          </button>
        </div>
      </div>

      {/* Next Prayer Countdown Spotlight Card */}
      <div
        className="islamic-pattern-hero rounded-3xl p-5 sm:p-7 border relative overflow-hidden shadow-xs"
        style={{ borderColor: 'rgba(201, 164, 76, 0.5)' }}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="small-label font-bold uppercase tracking-wider gold-pill px-3 py-0.5 rounded-full inline-block">
              {language === 'ur' ? 'اگلی نماز کا وقت' : 'Next Prayer'}
            </span>
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <h3 className={`font-extrabold text-[#1D5945] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur' ? prayerData.nextPrayer.nameUrdu : prayerData.nextPrayer.name}
              </h3>
              <span className="text-xl sm:text-2xl font-bold text-[#087F5B] tabular-nums">
                {prayerData.nextPrayer.time}
              </span>
            </div>
            <p className={`text-body text-[#333333] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur'
                ? `باقی وقت: ${prayerData.nextPrayer.timeRemainingFormatted}`
                : `Time remaining: ${prayerData.nextPrayer.timeRemainingFormatted}`}
            </p>
          </div>

          {/* Azan Preview Player Button */}
          <div className="noor-card p-3 flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <select
              value={selectedAzanTrack}
              onChange={(e) => setSelectedAzanTrack(e.target.value)}
              className="btn-text p-1.5 rounded-lg border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none flex-1 sm:flex-initial min-w-0"
            >
              {azanTracks.map((t) => (
                <option key={t.id} value={t.id}>
                  {language === 'ur' ? t.nameUrdu : t.nameEn}
                </option>
              ))}
            </select>

            <button
              onClick={toggleAzanPlayback}
              className="px-3.5 py-2 rounded-xl btn-primary-noor btn-text flex items-center gap-1.5 cursor-pointer flex-shrink-0"
              style={{ backgroundColor: currentTheme.primary }}
            >
              {isPlayingAzan ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-white" />
                  <span>{language === 'ur' ? 'روکیں' : 'Stop'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>{language === 'ur' ? 'اذان سنیں' : 'Play Azan'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Asr Calculation Method Switch */}
        <div className="mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-2 small-label text-[#333333]" style={{ borderColor: currentTheme.borderColor }}>
          <span>{language === 'ur' ? 'فقہی طریقہ (عصر):' : 'Asr Juristic Method:'}</span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setAsrMethod('hanafi')}
              className={`px-3 py-1.5 rounded-lg btn-text cursor-pointer transition-colors ${
                asrMethod === 'hanafi'
                  ? 'bg-[#17324D] text-white'
                  : 'btn-secondary-noor'
              }`}
            >
              {language === 'ur' ? 'حنفی (دو مثل)' : 'Hanafi (Shadow x2)'}
            </button>
            <button
              onClick={() => setAsrMethod('shafii')}
              className={`px-3 py-1.5 rounded-lg btn-text cursor-pointer transition-colors ${
                asrMethod === 'shafii'
                  ? 'bg-[#17324D] text-white'
                  : 'btn-secondary-noor'
              }`}
            >
              {language === 'ur' ? 'شافعی / معیاری' : 'Shafi\'i / Standard'}
            </button>
          </div>
        </div>
      </div>

      {/* Today's 7 Prayer Times Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {prayersList.map((p) => {
          const isNext = prayerData.nextPrayer.name === p.name;
          const isCurrent = prayerData.currentPrayer.name === p.name;

          return (
            <div
              key={p.id}
              className={`noor-card p-3.5 text-center transition-all ${
                isCurrent && !isNext ? 'bg-[#EDF4F0]/60' : ''
              }`}
              style={{
                borderColor: isNext ? currentTheme.primary : isCurrent ? 'rgba(8, 127, 91, 0.35)' : currentTheme.borderColor,
                boxShadow: isNext ? `0 0 0 2px rgba(201, 164, 76, 0.55), 0 8px 20px rgba(8, 127, 91, 0.1)` : undefined
              }}
            >
              <div className="text-2xl mb-1">{p.icon}</div>
              <p className={`text-[15px] font-extrabold text-[#26364A] ${language === 'ur' ? 'font-urdu leading-relaxed' : ''}`}>
                {language === 'ur' ? p.nameUrdu : p.name}
              </p>
              <p
                className="text-body font-extrabold mt-1 tabular-nums"
                style={{ color: isNext ? currentTheme.primary : '#17324D' }}
              >
                {p.time}
              </p>
              {isNext && (
                <span
                  className="small-label font-semibold text-white px-2.5 py-0.5 rounded-full mt-1.5 inline-block"
                  style={{ backgroundColor: currentTheme.primary }}
                >
                  {language === 'ur' ? 'اگلا وقت' : 'Next'}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Qibla Direction Compass Section */}
      <div className="noor-card p-5 sm:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b pb-4" style={{ borderColor: currentTheme.borderColor }}>
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl text-white" style={{ backgroundColor: currentTheme.primary, boxShadow: '0 0 0 2px rgba(201, 164, 76, 0.45)' }}>
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`font-bold text-[#1D5945] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur' ? 'قبلہ نما (کعبہ شریف کی سمت)' : 'Interactive Qibla Compass'}
              </h3>
              <p className={`text-body text-[#333333] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur'
                  ? 'آپ کے موجودہ مقام سے قبلہ کا درست زاویہ اور فاصلہ'
                  : 'Precise bearing and distance to the Holy Kaaba in Makkah'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="small-label font-bold gold-pill px-3 py-1 rounded-full">
              {qiblaData.qiblaBearing}° {language === 'ur' ? qiblaData.compassCardinalUrdu : qiblaData.compassCardinal}
            </span>
            <span className="small-label font-semibold text-[#26364A] bg-[#FBF8F1] border border-[#E6DFD1] px-3 py-1 rounded-full">
              {qiblaData.distanceKm.toLocaleString()} km {language === 'ur' ? 'فاصلہ' : 'away'}
            </span>
          </div>
        </div>

        {/* Compass Visualization */}
        <div className="flex flex-col items-center justify-center py-4 space-y-5">
          {/* Compass Dial Outer Ring */}
          <div
            className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border-4 bg-[#FBF8F1] shadow-inner flex items-center justify-center select-none overflow-hidden transition-colors"
            style={{
              borderColor: isFacingQibla ? '#C9A44C' : '#E6DFD1'
            }}
          >
            {/* Cardinal Markers */}
            <div className="absolute top-2 font-bold text-xs text-[#C9A44C]">N (0°)</div>
            <div className="absolute bottom-2 font-bold text-xs text-[#333333]">S (180°)</div>
            <div className="absolute right-2 font-bold text-xs text-[#333333]">E (90°)</div>
            <div className="absolute left-2 font-bold text-xs text-[#333333]">W (270°)</div>

            {/* Degree Ticks */}
            <div className="absolute inset-4 rounded-full border border-dashed border-[#E6DFD1] pointer-events-none" />

            {/* Rotating Needle Container */}
            <div
              className="absolute inset-0 flex items-center justify-center transition-transform duration-300 pointer-events-none"
              style={{
                transform: `rotate(${relativeQiblaAngle}deg)`
              }}
            >
              {/* Kaaba Direction Marker */}
              <div className="flex flex-col items-center justify-start h-full pt-4">
                <div
                  className={`px-2.5 py-1 rounded-xl text-white font-bold text-[11px] shadow-md flex items-center gap-1 transition-colors ${
                    isFacingQibla ? 'bg-[#087F5B] ring-2 ring-[#C9A44C]' : 'bg-[#17324D]'
                  }`}
                >
                  <span>🕋</span>
                  <span>{language === 'ur' ? 'قبلہ' : 'Qibla'}</span>
                </div>
                {/* Pointer line */}
                <div className="w-1 h-20 rounded-full shadow-sm mt-1" style={{ backgroundColor: isFacingQibla ? '#C9A44C' : currentTheme.primary }} />
              </div>
            </div>

            {/* Center Dial Hub */}
            <div className="w-12 h-12 rounded-full bg-white shadow-md border-2 border-[#E6DFD1] z-10 flex items-center justify-center">
              <div
                className="w-4 h-4 rounded-full transition-colors"
                style={{
                  backgroundColor: isFacingQibla ? '#087F5B' : '#49637A',
                  boxShadow: isFacingQibla ? '0 0 0 4px rgba(201, 164, 76, 0.45)' : undefined
                }}
              />
            </div>
          </div>

          {/* Alignment Status Banner */}
          <div
            className={`px-4 py-2.5 rounded-2xl border text-body font-semibold flex items-center gap-2 ${
              isFacingQibla
                ? 'bg-[#EDF4F0] text-[#26364A] border-[#C9A44C]'
                : 'bg-[#FBF8F1] text-[#26364A] border-[#E6DFD1]'
            }`}
          >
            {isFacingQibla ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#087F5B] flex-shrink-0" />
                <span className={language === 'ur' ? 'font-urdu' : ''}>
                  {language === 'ur'
                    ? 'ماشاء اللہ! آپ کا رخ عین کعبہ شریف کی سمت ہے۔'
                    : 'MashaAllah! You are facing the Holy Kaaba.'}
                </span>
              </>
            ) : (
              <>
                <Info className="w-4 h-4 text-[#333333] flex-shrink-0" />
                <span className={language === 'ur' ? 'font-urdu' : ''}>
                  {language === 'ur'
                    ? `اپنے فون کو گھمائیں جب تک سوئی کعبہ (${qiblaData.qiblaBearing}°) سے مل نہ جائے۔`
                    : `Turn your phone until the needle points directly to Kaaba (${qiblaData.qiblaBearing}°).`}
                </span>
              </>
            )}
          </div>

          {/* Compass Adjustment Slider (For laptops / desktops or manual simulation) */}
          <div className="w-full max-w-sm space-y-1.5 pt-2">
            <div className="flex items-center justify-between small-label text-[#333333]">
              <span className="flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5" />
                <span>{language === 'ur' ? 'دستی رخ ایڈجسٹمنٹ:' : 'Manual Heading (Desktop):'}</span>
              </span>
              <span className="font-semibold text-[#26364A] tabular-nums">{effectiveHeading}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="359"
              value={effectiveHeading}
              onChange={(e) => setManualHeading(parseInt(e.target.value))}
              className="w-full accent-[#087F5B]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
