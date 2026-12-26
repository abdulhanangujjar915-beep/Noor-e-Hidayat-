import React, { useState } from 'react';
import {
  Scroll,
  Search,
  FolderPlus,
  Copy,
  Check,
  CheckCircle,
  Share2,
  BookOpen,
  Filter
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { AUTHENTIC_HADITHS } from '../../data/hadithData';
import { HadithItem } from '../../types';

export const HadithView: React.FC = () => {
  const { language, openSaveModal, showToast } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  const [selectedBook, setSelectedBook] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const books = [
    { id: 'all', nameUrdu: 'تمام کتب', nameEn: 'All Books' },
    { id: 'Sahih Muslim', nameUrdu: 'صحیح مسلم', nameEn: 'Sahih Muslim' },
    { id: 'Sahih Bukhari', nameUrdu: 'صحیح بخاری', nameEn: 'Sahih Bukhari' },
    { id: 'Sunan Abu Dawud', nameUrdu: 'سنن ابو داؤد', nameEn: 'Abu Dawud' },
    { id: 'Jami at-Tirmidhi', nameUrdu: 'جامع ترمذی', nameEn: 'At-Tirmidhi' },
  ];

  const categories = [
    { id: 'all', nameUrdu: 'تمام ابواب', nameEn: 'All Topics' },
    { id: 'iman', nameUrdu: 'ایمان و عقیدہ', nameEn: 'Faith & Iman' },
    { id: 'namaz', nameUrdu: 'نماز و طہارت', nameEn: 'Salah & Purity' },
    { id: 'akhlaq', nameUrdu: 'حسنِ اخلاق', nameEn: 'Character' },
    { id: 'parents', nameUrdu: 'والدین و صلہ رحمی', nameEn: 'Parents' },
    { id: 'zakat', nameUrdu: 'زکوٰۃ و صدقات', nameEn: 'Zakat' },
    { id: 'dua', nameUrdu: 'دعا و استغفار', nameEn: 'Dua' },
    { id: 'knowledge', nameUrdu: 'علم و فضیلت', nameEn: 'Knowledge' },
  ];

  const filteredHadiths = AUTHENTIC_HADITHS.filter((h) => {
    const matchesBook = selectedBook === 'all' || h.book === selectedBook;
    const matchesCat = selectedCategory === 'all' || h.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      h.arabicText.includes(searchQuery) ||
      h.urduTranslation.includes(searchQuery) ||
      h.englishTranslation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.narrator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.hadithNumber.includes(searchQuery);
    return matchesBook && matchesCat && matchesSearch;
  });

  const handleCopy = (hadith: HadithItem) => {
    const text = `${hadith.bookUrdu} (حدیث: ${hadith.hadithNumber})\nراوی: ${hadith.narrator}\n\n${hadith.arabicText}\n\nاردو ترجمہ: ${hadith.urduTranslation}\n\nEnglish: ${hadith.englishTranslation}`;
    navigator.clipboard.writeText(text);
    setCopiedId(hadith.id);
    showToast(language === 'ur' ? 'حدیث مبارکہ کاپی ہو گئی!' : 'Hadith copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-7 pb-20">
      {/* Title Header */}
      <div
        className="rounded-[2rem] p-6 sm:p-8 border islamic-pattern-hero shadow-[0_6px_24px_rgba(23,50,77,0.045)] space-y-2.5"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <p className="small-label font-bold text-[#153D43]">
          {language === 'ur' ? 'الاحادیث الصحیحہ · مستند ذخیرہ' : 'Verified Sunnah · Canonical Collections'}
        </p>
        <h2 className="tracking-tight font-extrabold text-[#174C3A]">
          {language === 'ur' ? 'احادیث مبارکہ (صحیح مسلم و کتبِ ستہ)' : 'Authentic Hadith Collections'}
        </h2>
        <p className={`text-body text-[#333333] max-w-2xl ${language === 'ur' ? 'font-urdu text-[17px]' : ''}`} dir={language === 'ur' ? 'rtl' : 'ltr'}>
          {language === 'ur'
            ? 'صحیح مسلم شریف، صحیح بخاری اور دیگر معتبر کتب سے مستند احادیث مبارکہ کا ذخیرہ مع اردو و انگریزی ترجمہ۔'
            : 'Explore verified traditions from Sahih Muslim, Sahih Al-Bukhari, and other canonical books with translations.'}
        </p>
      </div>

      {/* Book Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
        {books.map((b) => (
          <button
            key={b.id}
            onClick={() => setSelectedBook(b.id)}
            className={`px-4 py-2.5 rounded-xl btn-text whitespace-nowrap transition-all cursor-pointer ${
              selectedBook === b.id
                ? 'text-white shadow-sm ring-1 ring-[#C9A44C]/50'
                : 'btn-secondary-noor'
            }`}
            style={{
              backgroundColor: selectedBook === b.id ? currentTheme.primary : undefined,
            }}
          >
            {language === 'ur' ? b.nameUrdu : b.nameEn}
          </button>
        ))}
      </div>

      {/* Search & Topic Filters */}
      <div className="noor-card p-4 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#333333]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'ur' ? 'حدیث کا متن، راوی یا نمبر تلاش کریں...' : 'Search by text, narrator or number...'}
            className="w-full pl-9 pr-3 py-2.5 text-body rounded-xl border border-[#E6DFD1] text-[#26364A] focus:outline-none focus:ring-2 focus:ring-[#087F5B]/25 bg-[#FBF8F1]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-3.5 py-2 rounded-xl btn-text whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === c.id
                  ? 'bg-[#17324D] text-white'
                  : 'bg-[#FBF8F1] border border-[#E6DFD1] text-[#26364A] hover:bg-[#EDF4F0]'
              }`}
            >
              {language === 'ur' ? c.nameUrdu : c.nameEn}
            </button>
          ))}
        </div>
      </div>

      {/* Hadith List */}
      <div className="space-y-6">
        {filteredHadiths.length === 0 ? (
          <div className="text-center py-12 noor-card p-6 text-[#333333]">
            <Scroll className="w-8 h-8 mx-auto text-[#C9A44C] mb-2" />
            <p className="text-body">{language === 'ur' ? 'کوئی حدیث نہیں مل سکی۔' : 'No Hadith found for this query.'}</p>
          </div>
        ) : (
          filteredHadiths.map((hadith) => (
            <div
              key={hadith.id}
              className="manuscript-card p-6 sm:p-8 space-y-5"
            >
              {/* Header with quiet unboxed metadata */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: currentTheme.borderColor }}>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span
                    className="font-bold text-[15px] text-[#153D43]"
                  >
                    {language === 'ur' ? hadith.bookUrdu : hadith.book}
                  </span>
                  <span aria-hidden="true" className="text-[#C9A44C]">·</span>
                  <span className="small-label font-semibold text-[#26364A] tabular-nums">
                    {language === 'ur' ? `حدیث ${hadith.hadithNumber}` : `Hadith #${hadith.hadithNumber}`}
                  </span>
                  <span aria-hidden="true" className="text-[#C9A44C]">·</span>
                  <span className="small-label font-bold text-[#7A5810]">
                    {hadith.authenticity}
                  </span>
                </div>
                <div className="small-label text-[#333333] font-semibold">
                  {language === 'ur' ? `راوی: ${hadith.narrator}` : `Narrator: ${hadith.narrator}`}
                </div>
              </div>

              {/* Arabic Hadith Manuscript Sanctuary */}
              <div className="arabic-manuscript-box p-6 sm:p-7 text-right">
                <p
                  className="arabic-dua text-[#26364A]"
                  style={{ fontSize: `${1.7 * fontSizeScale}rem` }}
                  dir="rtl"
                >
                  {hadith.arabicText}
                </p>
              </div>

              {/* Ornamental Geometric Hairline Divider */}
              <div className="ornament-divider" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#C9A44C] flex-shrink-0">
                  <path d="M8 0.5 L10.2 5.8 L15.5 8 L10.2 10.2 L8 15.5 L5.8 10.2 L0.5 8 L5.8 5.8 Z" stroke="currentColor" strokeWidth="1.1" fill="#FCF6E8" />
                </svg>
              </div>

              {/* Urdu & English Translations */}
              <div className="space-y-3 p-5 sm:p-6 urdu-reading-box">
                <p className="urdu-translation text-[#333333]" dir="rtl">
                  {hadith.urduTranslation}
                </p>
                <p className="text-body text-[#333333] italic pt-2 border-t border-[#087F5B]/10">
                  {hadith.englishTranslation}
                </p>
              </div>

              {/* Chapter reference */}
              <div className="pt-3.5 small-label text-[#333333] flex flex-wrap items-center justify-between gap-2 border-t" style={{ borderColor: currentTheme.borderColor }}>
                <span className="font-medium">
                  {language === 'ur' ? hadith.chapterUrdu : hadith.chapter}
                </span>

                <div className="flex items-center gap-2">
                  {/* Save to Folder */}
                  <button
                    onClick={() =>
                      openSaveModal({
                        type: 'hadith',
                        title: `${hadith.bookUrdu} (${hadith.hadithNumber})`,
                        arabicText: hadith.arabicText,
                        translation: hadith.urduTranslation,
                        source: `${hadith.bookUrdu} - حدیث #${hadith.hadithNumber}`
                      })
                    }
                    className="px-3.5 py-2 rounded-xl btn-secondary-noor btn-text flex items-center gap-1.5 cursor-pointer"
                    title="Save to folder"
                  >
                    <FolderPlus className="w-4 h-4 text-[#087F5B]" />
                    <span className="hidden sm:inline">{language === 'ur' ? 'فولڈر میں محفوظ کریں' : 'Save'}</span>
                  </button>

                  {/* Copy */}
                  <button
                    onClick={() => handleCopy(hadith)}
                    className="p-2.5 rounded-xl btn-secondary-noor cursor-pointer"
                    title="Copy Hadith"
                  >
                    {copiedId === hadith.id ? (
                      <Check className="w-4 h-4 text-[#087F5B]" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#333333]" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
