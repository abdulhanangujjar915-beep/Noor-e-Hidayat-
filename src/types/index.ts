export type Language = 'ur' | 'en' | 'ar';

export type ThemeId = 'emerald' | 'amber' | 'sky' | 'olive';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  nameUrdu: string;
  primary: string;
  primaryHover: string;
  primaryLight: string;
  bgLight: string;
  cardBg: string;
  borderColor: string;
  textColor: string;
  mutedText: string;
  accent: string;
  gradient: string;
}

export interface Reciter {
  id: string;
  name: string;
  nameArabic: string;
  nameUrdu: string;
  country: string;
  style: string;
  avatar: string;
  serverSubfolder: string; // EveryAyah server folder
}

export interface AyatItem {
  id: string;
  surahNumber: number;
  surahNameArabic: string;
  surahNameEnglish: string;
  surahNameUrdu: string;
  ayatNumber: number;
  arabicText: string;
  urduTranslation: string;
  englishTranslation: string;
  tafseerNote?: string;
  category: 'core' | 'protection' | 'mercy' | 'peace' | 'guidance' | 'dua';
  audioAyatIndex: string; // e.g. "002255" for Surah 2 Ayat 255
}

export interface HadithItem {
  id: string;
  book: 'Sahih Muslim' | 'Sahih Bukhari' | 'Sunan Abu Dawud' | 'Jami at-Tirmidhi' | 'Sunan an-Nasa\'i';
  bookUrdu: string;
  hadithNumber: string;
  chapter: string;
  chapterUrdu: string;
  narrator: string;
  arabicText: string;
  urduTranslation: string;
  englishTranslation: string;
  category: 'iman' | 'namaz' | 'akhlaq' | 'sabr' | 'zakat' | 'dua' | 'knowledge' | 'parents';
  authenticity: 'Sahih (صحیح)' | 'Hasan (حسن)';
}

export interface DailyKnowledge {
  id: string;
  dateKey: string;
  ayat: {
    arabic: string;
    translationUrdu: string;
    translationEn: string;
    reference: string;
    reflection: string;
  };
  hadith: {
    arabic: string;
    translationUrdu: string;
    translationEn: string;
    book: string;
    lesson: string;
  };
  sunnah: {
    titleUrdu: string;
    titleEn: string;
    descriptionUrdu: string;
    descriptionEn: string;
    benefit: string;
  };
  duaOfTheDay: {
    titleUrdu: string;
    titleEn: string;
    arabic: string;
    urdu: string;
    english: string;
    whenToRecite: string;
  };
  seeratEvent: {
    titleUrdu: string;
    titleEn: string;
    detailUrdu: string;
    detailEn: string;
  };
}

export interface FolderItem {
  id: string;
  folderId: string;
  type: 'ayat' | 'hadith' | 'dua' | 'zakat' | 'custom_note';
  title: string;
  arabicText?: string;
  translation?: string;
  source?: string;
  dateAdded: string;
  userNotes?: string;
}

export interface Folder {
  id: string;
  name: string;
  nameUrdu: string;
  iconName: string;
  color: string;
  description: string;
  createdAt: string;
  itemCount?: number;
}

export interface PrayerTimeData {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  tahajjud: string;
  date: string;
  hijriDate: string;
  city: string;
  country: string;
}

export interface ZakatAssets {
  goldGrams: number;
  goldRatePerGram: number;
  silverGrams: number;
  silverRatePerGram: number;
  cashInHand: number;
  bankBalance: number;
  businessGoods: number;
  sharesAndInvestments: number;
  moneyOwedToYou: number;
  otherAssets: number;
  debtsOwed: number;
  immediateBills: number;
  currency: string;
}

export interface ZakatCalculationResult {
  totalAssets: number;
  totalLiabilities: number;
  netZakatableWealth: number;
  goldNisabValue: number;
  silverNisabValue: number;
  isEligibleForZakat: boolean;
  nisabStandardUsed: 'silver' | 'gold';
  zakatDue: number;
  calculationDate: string;
}

export interface TasbeehPreset {
  id: string;
  arabic: string;
  transliteration: string;
  urduTranslation: string;
  englishTranslation: string;
  recommendedCount: number;
  virtueUrdu: string;
}
