import React from 'react';
import {
  Moon,
  Sparkles,
  Clock,
  Heart,
  FolderPlus,
  Copy,
  Check,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { RAMADAN_DUAS, RAMADAN_FAZAIL } from '../../data/ramadanData';
import { calculatePrayerTimes, getHijriDate } from '../../utils/prayerTimes';

export const RamadanView: React.FC = () => {
  const { language, openSaveModal, showToast, selectedCity, userCoords, useGpsLocation, asrMethod } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const today = new Date();
  const lat = useGpsLocation && userCoords ? userCoords.lat : selectedCity.lat;
  const lng = useGpsLocation && userCoords ? userCoords.lng : selectedCity.lng;
  const prayerTimes = calculatePrayerTimes(lat, lng, today, asrMethod);

  // Sehri ends approx 10 mins before Fajr
  const sehriEndTime = prayerTimes.fajr;
  const iftarTime = prayerTimes.maghrib;

  const handleCopyDua = (dua: typeof RAMADAN_DUAS[0]) => {
    const text = `${dua.titleUrdu}\n\n${dua.arabic}\n\nاردو: ${dua.urduTranslation}\n\nEnglish: ${dua.englishTranslation}`;
    navigator.clipboard.writeText(text);
    setCopiedId(dua.id);
    showToast(language === 'ur' ? 'دعا کاپی ہو گئی!' : 'Copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-7 pb-20">
      {/* Hero Spotlight Banner */}
      <div
        className="rounded-3xl p-6 sm:p-8 border islamic-pattern-hero shadow-[0_4px_20px_rgba(23,50,77,0.04)] relative overflow-hidden"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full small-label font-bold gold-pill shadow-xs">
              <span>🌙</span>
              <span>{language === 'ur' ? 'رمضان المبارک سپیشل' : 'Ramadan Mubarak Special'}</span>
            </span>
            <h2 className="tracking-tight font-extrabold text-[#174C3A]">
              {language === 'ur' ? 'ماہِ صیام، رحمت و مغفرت کا مہینہ' : 'The Holy Month of Ramadan'}
            </h2>
            <p className={`text-body text-[#333333] max-w-xl ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur'
                ? 'سحری و افطاری کے اوقات، روزے کی دعائیں، تینوں عشروں کے اذکار، تسبیح تراویح اور شبِ قدر کے اعمال۔'
                : 'Sehri & Iftar schedules, Fasting supplications, Three Ashras duas, Tarawih tasbeeh, and Laylatul Qadr.'}
            </p>
          </div>

          {/* Sehri & Iftar Quick Clock Badges */}
          <div className="grid grid-cols-2 gap-3 w-full md:w-auto">
            <div className="bg-white p-4 rounded-2xl border shadow-sm text-center" style={{ borderColor: currentTheme.borderColor }}>
              <span className="small-label font-bold text-[#333333] uppercase tracking-wider block">
                {language === 'ur' ? 'سحری کا آخری وقت' : 'Sehri End Time'}
              </span>
              <p className="text-lg font-black text-[#26364A] mt-1 tabular-nums">
                {sehriEndTime}
              </p>
              <span className="small-label text-[#153D43] bg-[#EDF4F0] px-2.5 py-0.5 rounded-full font-bold inline-block mt-1">
                {selectedCity.nameUrdu}
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border shadow-sm text-center" style={{ borderColor: 'rgba(201, 164, 76, 0.55)' }}>
              <span className="small-label font-bold text-[#826012] uppercase tracking-wider block">
                {language === 'ur' ? 'افطاری کا وقت (مغرب)' : 'Iftar Time'}
              </span>
              <p className="text-lg font-black text-[#826012] mt-1 tabular-nums">
                {iftarTime}
              </p>
              <span className="small-label gold-pill px-2.5 py-0.5 rounded-full font-bold inline-block mt-1">
                روزہ افطار
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Ramadan Duas Collection */}
      <div className="space-y-4">
        <h3 className="flex items-center gap-2 text-[#C49A45]">
          <span>🤲</span>
          <span>{language === 'ur' ? 'رمضان المبارک کی مخصوص دعائیں و اذکار' : 'Ramadan Supplications'}</span>
        </h3>

        <div className="space-y-5">
          {RAMADAN_DUAS.map((dua) => (
            <div
              key={dua.id}
              className="noor-card p-5 sm:p-6 space-y-4 hover:shadow-[0_10px_24px_rgba(23,50,77,0.06)]"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" style={{ borderColor: currentTheme.borderColor }}>
                <h4 className="text-[#1D5945]">
                  {language === 'ur' ? dua.titleUrdu : dua.titleEn}
                </h4>
                <div className="flex items-center gap-1.5">
                  <span className="small-label gold-pill px-3 py-0.5 rounded-full font-bold">
                    {dua.whenUrdu}
                  </span>
                  <button
                    onClick={() =>
                      openSaveModal({
                        type: 'dua',
                        title: dua.titleUrdu,
                        arabicText: dua.arabic,
                        translation: dua.urduTranslation,
                        source: 'رمضان المبارک'
                      })
                    }
                    className="p-2 rounded-xl btn-secondary-noor cursor-pointer"
                    title="Save to folder"
                  >
                    <FolderPlus className="w-4 h-4 text-[#087F5B]" />
                  </button>
                  <button
                    onClick={() => handleCopyDua(dua)}
                    className="p-2 rounded-xl btn-secondary-noor cursor-pointer"
                    title="Copy Dua"
                  >
                    {copiedId === dua.id ? <Check className="w-4 h-4 text-[#087F5B]" /> : <Copy className="w-4 h-4 text-[#333333]" />}
                  </button>
                </div>
              </div>

              {/* Arabic Dua (26px Amiri) */}
              <div className="bg-[#FBF8F1] p-4 sm:p-5 rounded-2xl border border-[#E6DFD1] text-right">
                <p
                  className="arabic-dua text-[#26364A]"
                  style={{ fontSize: `${1.625 * fontSizeScale}rem` }}
                  dir="rtl"
                >
                  {dua.arabic}
                </p>
              </div>

              {/* Urdu Translation (17px Noto Nastaliq Urdu) */}
              <div className="p-4 rounded-2xl bg-[#EDF4F0]/60 border border-[#087F5B]/15">
                <span className="small-label font-bold uppercase tracking-wider block mb-1.5 text-[#153D43]">
                  {language === 'ur' ? 'اردو ترجمہ:' : 'Urdu Translation:'}
                </span>
                <p className="urdu-translation text-[#333333]" dir="rtl">
                  {dua.urduTranslation}
                </p>
              </div>

              {/* English Translation */}
              <div className="p-3.5 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1]">
                <span className="small-label font-bold text-[#333333] uppercase tracking-wider block mb-1">
                  English Translation:
                </span>
                <p className="text-body text-[#333333] italic">
                  {dua.englishTranslation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ramadan Virtues Grid */}
      <div className="noor-card p-5 sm:p-6 space-y-4">
        <h3 className="flex items-center gap-2 text-[#C49A45]">
          <span className="text-[#C49A45]">✨</span>
          <span>{language === 'ur' ? 'روزے اور ماہِ رمضان کی فضیلت' : 'Virtues of Fasting & Ramadan'}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {RAMADAN_FAZAIL.map((f, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1] space-y-1.5">
              <h4 className="text-[#1D5945]">
                {language === 'ur' ? f.titleUrdu : f.titleEn}
              </h4>
              <p className={language === 'ur' ? 'urdu-translation text-[#333333]' : 'text-body text-[#333333] font-medium'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                {language === 'ur' ? f.descUrdu : f.descEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
