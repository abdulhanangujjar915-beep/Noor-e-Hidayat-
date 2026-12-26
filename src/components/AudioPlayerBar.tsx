import React from 'react';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  X,
  Download,
  CheckCircle2,
  FolderPlus,
  Volume2,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { IslamicReciterAvatar } from './IslamicReciterAvatar';

export const AudioPlayerBar: React.FC = () => {
  const {
    currentPlayingAyat,
    isPlaying,
    togglePlayPause,
    stopAudio,
    playNextAyat,
    playPrevAyat,
    audioProgress,
    audioCurrentTime,
    audioDuration,
    audioError,
    selectedReciter,
    isAyatCachedLocally,
    downloadAyatForOffline,
    openSaveModal,
    language
  } = useApp();
  const { currentTheme } = useTheme();

  if (!currentPlayingAyat) return null;

  const isCached = isAyatCachedLocally(currentPlayingAyat, selectedReciter);

  const formatSecs = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div
      className="fixed bottom-16 md:bottom-4 left-2 right-2 md:left-auto md:right-6 md:w-[440px] z-40 bg-white/98 backdrop-blur-md rounded-2xl shadow-[0_12px_32px_rgba(23,50,77,0.12)] border p-3.5 transition-all duration-200 animate-in slide-in-from-bottom-4"
      style={{ borderColor: currentTheme.borderColor }}
    >
      {/* Progress Bar Top Line */}
      <div className="w-full bg-[#EDF4F0] h-1.5 rounded-full overflow-hidden mb-2.5 relative">
        <div
          className="h-full transition-all duration-150 rounded-full"
          style={{ width: `${audioProgress}%`, backgroundColor: currentTheme.primary }}
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        {/* Reciter Avatar & Ayat Info */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative flex-shrink-0">
            <IslamicReciterAvatar
              reciter={selectedReciter}
              size="sm"
              borderColor={currentTheme.primary}
            />
            {isPlaying && (
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#C9A44C] rounded-full ring-2 ring-white" />
            )}
          </div>
          <div className="min-w-0">
            <p className={`text-[14px] font-bold text-[#17324D] truncate ${language === 'ur' ? 'font-urdu leading-relaxed' : ''}`}>
              {language === 'ur' ? currentPlayingAyat.surahNameUrdu : currentPlayingAyat.surahNameEnglish} (آیت {currentPlayingAyat.ayatNumber})
            </p>
            <p className="small-label text-[#49637A] truncate flex items-center gap-1">
              <span>{language === 'ur' ? selectedReciter.nameUrdu : selectedReciter.name}</span>
              <span className="text-[#C9A44C]">•</span>
              <span className="tabular-nums">{formatSecs(audioCurrentTime)} / {formatSecs(audioDuration)}</span>
            </p>
          </div>
        </div>

        {/* Audio Controls */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={playPrevAyat}
            className="p-1.5 rounded-full text-[#17324D] hover:bg-[#EDF4F0] transition-colors cursor-pointer"
            title="Previous Ayat"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            onClick={togglePlayPause}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm transition-transform active:scale-95 cursor-pointer"
            style={{ backgroundColor: currentTheme.primary }}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
          </button>

          <button
            onClick={playNextAyat}
            className="p-1.5 rounded-full text-[#17324D] hover:bg-[#EDF4F0] transition-colors cursor-pointer"
            title="Next Ayat"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Secondary Actions */}
        <div className="flex items-center gap-1 flex-shrink-0 border-l pl-2" style={{ borderColor: currentTheme.borderColor }}>
          {/* Offline Download button */}
          <button
            onClick={() => downloadAyatForOffline(currentPlayingAyat, selectedReciter)}
            className="p-1.5 rounded-full text-[#49637A] hover:text-[#087F5B] hover:bg-[#EDF4F0] transition-colors cursor-pointer"
            title={isCached ? 'Downloaded for offline' : 'Download for offline recitation'}
          >
            {isCached ? (
              <CheckCircle2 className="w-4 h-4 text-[#087F5B]" />
            ) : (
              <Download className="w-4 h-4" />
            )}
          </button>

          {/* Add to Folder */}
          <button
            onClick={() =>
              openSaveModal({
                type: 'ayat',
                title: `${currentPlayingAyat.surahNameUrdu} (آیت ${currentPlayingAyat.ayatNumber})`,
                arabicText: currentPlayingAyat.arabicText,
                translation: currentPlayingAyat.urduTranslation,
                source: `سورة ${currentPlayingAyat.surahNameUrdu}: ${currentPlayingAyat.ayatNumber}`
              })
            }
            className="p-1.5 rounded-full text-[#49637A] hover:text-[#17324D] hover:bg-[#FBF8F1] transition-colors cursor-pointer"
            title="Save to folder"
          >
            <FolderPlus className="w-4 h-4" />
          </button>

          {/* Close */}
          <button
            onClick={stopAudio}
            className="p-1.5 rounded-full text-[#6B8296] hover:text-[#17324D] hover:bg-[#FBF8F1] transition-colors cursor-pointer"
            title="Close Player"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {audioError && (
        <div className="mt-2 flex items-center gap-1.5 text-[12px] text-[#7A5810] bg-[#FCF6E6] border border-[#C9A44C]/40 px-2.5 py-1 rounded-lg">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{audioError}</span>
        </div>
      )}
    </div>
  );
};
