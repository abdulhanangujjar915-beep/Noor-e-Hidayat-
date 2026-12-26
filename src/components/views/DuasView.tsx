import React, { useState } from 'react';
import {
  Heart,
  Search,
  FolderPlus,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  Volume2,
  Share2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { MASNOON_DUAS, DuaItem } from '../../data/duasData';

export const DuasView: React.FC = () => {
  const { language, openSaveModal, showToast } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', nameUrdu: 'تمام مسنون دعائیں', nameEn: 'All Duas' },
    { id: 'morning_evening', nameUrdu: 'صبح و شام کے اذکار', nameEn: 'Morning & Evening' },
    { id: 'eating', nameUrdu: 'کھانے پینے کی دعائیں', nameEn: 'Food & Drink' },
    { id: 'sleeping', nameUrdu: 'سونے جاگنے کی دعائیں', nameEn: 'Sleep & Waking' },
    { id: 'daily', nameUrdu: 'گھر اور روزمرہ زندگی', nameEn: 'Daily Life' },
    { id: 'masjid', nameUrdu: 'مسجد کی دعائیں', nameEn: 'Mosque' },
    { id: 'travel', nameUrdu: 'سفر کی مسنون دعا', nameEn: 'Travel' },
    { id: 'protection', nameUrdu: 'حفاظت، غم اور شفا', nameEn: 'Protection & Cure' },
    { id: 'forgiveness', nameUrdu: 'توبہ و استغفار', nameEn: 'Forgiveness' },
  ];

  const filteredDuas = MASNOON_DUAS.filter((dua) => {
    const matchesCat = selectedCategory === 'all' || dua.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      dua.arabic.includes(searchQuery) ||
      dua.urduTranslation.includes(searchQuery) ||
      dua.englishTranslation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dua.titleUrdu.includes(searchQuery) ||
      dua.titleEn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCopy = (dua: DuaItem) => {
    const text = `${dua.titleUrdu}\n\n${dua.arabic}\n\nاردو ترجمہ: ${dua.urduTranslation}\n\nEnglish: ${dua.englishTranslation}\n\nحوالہ: ${dua.reference}`;
    navigator.clipboard.writeText(text);
    setCopiedId(dua.id);
    showToast(language === 'ur' ? 'مسنون دعا کاپی ہو گئی!' : 'Dua copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-7 pb-20">
      {/* Title Header */}
      <div
        className="rounded-3xl p-5 sm:p-7 border islamic-pattern-hero shadow-[0_4px_20px_rgba(23,50,77,0.04)] space-y-2"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <h2 className="tracking-tight font-extrabold flex items-center gap-2.5 text-[#174C3A]">
          <span>🤲</span>
          <span>{language === 'ur' ? 'روزانہ کی اہم مسنون دعائیں' : 'Daily Masnoon Duas & Adhkar'}</span>
        </h2>
        <p className={`text-body text-[#333333] max-w-2xl ${language === 'ur' ? 'font-urdu' : ''}`}>
          {language === 'ur'
            ? 'صبح و شام، کھانے پینے، سونے جاگنے، مسجد، سفر اور حفاظت کی مستند دعائیں مع اردو و انگریزی ترجمہ۔'
            : 'Authentic prophetic supplications for morning, evening, food, sleep, travel, and protection.'}
        </p>
      </div>

      {/* Category Pills & Search */}
      <div className="noor-card p-4 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#333333]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'ur' ? 'کوئی بھی دعا، لفظ یا ترجمہ تلاش کریں...' : 'Search any supplication or keyword...'}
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
                  ? 'text-white shadow-xs'
                  : 'bg-[#FBF8F1] border border-[#E6DFD1] text-[#26364A] hover:bg-[#EDF4F0]'
              }`}
              style={{
                backgroundColor: selectedCategory === c.id ? currentTheme.primary : undefined
              }}
            >
              {language === 'ur' ? c.nameUrdu : c.nameEn}
            </button>
          ))}
        </div>
      </div>

      {/* Duas Cards List */}
      <div className="space-y-6">
        {filteredDuas.length === 0 ? (
          <div className="noor-card p-8 text-center space-y-3">
            <p className={`text-body font-semibold text-[#26364A] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur' ? 'اس تلاش کے مطابق کوئی دعا نہیں ملی۔' : 'No duas matched your search or filter.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-xl btn-primary-noor btn-text cursor-pointer"
            >
              {language === 'ur' ? 'تمام دعائیں دکھائیں' : 'Show All Duas'}
            </button>
          </div>
        ) : filteredDuas.map((dua) => (
          <div
            key={dua.id}
            className="manuscript-card p-6 sm:p-8 space-y-5"
          >
            {/* Card Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4" style={{ borderColor: currentTheme.borderColor }}>
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-xl bg-[#EDF4F0] border border-[#087F5B]/15">🤲</span>
                <h3 className="text-[#1D5945]">
                  {language === 'ur' ? dua.titleUrdu : dua.titleEn}
                </h3>
              </div>
              <div className="small-label text-[#333333] flex items-center gap-2 flex-wrap font-semibold">
                {dua.times && (
                  <>
                    <span className="text-[#7A5810] font-bold">{dua.times}</span>
                    <span aria-hidden="true" className="text-[#C9A44C]">·</span>
                  </>
                )}
                <span>{dua.reference}</span>
              </div>
            </div>

            {/* Arabic Dua Sanctuary */}
            <div className="arabic-manuscript-box p-6 sm:p-7 text-right">
              <p
                className="arabic-dua text-[#26364A]"
                style={{ fontSize: `${1.7 * fontSizeScale}rem` }}
                dir="rtl"
              >
                {dua.arabic}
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
              <div>
                <span className="small-label font-bold block mb-1.5 text-[#153D43]">
                  {language === 'ur' ? 'اردو ترجمہ' : 'Urdu Translation'}
                </span>
                <p className="urdu-translation text-[#333333]" dir="rtl">
                  {dua.urduTranslation}
                </p>
              </div>
              <p className="text-body text-[#333333] italic pt-2 border-t border-[#087F5B]/10">
                {dua.englishTranslation}
              </p>
            </div>

            {/* Virtue / Fazilat */}
            {dua.virtueUrdu && (
              <div className="p-4 sm:p-5 virtue-callout-box urdu-translation text-[#5C410A] flex items-start gap-2.5" dir="rtl">
                <Sparkles className="w-4 h-4 text-[#C9A44C] flex-shrink-0 mt-2.5" />
                <p>
                  <strong>{language === 'ur' ? 'فضیلت و فائدہ: ' : 'Virtue: '}</strong>
                  <span>{dua.virtueUrdu}</span>
                </p>
              </div>
            )}

            {/* Footer Actions */}
            <div className="pt-2.5 flex flex-wrap items-center justify-between gap-2 border-t" style={{ borderColor: currentTheme.borderColor }}>
              <span className="small-label text-[#333333] font-medium">
                {language === 'ur' ? dua.categoryUrdu : dua.categoryEn}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    openSaveModal({
                      type: 'dua',
                      title: dua.titleUrdu,
                      arabicText: dua.arabic,
                      translation: dua.urduTranslation,
                      source: dua.reference
                    })
                  }
                  className="px-3.5 py-2 rounded-xl btn-secondary-noor btn-text flex items-center gap-1.5 cursor-pointer"
                  title="Save to folder"
                >
                  <FolderPlus className="w-4 h-4 text-[#087F5B]" />
                  <span className="hidden sm:inline">{language === 'ur' ? 'فولڈر میں محفوظ کریں' : 'Save'}</span>
                </button>

                <button
                  onClick={() => handleCopy(dua)}
                  className="p-2.5 rounded-xl btn-secondary-noor cursor-pointer"
                  title="Copy Dua"
                >
                  {copiedId === dua.id ? (
                    <Check className="w-4 h-4 text-[#087F5B]" />
                  ) : (
                    <Copy className="w-4 h-4 text-[#333333]" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
