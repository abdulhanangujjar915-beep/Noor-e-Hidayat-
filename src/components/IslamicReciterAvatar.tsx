import React, { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { Reciter } from '../types';

interface IslamicReciterAvatarProps {
  reciter: Reciter;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  borderColor?: string;
}

export const IslamicReciterAvatar: React.FC<IslamicReciterAvatarProps> = ({
  reciter,
  size = 'md',
  className = '',
  borderColor = '#087F5B'
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  const sizeClasses = {
    sm: 'w-8 h-8 rounded-xl text-xs',
    md: 'w-12 h-12 rounded-2xl text-sm',
    lg: 'w-14 h-14 rounded-2xl text-base'
  }[size];

  // Specific Islamic icons/emojis for holy landmarks
  const getEmblem = () => {
    switch (reciter.id) {
      case 'muaiqly':
      case 'sudais':
        return '🕋'; // Holy Kaaba
      case 'ghamdi':
        return '🕌'; // Masjid Nabawi
      case 'alafasy':
        return '📖'; // Holy Quran
      case 'abdulbasit':
      case 'husary':
        return '✨'; // Tajweed & Noor
      default:
        return '🕌';
    }
  };

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center border shadow-xs bg-[#EDF4F0] flex-shrink-0 ${sizeClasses} ${className}`}
      style={{ borderColor }}
    >
      {!imageFailed && reciter.avatar ? (
        <img
          src={reciter.avatar}
          alt={reciter.name}
          onError={() => setImageFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center text-white"
          style={{ backgroundColor: borderColor }}
        >
          <span className="text-base sm:text-lg">{getEmblem()}</span>
        </div>
      )}

      {/* Islamic badge overlay watermark */}
      <div className="absolute bottom-0 right-0 p-0.5 bg-black/40 backdrop-blur-xs rounded-tl-md text-[9px] text-white pointer-events-none">
        {getEmblem()}
      </div>
    </div>
  );
};
