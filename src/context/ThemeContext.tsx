import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeId, ThemeConfig } from '../types';

export const THEMES: Record<ThemeId, ThemeConfig> = {
  emerald: {
    id: 'emerald',
    name: 'Emerald & Gold (Classic)',
    nameUrdu: 'زمرد و زریں (کلاسک)',
    primary: '#087F5B',
    primaryHover: '#066649',
    primaryLight: '#EDF4F0',
    bgLight: '#FBF8F1',
    cardBg: '#FFFFFF',
    borderColor: '#E6DFD1',
    textColor: '#17324D',
    mutedText: '#4B5D6B',
    accent: '#C9A44C',
    gradient: 'from-[#087F5B] to-[#17324D]',
  },
  sky: {
    id: 'sky',
    name: 'Noor-e-Sahar (Sky Blue)',
    nameUrdu: 'نورِ سحر (آسمانی)',
    primary: '#0369A1',
    primaryHover: '#075985',
    primaryLight: '#EFF5F9',
    bgLight: '#FAF8F3',
    cardBg: '#FFFFFF',
    borderColor: '#E1DDD3',
    textColor: '#17324D',
    mutedText: '#4B5D6B',
    accent: '#C9A44C',
    gradient: 'from-sky-700 to-[#17324D]',
  },
  amber: {
    id: 'amber',
    name: 'Madinah Sand (Warm Gold)',
    nameUrdu: 'زریں مدینہ (سنہری)',
    primary: '#087F5B',
    primaryHover: '#066649',
    primaryLight: '#FBF4E2',
    bgLight: '#FCF7EC',
    cardBg: '#FFFFFF',
    borderColor: '#E7DCC4',
    textColor: '#17324D',
    mutedText: '#515A63',
    accent: '#C9A44C',
    gradient: 'from-[#C9A44C] to-[#087F5B]',
  },
  olive: {
    id: 'olive',
    name: 'Olive Oasis (Calm Green)',
    nameUrdu: 'زیتونی وقار (پرسکون)',
    primary: '#3F6B28',
    primaryHover: '#2E521C',
    primaryLight: '#EEF4EA',
    bgLight: '#FAF8F1',
    cardBg: '#FFFFFF',
    borderColor: '#E2DFD0',
    textColor: '#17324D',
    mutedText: '#4B5D6B',
    accent: '#C9A44C',
    gradient: 'from-lime-800 to-[#087F5B]',
  }
};

interface ThemeContextType {
  currentTheme: ThemeConfig;
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  fontSizeScale: number; // 0.9, 1.0, 1.15, 1.3
  setFontSizeScale: (scale: number) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeIdState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('noor_theme_id');
    return (saved as ThemeId) || 'emerald';
  });

  const [fontSizeScale, setFontSizeScaleState] = useState<number>(() => {
    const saved = localStorage.getItem('noor_font_scale');
    return saved ? parseFloat(saved) : 1.0;
  });

  const setThemeId = (id: ThemeId) => {
    setThemeIdState(id);
    localStorage.setItem('noor_theme_id', id);
  };

  const setFontSizeScale = (scale: number) => {
    setFontSizeScaleState(scale);
    localStorage.setItem('noor_font_scale', scale.toString());
  };

  useEffect(() => {
    const theme = THEMES[themeId] || THEMES.emerald;
    document.documentElement.style.setProperty('--primary-color', theme.primary);
    document.documentElement.style.setProperty('--primary-hover', theme.primaryHover);
    document.documentElement.style.setProperty('--primary-light', theme.primaryLight);
    document.documentElement.style.setProperty('--bg-light', theme.bgLight);
    document.documentElement.style.setProperty('--border-color', theme.borderColor);
    document.documentElement.style.setProperty('--heading-color', theme.textColor);
    document.documentElement.style.setProperty('--gold-color', theme.accent);
    document.body.style.backgroundColor = theme.bgLight;
    document.body.style.color = theme.textColor;
  }, [themeId]);

  return (
    <ThemeContext.Provider
      value={{
        currentTheme: THEMES[themeId] || THEMES.emerald,
        themeId,
        setThemeId,
        fontSizeScale,
        setFontSizeScale
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
