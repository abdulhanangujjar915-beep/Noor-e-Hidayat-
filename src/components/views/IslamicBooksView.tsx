import React, { useState, useMemo } from 'react';
import {
  Library,
  BookOpen,
  Search,
  ExternalLink,
  FolderPlus,
  X,
  FileText,
  Globe
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { ISLAMIC_BOOKS, IslamicBookItem, BookCategory } from '../../data/booksData';

export const IslamicBooksView: React.FC = () => {
  const { language, openSaveModal } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  const [categoryFilter, setCategoryFilter] = useState<BookCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBook, setActiveBook] = useState<IslamicBookItem | null>(null);
  const [readerTab, setReaderTab] = useState<'excerpts' | 'online'>('excerpts');

  const categories: { id: BookCategory; ur: string; en: string }[] = [
    { id: 'all', ur: 'تمام کتب', en: 'All Books' },
    { id: 'tafsir', ur: 'تفسیرِ قرآن', en: 'Tafsir' },
    { id: 'hadith', ur: 'احادیثِ مبارکہ', en: 'Hadith Collections' },
    { id: 'seerah', ur: 'سیرت النبی ﷺ', en: 'Seerah' },
    { id: 'duas', ur: 'دعائیں و اذکار', en: 'Duas & Adhkar' }
  ];

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ISLAMIC_BOOKS.filter((book) => {
      const catMatch = categoryFilter === 'all' || book.category === categoryFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        book.titleUrdu.toLowerCase().includes(q) ||
        book.titleEn.toLowerCase().includes(q) ||
        book.authorUrdu.toLowerCase().includes(q) ||
        book.authorEn.toLowerCase().includes(q) ||
        book.descriptionEn.toLowerCase().includes(q) ||
        book.descriptionUrdu.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchQuery]);

  const handleOpenBook = (book: IslamicBookItem, tab: 'excerpts' | 'online') => {
    setActiveBook(book);
    setReaderTab(tab);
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
            <Library className="w-6 h-6" />
          </div>
          <div>
            <h2 className={`font-black text-[#174C3A] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur' ? 'مستند اسلامی کتب خانہ (تفسیر، حدیث و سیرت)' : 'Authentic Islamic Library (Tafsir, Hadith & Seerah)'}
            </h2>
            <p className={`text-body text-[#333333] mt-1 ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur'
                ? 'تفسیر ابنِ کثیر، صحیح بخاری، صحیح مسلم، ریاض الصالحین، الرحیق المختوم اور حصن المسلم کا مطالعہ کریں۔'
                : 'Read offline chapters or open full digitized volumes from verified classical collections including Tafsir Ibn Kathir, Sahih Bukhari & Muslim.'}
            </p>
          </div>
        </div>

        <div className="px-4 py-2 rounded-2xl gold-pill small-label font-bold flex-shrink-0">
          {ISLAMIC_BOOKS.length} {language === 'ur' ? 'مستند کلاسیکی کتب' : 'Verified Classical Works'}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((c) => {
            const isActive = categoryFilter === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCategoryFilter(c.id)}
                className={`px-3.5 py-2 rounded-xl btn-text border whitespace-nowrap transition-all cursor-pointer ${
                  isActive ? 'btn-primary-noor' : 'btn-secondary-noor'
                }`}
                style={{
                  backgroundColor: isActive ? currentTheme.primary : undefined,
                  borderColor: isActive ? currentTheme.primary : currentTheme.borderColor
                }}
              >
                {language === 'ur' ? c.ur : c.en}
              </button>
            );
          })}
        </div>

        <div className="relative sm:w-64">
          <Search className="w-4 h-4 text-[#333333] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'ur' ? 'کتاب یا مصنف تلاش کریں...' : 'Search book or author...'}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-[#E6DFD1] text-body text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
          />
        </div>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBooks.length === 0 ? (
          <div className="col-span-full noor-card p-8 text-center space-y-3">
            <p className={`text-body font-semibold text-[#26364A] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur' ? 'اس تلاش کے مطابق کوئی کتاب نہیں ملی۔' : 'No books matched your search.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
              }}
              className="px-4 py-2 rounded-xl btn-primary-noor btn-text cursor-pointer"
            >
              {language === 'ur' ? 'تمام کتب دکھائیں' : 'Show All Books'}
            </button>
          </div>
        ) : filteredBooks.map((book) => (
          <div
            key={book.id}
            className="noor-card noor-card-interactive p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span
                  className="px-2.5 py-1 rounded-full small-label font-bold uppercase"
                  style={{ backgroundColor: currentTheme.primaryLight, color: currentTheme.primary }}
                >
                  {language === 'ur'
                    ? categories.find((c) => c.id === book.category)?.ur
                    : categories.find((c) => c.id === book.category)?.en}
                </span>
                <span className="small-label font-bold px-2.5 py-0.5 rounded-full gold-pill">{book.volumesOrPages}</span>
              </div>

              <div>
                <p className="font-amiri text-xl font-bold text-[#D6B56D] text-right leading-relaxed" dir="rtl">
                  {book.titleArabic}
                </p>
                <h3 className={`font-black text-[#1D5945] mt-0.5 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {language === 'ur' ? book.titleUrdu : book.titleEn}
                </h3>
                <p className="small-label font-bold mt-1" style={{ color: currentTheme.primary }}>
                  {language === 'ur' ? book.authorUrdu : book.authorEn}
                </p>
              </div>

              <p className={language === 'ur' ? 'urdu-translation text-[#26364A] text-right' : 'text-body text-[#333333]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                {language === 'ur' ? book.descriptionUrdu : book.descriptionEn}
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t" style={{ borderColor: currentTheme.borderColor }}>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleOpenBook(book, 'excerpts')}
                  className="flex-1 py-2 px-3 rounded-xl btn-primary-noor btn-text flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{ backgroundColor: currentTheme.primary }}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{language === 'ur' ? 'آف لائن مطالعہ' : 'Read Excerpts'}</span>
                </button>

                {book.archiveEmbedUrl && (
                  <button
                    onClick={() => handleOpenBook(book, 'online')}
                    className="py-2 px-3 rounded-xl btn-secondary-noor btn-text flex items-center gap-1 cursor-pointer"
                  >
                    <Globe className="w-4 h-4 text-[#087F5B]" />
                    <span>{language === 'ur' ? 'مکمل PDF' : 'Full Reader'}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between gap-2">
                {book.archiveUrl ? (
                  <a
                    href={book.archiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="small-label font-bold text-[#333333] hover:text-[#26364A] flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{language === 'ur' ? 'Archive.org پر دیکھیں' : 'Open on Archive.org'}</span>
                  </a>
                ) : (
                  <span className="small-label text-[#333333]">
                    {language === 'ur' ? 'مکمل آف لائن دستیاب' : 'Available Offline'}
                  </span>
                )}

                <button
                  onClick={() =>
                    openSaveModal({
                      type: 'custom_note',
                      title: language === 'ur' ? book.titleUrdu : book.titleEn,
                      arabicText: book.chapters[0]?.arabicQuote,
                      translation: language === 'ur' ? book.descriptionUrdu : book.descriptionEn,
                      source: language === 'ur' ? book.authorUrdu : book.authorEn
                    })
                  }
                  className="small-label font-bold flex items-center gap-1 cursor-pointer hover:underline"
                  style={{ color: currentTheme.primary }}
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>{language === 'ur' ? 'محفوظ کریں' : 'Save'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Book Reader Modal */}
      {activeBook && (
        <div className="fixed inset-0 z-50 bg-[#17324D]/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border" style={{ borderColor: currentTheme.borderColor }}>
            {/* Modal Header */}
            <div className="islamic-pattern-hero p-4 sm:p-5 border-b flex items-center justify-between gap-3" style={{ borderColor: currentTheme.borderColor }}>
              <div className="min-w-0">
                <h3 className={`font-black text-[#174C3A] truncate ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {language === 'ur' ? activeBook.titleUrdu : activeBook.titleEn}
                </h3>
                <p className="small-label text-[#333333] truncate">
                  {language === 'ur' ? activeBook.authorUrdu : activeBook.authorEn}
                </p>
              </div>
              <button
                onClick={() => setActiveBook(null)}
                className="p-2 rounded-xl btn-secondary-noor text-[#26364A] cursor-pointer flex-shrink-0"
                aria-label="Close Reader"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs inside Reader */}
            <div className="px-4 sm:px-5 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 bg-white" style={{ borderColor: currentTheme.borderColor }}>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setReaderTab('excerpts')}
                  className={`px-3.5 py-1.5 rounded-xl btn-text flex items-center gap-1.5 cursor-pointer ${
                    readerTab === 'excerpts' ? 'btn-primary-noor' : 'btn-secondary-noor'
                  }`}
                  style={{ backgroundColor: readerTab === 'excerpts' ? currentTheme.primary : undefined }}
                >
                  <FileText className="w-4 h-4" />
                  <span>{language === 'ur' ? 'منتخب ابواب (آف لائن)' : 'Offline Chapters'}</span>
                </button>
                {activeBook.archiveEmbedUrl && (
                  <button
                    onClick={() => setReaderTab('online')}
                    className={`px-3.5 py-1.5 rounded-xl btn-text flex items-center gap-1.5 cursor-pointer ${
                      readerTab === 'online' ? 'btn-primary-noor' : 'btn-secondary-noor'
                    }`}
                    style={{ backgroundColor: readerTab === 'online' ? currentTheme.primary : undefined }}
                  >
                    <Globe className="w-4 h-4" />
                    <span>{language === 'ur' ? 'مکمل کتاب (Archive.org)' : 'Full Book Reader'}</span>
                  </button>
                )}
              </div>

              {activeBook.archiveUrl && (
                <a
                  href={activeBook.archiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="small-label font-bold flex items-center gap-1 hover:underline"
                  style={{ color: currentTheme.primary }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{language === 'ur' ? 'بیرونی لنک' : 'External Link'}</span>
                </a>
              )}
            </div>

            {/* Reader Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#FBF8F1]/50">
              {readerTab === 'excerpts' ? (
                <div className="space-y-4">
                  {activeBook.chapters.map((ch, idx) => (
                    <div key={idx} className="noor-card p-4 sm:p-5 space-y-3">
                      <h4 className={`font-black text-[#243447] ${language === 'ur' ? 'font-urdu' : ''}`}>
                        {idx + 1}. {language === 'ur' ? ch.titleUrdu : ch.titleEn}
                      </h4>
                      {ch.arabicQuote && (
                        <p
                          className="arabic-dua text-[#26364A] bg-[#FBF8F1] p-4 rounded-xl border text-right"
                          style={{
                            ...(fontSizeScale === 1 ? {} : { fontSize: `${1.625 * fontSizeScale}rem` }),
                            borderColor: currentTheme.borderColor
                          }}
                          dir="rtl"
                        >
                          {ch.arabicQuote}
                        </p>
                      )}
                      <p className="urdu-translation text-[#26364A] text-right" dir="rtl">
                        {ch.contentUrdu}
                      </p>
                      <p className="text-body text-[#333333] border-t pt-3" style={{ borderColor: currentTheme.borderColor }}>
                        {ch.contentEn}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="w-full h-[65vh] rounded-2xl overflow-hidden border bg-[#FBF8F1]" style={{ borderColor: currentTheme.borderColor }}>
                  <iframe
                    src={activeBook.archiveEmbedUrl}
                    title={activeBook.titleEn}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
