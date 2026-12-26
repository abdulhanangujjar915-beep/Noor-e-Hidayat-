/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Navbar, NavTab } from './components/Navbar';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { AddToFolderModal } from './components/Modals/AddToFolderModal';
import { HomeView } from './components/views/HomeView';
import { QuranVoiceView } from './components/views/QuranVoiceView';
import { HadithView } from './components/views/HadithView';
import { NamazQiblaView } from './components/views/NamazQiblaView';
import { DailyMaloomatView } from './components/views/DailyMaloomatView';
import { ZakatTasbeehView } from './components/views/ZakatTasbeehView';
import { FoldersView } from './components/views/FoldersView';
import { DuasView } from './components/views/DuasView';
import { KidsEducationView } from './components/views/KidsEducationView';
import { RamadanView } from './components/views/RamadanView';
import { AsmaUlHusnaView } from './components/views/AsmaUlHusnaView';
import { TasbeehCounterView } from './components/views/TasbeehCounterView';
import { HijriCalendarView } from './components/views/HijriCalendarView';
import { IslamicQuizView } from './components/views/IslamicQuizView';
import { IslamicBooksView } from './components/views/IslamicBooksView';
import { IslamicVideosView } from './components/views/IslamicVideosView';
import { IslamicChatbot } from './components/IslamicChatbot';
import { Sparkles } from 'lucide-react';
import quranBg from './assets/images/quran_bg_1798282579208.jpg';
import hadithBooksBg from './assets/images/hadith_books_bg_1798282579786.jpg';
import ramadanBg from './assets/images/ramadan_bg_1798282579916.jpg';
import namazQiblaBg from './assets/images/namaz_qibla_bg_1798282580197.jpg';
import tasbeehAsmaBg from './assets/images/tasbeeh_asma_bg_1798282582587.jpg';
import videosSeerahBg from './assets/images/videos_seerah_bg_1798282581923.jpg';
import islamicArchBg from './assets/images/islamic_arch_hero_1798276134556.jpg';

const PAGE_BACKGROUNDS: Record<NavTab, { src: string; alt: string; veil: string }> = {
  home: {
    src: '/assets/aistudio/new_pic_8e97b704.jpg',
    alt: 'Sunset dua and mosque silhouette',
    veil: 'from-[#FBF8F1]/26 via-[#FBF8F1]/14 to-[#17324D]/22',
  },
  duas: {
    src: '/assets/aistudio/new_pic_8e97b704.jpg',
    alt: 'Supplication at sunset beside mosque',
    veil: 'from-[#FBF8F1]/24 via-[#FBF8F1]/12 to-[#17324D]/20',
  },
  quran: {
    src: quranBg,
    alt: 'Open illuminated Holy Quran on carved wooden stand',
    veil: 'from-[#FBF8F1]/22 via-[#FBF8F1]/10 to-[#174C3A]/18',
  },
  hadith: {
    src: hadithBooksBg,
    alt: 'Classical sunlit Islamic manuscript library',
    veil: 'from-[#FBF8F1]/26 via-[#FBF8F1]/14 to-[#174C3A]/18',
  },
  books: {
    src: hadithBooksBg,
    alt: 'Authentic Islamic library arches and books',
    veil: 'from-[#FBF8F1]/26 via-[#FBF8F1]/14 to-[#174C3A]/18',
  },
  quiz: {
    src: hadithBooksBg,
    alt: 'Islamic study library hall',
    veil: 'from-[#FBF8F1]/28 via-[#FBF8F1]/14 to-[#174C3A]/18',
  },
  ramadan: {
    src: ramadanBg,
    alt: 'Mosque under Ramadan crescent moon and warm lanterns',
    veil: 'from-[#FBF8F1]/18 via-[#FBF8F1]/10 to-[#153D43]/24',
  },
  calendar: {
    src: ramadanBg,
    alt: 'Crescent moon over serene mosque domes',
    veil: 'from-[#FBF8F1]/22 via-[#FBF8F1]/12 to-[#153D43]/20',
  },
  namaz: {
    src: namazQiblaBg,
    alt: 'Sacred Kaaba courtyard at golden dawn',
    veil: 'from-[#FBF8F1]/22 via-[#FBF8F1]/10 to-[#174C3A]/18',
  },
  tasbeeh: {
    src: tasbeehAsmaBg,
    alt: 'Emerald and gold prayer beads on cream marble',
    veil: 'from-[#FBF8F1]/22 via-[#FBF8F1]/10 to-[#174C3A]/14',
  },
  names99: {
    src: tasbeehAsmaBg,
    alt: 'Serene emerald tasbeeh and Islamic sunlight pattern',
    veil: 'from-[#FBF8F1]/24 via-[#FBF8F1]/12 to-[#174C3A]/14',
  },
  tools: {
    src: tasbeehAsmaBg,
    alt: 'Warm cream marble and emerald prayer beads',
    veil: 'from-[#FBF8F1]/26 via-[#FBF8F1]/14 to-[#174C3A]/14',
  },
  videos: {
    src: videosSeerahBg,
    alt: 'Masjid an-Nabawi Green Dome courtyard at sunrise',
    veil: 'from-[#FBF8F1]/22 via-[#FBF8F1]/10 to-[#174C3A]/18',
  },
  daily: {
    src: videosSeerahBg,
    alt: 'Serene Madinah mosque arches in golden dawn',
    veil: 'from-[#FBF8F1]/24 via-[#FBF8F1]/12 to-[#174C3A]/18',
  },
  kids: {
    src: islamicArchBg,
    alt: 'Soft warm Islamic archway background',
    veil: 'from-[#FBF8F1]/24 via-[#FBF8F1]/12 to-[#174C3A]/14',
  },
  folders: {
    src: islamicArchBg,
    alt: 'Peaceful Islamic architectural arch background',
    veil: 'from-[#FBF8F1]/26 via-[#FBF8F1]/14 to-[#174C3A]/14',
  },
};

