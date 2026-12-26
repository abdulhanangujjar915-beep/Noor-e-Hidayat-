import React, { useState, useMemo } from 'react';
import {
  Video,
  PlayCircle,
  ExternalLink,
  CheckCircle2,
  FolderPlus,
  UserCheck,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { ISLAMIC_VIDEO_SERIES, IslamicVideoSeries, VideoCategory } from '../../data/videosData';

export const IslamicVideosView: React.FC = () => {
  const { language, openSaveModal } = useApp();
  const { currentTheme } = useTheme();

  const [categoryFilter, setCategoryFilter] = useState<VideoCategory>('all');
  const [selectedSeries, setSelectedSeries] = useState<IslamicVideoSeries>(ISLAMIC_VIDEO_SERIES[0]);

  const categories: { id: VideoCategory; ur: string; en: string }[] = [
    { id: 'all', ur: 'تمام ویڈیوز', en: 'All Videos' },
    { id: 'seerah', ur: 'سیرت النبی ﷺ', en: 'Seerah Series' },
    { id: 'tafsir', ur: 'تفسیر و درسِ قرآن', en: 'Quran Tafsir' },
    { id: 'education', ur: 'قصص الانبیاءؑ', en: 'Educational' },
    { id: 'lectures', ur: 'اردو بیانات', en: 'Urdu Lectures' }
  ];

  const filteredSeries = useMemo(() => {
    if (categoryFilter === 'all') return ISLAMIC_VIDEO_SERIES;
    return ISLAMIC_VIDEO_SERIES.filter((v) => v.category === categoryFilter);
  }, [categoryFilter]);

  return (
    <div className="space-y-7 pb-20">
      {/* Header Banner */}
      <div
        className="islamic-pattern-hero rounded-3xl p-5 sm:p-6 border shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden"
        style={{ borderColor: currentTheme.borderColor }}
      >
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-2xl text-white shadow-sm flex-shrink-0" style={{ backgroundColor: currentTheme.primary, boxShadow: '0 0 0 2px rgba(201, 164, 76, 0.4)' }}>
            <Video className="w-6 h-6" />
          </div>
          <div>
            <h2 className={`font-black text-[#174C3A] ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur' ? 'اسلامی ویڈیوز، سیرت اور تعلیمی بیانات' : 'Islamic Videos, Seerah & Educational Lectures'}
            </h2>
            <p className={`text-body text-[#333333] mt-1 ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'ur'
                ? 'مستند علماء کے بیانات، مکمل سیرت النبی ﷺ سیریز، بیان القرآن اور قصص الانبیاءؑ براہِ راست دیکھیں و سنیں۔'
                : 'Watch and listen to authentic scholarly playlists on Seerah, Quran Tafsir, Stories of the Prophets, and Urdu lectures.'}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => {
            const isActive = categoryFilter === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCategoryFilter(c.id)}
                className={`px-3.5 py-2 rounded-xl btn-text border transition-all cursor-pointer ${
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
      </div>

      {/* Main Theater Player + Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Video Embed Theater (7 cols) */}
        <div className="lg:col-span-7 noor-card p-4 sm:p-5 space-y-4">
          <div className="w-full aspect-video rounded-2xl overflow-hidden bg-[#17324D] border" style={{ borderColor: currentTheme.borderColor }}>
            <iframe
              key={selectedSeries.id}
              src={selectedSeries.embedUrl}
              title={selectedSeries.titleEn}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full small-label font-bold gold-pill">
                {selectedSeries.languageTag}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={selectedSeries.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl btn-secondary-noor btn-text flex items-center gap-1.5"
                >
                  <ExternalLink className="w-4 h-4 text-[#087F5B]" />
                  <span>{language === 'ur' ? 'مکمل پلے لسٹ' : 'Open Playlist'}</span>
                </a>

                <button
                  onClick={() =>
                    openSaveModal({
                      type: 'custom_note',
                      title: language === 'ur' ? selectedSeries.titleUrdu : selectedSeries.titleEn,
                      translation: `${language === 'ur' ? selectedSeries.descriptionUrdu : selectedSeries.descriptionEn} (${selectedSeries.externalUrl})`,
                      source: language === 'ur' ? selectedSeries.speakerUrdu : selectedSeries.speakerEn
                    })
                  }
                  className="px-3.5 py-2 rounded-xl border btn-text flex items-center gap-1.5 hover:bg-[#EDF4F0] transition-colors cursor-pointer"
                  style={{ borderColor: currentTheme.primary, color: currentTheme.primary }}
                >
                  <FolderPlus className="w-4 h-4" />
                  <span>{language === 'ur' ? 'محفوظ کریں' : 'Save'}</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className={`font-black text-[#1D5945] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur' ? selectedSeries.titleUrdu : selectedSeries.titleEn}
              </h3>
              <p className="small-label font-bold flex items-center gap-1.5 mt-1" style={{ color: currentTheme.primary }}>
                <UserCheck className="w-4 h-4" />
                <span>{language === 'ur' ? selectedSeries.speakerUrdu : selectedSeries.speakerEn}</span>
              </p>
            </div>

            <p className={language === 'ur' ? 'urdu-translation text-[#26364A] text-right' : 'text-body text-[#333333]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
              {language === 'ur' ? selectedSeries.descriptionUrdu : selectedSeries.descriptionEn}
            </p>

            {/* Key Takeaways Box */}
            <div className="p-4 rounded-2xl bg-[#FBF8F1] border space-y-2" style={{ borderColor: currentTheme.borderColor }}>
              <h4 className={`font-black text-[#243447] flex items-center gap-1.5 ${language === 'ur' ? 'font-urdu' : ''}`}>
                <Sparkles className="w-4 h-4 flex-shrink-0 text-[#C9A44C]" />
                <span>{language === 'ur' ? 'اہم علمی نکات:' : 'Key Learning Takeaways:'}</span>
              </h4>
              <ul className="space-y-1.5">
                {(language === 'ur' ? selectedSeries.keyTakeawaysUrdu : selectedSeries.keyTakeawaysEn).map((point, idx) => (
                  <li key={idx} className={`flex items-start gap-2 ${language === 'ur' ? 'urdu-translation text-[#26364A]' : 'text-body text-[#333333]'}`}>
                    <CheckCircle2 className="w-4 h-4 text-[#087F5B] flex-shrink-0 mt-1.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Series Selector List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className={`font-black text-[#C49A45] px-1 ${language === 'ur' ? 'font-urdu' : ''}`}>
            {language === 'ur' ? 'مستند لیکچر و سیریز منتخب کریں:' : 'Select Lecture Series:'}
          </h3>

          <div className="space-y-3.5">
            {filteredSeries.length === 0 ? (
              <div className="noor-card p-6 text-center space-y-2.5">
                <p className={`text-body font-semibold text-[#26364A] ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {language === 'ur' ? 'اس زمرے میں کوئی ویڈیو نہیں ملی۔' : 'No videos found in this category.'}
                </p>
                <button
                  onClick={() => setCategoryFilter('all')}
                  className="px-4 py-2 rounded-xl btn-primary-noor btn-text cursor-pointer"
                >
                  {language === 'ur' ? 'تمام ویڈیوز دکھائیں' : 'Show All Videos'}
                </button>
              </div>
            ) : filteredSeries.map((series) => {
              const isSelected = selectedSeries.id === series.id;
              return (
                <button
                  key={series.id}
                  onClick={() => setSelectedSeries(series)}
                  className={`noor-card noor-card-interactive w-full p-4 text-left flex items-start gap-3 cursor-pointer ${
                    isSelected ? 'bg-white' : 'bg-white'
                  }`}
                  style={{
                    borderColor: isSelected ? currentTheme.primary : currentTheme.borderColor,
                    boxShadow: isSelected ? `0 0 0 2px rgba(201, 164, 76, 0.55), 0 8px 20px rgba(8, 127, 91, 0.08)` : undefined
                  }}
                >
                  <div
                    className={`p-3 rounded-2xl flex-shrink-0 ${
                      isSelected ? 'text-white' : 'bg-[#EDF4F0] text-[#087F5B]'
                    }`}
                    style={{ backgroundColor: isSelected ? currentTheme.primary : undefined }}
                  >
                    <PlayCircle className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="small-label font-bold uppercase tracking-wider truncate" style={{ color: currentTheme.primary }}>
                        {series.episodesInfo}
                      </span>
                      {isSelected && (
                        <span className="px-2.5 py-0.5 rounded-full small-label font-bold gold-pill flex-shrink-0">
                          {language === 'ur' ? 'منتخب' : 'Playing'}
                        </span>
                      )}
                    </div>
                    <h4 className={`font-black text-[#1D5945] mt-0.5 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      {language === 'ur' ? series.titleUrdu : series.titleEn}
                    </h4>
                    <p className="small-label font-medium text-[#333333] mt-0.5">
                      {language === 'ur' ? series.speakerUrdu : series.speakerEn} • {series.languageTag}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
