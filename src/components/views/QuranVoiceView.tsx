import React, { useState } from 'react';
import {
  Play,
  Pause,
  Download,
  FolderPlus,
  CheckCircle2,
  Copy,
  Check,
  Search,
  Filter,
  Volume2,
  Sparkles,
  Share2,
  Layers
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { RECITERS_LIST } from '../../data/recitersData';
import { IMPORTANT_AYATS } from '../../data/quranData';
import { AyatItem, Reciter } from '../../types';
import { IslamicReciterAvatar } from '../IslamicReciterAvatar';

export const QuranVoiceView: React.FC = () => {
  const {
    language,
    selectedReciter,
    setSelectedReciter,
    currentPlayingAyat,
    isPlaying,
    playAyat,
    togglePlayPause,
    isAyatCachedLocally,
    downloadAyatForOffline,
    openSaveModal,
    showToast
  } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', nameUrdu: 'تمام آیات', nameEn: 'All Verses' },
    { id: 'protection', nameUrdu: 'حفاظت و پناہ', nameEn: 'Protection' },
    { id: 'core', nameUrdu: 'توحید و اساس', nameEn: 'Tawhid' },
    { id: 'mercy', nameUrdu: 'رحمت و فضل', nameEn: 'Mercy' },
    { id: 'peace', nameUrdu: 'سکونِ قلب', nameEn: 'Inner Peace' },
    { id: 'dua', nameUrdu: 'قرآنی دعائیں', nameEn: 'Duas' },
  ];

  const filteredAyats = IMPORTANT_AYATS.filter((ayat) => {
    const matchesCat = selectedCategory === 'all' || ayat.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      ayat.arabicText.includes(searchQuery) ||
      ayat.urduTranslation.includes(searchQuery) ||
      ayat.englishTranslation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ayat.surahNameEnglish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ayat.surahNameUrdu.includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  const handleCopy = (ayat: AyatItem) => {
    const text = `${ayat.surahNameUrdu} (${ayat.ayatNumber})\n${ayat.arabicText}\n${ayat.urduTranslation}`;
    navigator.clipboard.writeText(text);
    setCopiedId(ayat.id);
    showToast(language === 'ur' ? 'آیت اور ترجمہ کاپی ہو گیا!' : 'Copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-7 pb-20">
      {/* Header Info */}
      <div
        className="rounded-[2rem] p-6 sm:p-8 border islamic-pattern-hero shadow-[0_6px_24px_rgba(23,50,77,0.045)] space-y-2.5"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <p className="small-label font-bold text-[#153D43]">
          {language === 'ur' ? 'القرآن الکریم · تلاوت و ترجمہ' : 'Holy Quran · Recitation & Translation'}
        </p>
        <h2 className="tracking-tight font-extrabold text-[#174C3A]">
          {language === 'ur' ? 'تلاوتِ قرآن اور معروف قراء کی آوازیں' : 'Quran Recitations & Renowned Voices'}
        </h2>
        <p className={`text-body text-[#333333] max-w-2xl ${language === 'ur' ? 'font-urdu text-[17px]' : ''}`} dir={language === 'ur' ? 'rtl' : 'ltr'}>
          {language === 'ur'
            ? 'مختلف قاریوں کی روح پرور آواز میں سنیں، آف لائن ڈاؤن لوڈ کریں اور اپنے پسندیدہ فولڈرز میں محفوظ کریں۔'
            : 'Listen to renowned Qaris, download for offline access, and organize into your personal folders.'}
        </p>
      </div>

      {/* Reciters Carousel / Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className={`text-[15px] sm:text-[16px] font-extrabold text-[#153D43] tracking-wide flex items-center gap-1.5 ${language === 'ur' ? 'font-urdu' : ''}`}>
            <Volume2 className="w-4 h-4 text-[#153D43] flex-shrink-0" />
            <span>{language === 'ur' ? 'قاری صاحب کا انتخاب:' : 'Choose Reciter Voice:'}</span>
          </label>
          <span className="small-label gold-pill px-2.5 py-0.5 rounded-full font-bold">
            {language === 'ur' ? `${RECITERS_LIST.length} ممتاز قراء` : `${RECITERS_LIST.length} Qaris`}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {RECITERS_LIST.map((reciter) => {
            const isSelected = selectedReciter.id === reciter.id;
            return (
              <button
                key={reciter.id}
                onClick={() => {
                  setSelectedReciter(reciter);
                  if (currentPlayingAyat) {
                    playAyat(currentPlayingAyat, reciter);
                  }
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col items-center text-center relative ${
                  isSelected
                    ? 'bg-white shadow-[0_8px_20px_rgba(8,127,91,0.12)] ring-2 ring-[#C9A44C]/60'
                    : 'noor-card hover:border-[#087F5B]/40'
                }`}
                style={{
                  borderColor: isSelected ? currentTheme.primary : currentTheme.borderColor,
                }}
              >
                <div className="relative mb-2">
                  <IslamicReciterAvatar
                    reciter={reciter}
                    size="md"
                    borderColor={isSelected ? currentTheme.accent : '#E6DFD1'}
                  />
                  {isSelected && (
                    <span
                      className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full text-white flex items-center justify-center text-[10px] font-bold shadow-xs z-10 ring-1 ring-white"
                      style={{ backgroundColor: currentTheme.primary }}
                    >
                      ✓
                    </span>
                  )}
                </div>
                <p className={`text-[16px] sm:text-[17px] font-extrabold text-[#174C3A] break-words ${language === 'ur' ? 'font-urdu leading-[1.95]' : 'leading-snug'}`}>
                  {language === 'ur' ? reciter.nameUrdu : reciter.name}
                </p>
                <p className="small-label text-[#333333] mt-0.5">
                  {reciter.country}
                </p>
                <span className="text-[11px] text-[#333333] mt-1 line-clamp-1 bg-[#FBF8F1] border border-[#E6DFD1] px-2 py-0.5 rounded-md">
                  {reciter.style.split('-')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 noor-card p-3.5">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#333333]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'ur' ? 'آیت، سورہ یا ترجمہ تلاش کریں...' : 'Search verse or translation...'}
            className="w-full pl-9 pr-3 py-2 text-body rounded-xl border border-[#E6DFD1] text-[#26364A] focus:outline-none focus:ring-2 focus:ring-[#087F5B]/25 bg-[#FBF8F1]"
          />
        </div>

        {/* Categories */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl btn-text whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'text-white shadow-xs'
                  : 'text-[#26364A] bg-[#FBF8F1] border border-[#E6DFD1] hover:bg-[#EDF4F0]'
              }`}
              style={{
                backgroundColor: selectedCategory === cat.id ? currentTheme.primary : undefined
              }}
            >
              {language === 'ur' ? cat.nameUrdu : cat.nameEn}
            </button>
          ))}
        </div>
      </div>

      {/* Ayats List */}
      <div className="space-y-6">
        {filteredAyats.length === 0 ? (
          <div className="noor-card p-8 text-center space-y-3">
            <p className={`text-body font-semibold text-[#26364A] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur' ? 'اس تلاش کے مطابق کوئی آیت نہیں ملی۔' : 'No verses matched your search or filter.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-xl btn-primary-noor btn-text cursor-pointer"
            >
              {language === 'ur' ? 'تمام آیات دکھائیں' : 'Show All Verses'}
            </button>
          </div>
        ) : filteredAyats.map((ayat) => {
          const isThisPlaying = currentPlayingAyat?.id === ayat.id && isPlaying;
          const isCached = isAyatCachedLocally(ayat, selectedReciter);

          return (
            <div
              key={ayat.id}
              className={`manuscript-card p-6 sm:p-8 space-y-5 ${
                isThisPlaying ? 'ring-2 ring-[#C9A44C]/65' : ''
              }`}
              style={{
                borderColor: isThisPlaying ? currentTheme.primary : undefined,
              }}
            >
              {/* Verse Header */}
              <div className="flex items-center justify-between gap-3 border-b pb-4" style={{ borderColor: currentTheme.borderColor }}>
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold small-label tabular-nums text-white flex-shrink-0 ring-1 ring-[#C9A44C]/45 shadow-xs"
                    style={{ backgroundColor: currentTheme.primary }}
                  >
                    {ayat.surahNumber}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[#1D5945] truncate">
                      {language === 'ur' ? ayat.surahNameUrdu : ayat.surahNameEnglish}
                    </h3>
                    <div className="small-label text-[#333333] flex items-center gap-2 flex-wrap">
                      <span className="tabular-nums">{language === 'ur' ? `آیت نمبر ${ayat.ayatNumber}` : `Verse ${ayat.ayatNumber}`}</span>
                      {ayat.tafseerNote && (
                        <>
                          <span aria-hidden="true" className="text-[#C9A44C]">·</span>
                          <span className="text-[#7A5810] font-semibold">{language === 'ur' ? 'مع فضیلت' : 'With note'}</span>
                        </>
                      )}
                      {isCached && (
                        <>
                          <span aria-hidden="true" className="text-[#C9A44C]">·</span>
                          <span className="text-[#153D43] font-bold inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{language === 'ur' ? 'آف لائن تیار' : 'Offline ready'}</span>
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <span className="hidden sm:inline-block font-amiri text-[20px] text-[#D6B56D] font-bold flex-shrink-0">
                  {ayat.surahNameArabic}
                </span>
              </div>

              {/* Arabic Quran Manuscript Box */}
              <div className="arabic-manuscript-box p-6 sm:p-8 text-right">
                <p
                  className="arabic-quran text-[#26364A]"
                  style={{ fontSize: `${1.85 * fontSizeScale}rem` }}
                  dir="rtl"
                >
                  {ayat.arabicText}
                </p>
              </div>

              {/* Ornamental Geometric Hairline Divider */}
              <div className="ornament-divider" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#C9A44C] flex-shrink-0">
                  <path d="M8 0.5 L10.2 5.8 L15.5 8 L10.2 10.2 L8 15.5 L5.8 10.2 L0.5 8 L5.8 5.8 Z" stroke="currentColor" strokeWidth="1.1" fill="#FCF6E8" />
                </svg>
              </div>

              {/* Translation Reading Box */}
              <div className="space-y-3 p-5 sm:p-6 urdu-reading-box">
                <p
                  className={language === 'ur' ? 'urdu-translation text-[#333333]' : 'text-body text-[#333333] font-medium'}
                  dir={language === 'ur' ? 'rtl' : 'ltr'}
                >
                  {language === 'ur' ? ayat.urduTranslation : ayat.englishTranslation}
                </p>
                {language === 'ur' && (
                  <p className="text-body text-[#333333] italic pt-2 border-t border-[#087F5B]/10">
                    {ayat.englishTranslation}
                  </p>
                )}
              </div>

              {/* Tafseer / Spiritual Note */}
              {ayat.tafseerNote && (
                <div className="p-4 sm:p-5 virtue-callout-box urdu-translation text-[#5C410A] flex items-start gap-2.5" dir="rtl">
                  <Sparkles className="w-4 h-4 text-[#C9A44C] flex-shrink-0 mt-2.5" />
                  <p>{ayat.tafseerNote}</p>
                </div>
              )}

              {/* Controls Footer */}
              <div className="pt-4 border-t flex flex-wrap items-center justify-between gap-3" style={{ borderColor: currentTheme.borderColor }}>
                {/* Audio Recitation Button */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (currentPlayingAyat?.id === ayat.id) {
                        togglePlayPause();
                      } else {
                        playAyat(ayat);
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl btn-text btn-primary-noor flex items-center gap-2 active:scale-95 cursor-pointer"
                  >
                    {isThisPlaying ? (
                      <>
                        <Pause className="w-4 h-4 fill-white" />
                        <span>{language === 'ur' ? 'روکیں' : 'Pause'}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                        <span>
                          {language === 'ur'
                            ? `سنیں (${selectedReciter.nameUrdu})`
                            : `Play (${selectedReciter.name})`}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {/* Secondary Actions */}
                <div className="flex items-center gap-2">
                  {/* Download for offline */}
                  <button
                    onClick={() => downloadAyatForOffline(ayat, selectedReciter)}
                    className="px-3 py-2 rounded-xl btn-secondary-noor cursor-pointer small-label font-semibold flex items-center gap-1.5"
                    title={isCached ? 'Downloaded for offline' : 'Download audio for offline listening'}
                  >
                    {isCached ? (
                      <CheckCircle2 className="w-4 h-4 text-[#087F5B]" />
                    ) : (
                      <Download className="w-4 h-4 text-[#333333]" />
                    )}
                    <span className="hidden sm:inline">
                      {isCached ? (language === 'ur' ? 'محفوظ شدہ' : 'Saved') : (language === 'ur' ? 'آف لائن ڈاؤن لوڈ' : 'Offline')}
                    </span>
                  </button>

                  {/* Add to Folder */}
                  <button
                    onClick={() =>
                      openSaveModal({
                        type: 'ayat',
                        title: `${ayat.surahNameUrdu} (آیت ${ayat.ayatNumber})`,
                        arabicText: ayat.arabicText,
                        translation: ayat.urduTranslation,
                        source: `سورة ${ayat.surahNameUrdu}: ${ayat.ayatNumber}`
                      })
                    }
                    className="px-3 py-2 rounded-xl btn-secondary-noor cursor-pointer small-label font-semibold flex items-center gap-1.5"
                    title="Save to folder"
                  >
                    <FolderPlus className="w-4 h-4 text-[#087F5B]" />
                    <span className="hidden sm:inline">{language === 'ur' ? 'فولڈر میں شامل کریں' : 'Folder'}</span>
                  </button>

                  {/* Copy */}
                  <button
                    onClick={() => handleCopy(ayat)}
                    className="p-2 rounded-xl btn-secondary-noor cursor-pointer"
                    title="Copy verse"
                  >
                    {copiedId === ayat.id ? (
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
    </div>
  );
};