const AppContent: React.FC = () => {
  const { currentTheme } = useTheme();
  const { toastMessage, language } = useApp();
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [failedBgs, setFailedBgs] = useState<Record<string, boolean>>({});
  const activeBg = PAGE_BACKGROUNDS[activeTab];

  return (
    <div
      className="relative min-h-screen flex flex-col font-sans transition-colors duration-200"
      style={{ backgroundColor: currentTheme.bgLight, color: currentTheme.textColor }}
    >
      {/* Fixed Page-Matched Scenic Islamic Background + Soft Veil + Subtle Geometric Pattern */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {!failedBgs[activeBg.src] && (
          <img
            key={activeBg.src}
            src={activeBg.src}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setFailedBgs((prev) => ({ ...prev, [activeBg.src]: true }))}
            className="w-full h-full object-cover object-center opacity-100 select-none transition-opacity duration-300"
          />
        )}
        {/* Light atmospheric warm-cream veil so each page's Islamic background shines while text stays sharp */}
        <div className={`absolute inset-0 bg-gradient-to-b ${activeBg.veil}`} />
        {/* Delicate Islamic geometric Khatam pattern layered gently */}
        <div className="absolute inset-0 islamic-pattern-overlay opacity-40" />
      </div>

      {/* Top Header with live date, language & light themes */}
      <Header />

      {/* Navigation Bar with all tabs */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-5 sm:pt-7 pb-6">
        {activeTab === 'home' && <HomeView setActiveTab={setActiveTab} />}
        {activeTab === 'duas' && <DuasView />}
        {activeTab === 'quran' && <QuranVoiceView />}
        {activeTab === 'kids' && <KidsEducationView />}
        {activeTab === 'ramadan' && <RamadanView />}
        {activeTab === 'namaz' && <NamazQiblaView />}
        {activeTab === 'hadith' && <HadithView />}
        {activeTab === 'daily' && <DailyMaloomatView />}
        {activeTab === 'tools' && <ZakatTasbeehView />}
        {activeTab === 'names99' && <AsmaUlHusnaView />}
        {activeTab === 'tasbeeh' && <TasbeehCounterView />}
        {activeTab === 'calendar' && <HijriCalendarView />}
        {activeTab === 'quiz' && <IslamicQuizView />}
        {activeTab === 'books' && <IslamicBooksView />}
        {activeTab === 'videos' && <IslamicVideosView />}
        {activeTab === 'folders' && <FoldersView />}
      </main>

      {/* Persistent Audio Recitation Player */}
      <AudioPlayerBar />

      {/* Global Folder Bookmark Modal */}
      <AddToFolderModal />

      {/* Islamic AI Assistant Chatbot */}
      <IslamicChatbot />

      {/* Global Toast Alert */}
      {toastMessage && (
        <div
          className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#17324D] text-white small-label font-semibold px-4 py-2.5 rounded-2xl shadow-xl border border-[#C9A44C]/50 flex items-center gap-2 max-w-[92vw] animate-in fade-in slide-in-from-top-4 duration-150 ${language === 'ur' ? 'font-urdu' : ''}`}
        >
          <Sparkles className="w-4 h-4 text-[#C9A44C] flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Soft Footer */}
      <footer
        className="relative z-10 hidden md:block py-6 bg-[#174C3A]/95 backdrop-blur-sm border-t border-[#C49A45]/40 text-center small-label text-[#F4EFE3] mt-auto transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className={`font-bold text-[#E8C878] ${language === 'ur' ? 'font-urdu' : ''}`}>
            {language === 'ur'
              ? 'نورِ ہدایت — قرآن مجید، احادیث مبارکہ، مسنون دعائیں، بچوں کی تعلیم اور رمضان المبارک'
              : 'Noor-e-Hidayat — Quran, Sahih Hadith, Daily Duas, Kids Education & Ramadan Special'}
          </p>
          <p className="flex items-center gap-2 text-[#F4EFE3]">
            <span className="text-[#E8C878] font-bold">صدقہ جاریہ</span>
            <span className="text-[#D6B56D]">•</span>
            <span>تمام مواد تصدیق شدہ اور آف لائن محفوظ</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ThemeProvider>
  );
}
