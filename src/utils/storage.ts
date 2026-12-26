import { Folder, FolderItem } from '../types';

const FOLDERS_KEY = 'noor_islamic_folders_v1';
const ITEMS_KEY = 'noor_islamic_folder_items_v1';
const AUDIO_CACHE_KEY = 'noor_cached_audio_urls_v1';

export const DEFAULT_INITIAL_FOLDERS: Folder[] = [
  {
    id: 'folder-morning-evening',
    name: 'Morning & Evening Azkar',
    nameUrdu: 'صبح و شام کے مسنون اذکار',
    iconName: 'Sun',
    color: '#0D9488',
    description: 'Daily protective adhkar and prayers',
    createdAt: new Date().toISOString()
  },
  {
    id: 'folder-hifz-quran',
    name: 'Quran Memorization & Tilawat',
    nameUrdu: 'حفظ و تلاوتِ قرآن',
    iconName: 'BookOpen',
    color: '#0284C7',
    description: 'Favorite ayats and daily recitation passages',
    createdAt: new Date().toISOString()
  },
  {
    id: 'folder-hadith-gems',
    name: 'Selected Sahih Hadiths',
    nameUrdu: 'منتخب صحیح احادیث',
    iconName: 'Scroll',
    color: '#D97706',
    description: 'Profound ahadith from Sahih Muslim & Bukhari',
    createdAt: new Date().toISOString()
  },
  {
    id: 'folder-jumma-prep',
    name: 'Friday (Jumma) Duas & Surahs',
    nameUrdu: 'جمعۃ المبارک کے وظائف',
    iconName: 'Sparkles',
    color: '#65A30D',
    description: 'Surah Al-Kahf, Durood Sharif, and Jumma Azkar',
    createdAt: new Date().toISOString()
  },
  {
    id: 'folder-zakat-charity',
    name: 'Zakat & Sadaqah Records',
    nameUrdu: 'زکوٰۃ و صدقات کے حسابات',
    iconName: 'Coins',
    color: '#8B5CF6',
    description: 'Annual Zakat estimates and charity distribution',
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_FOLDER_ITEMS: FolderItem[] = [
  {
    id: 'item-init-1',
    folderId: 'folder-morning-evening',
    type: 'ayat',
    title: 'آیة الکرسی (Ayat-ul-Kursi)',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...',
    translation: 'اللہ! اُس کے سوا کوئی معبود نہیں، وہ زندہ ہے سب کا تھامنے والا۔',
    source: 'سورة البقرة: 255',
    dateAdded: new Date().toISOString(),
    userNotes: 'ہر نماز کے بعد اور رات سوتے وقت پڑھنے کا معمول۔'
  },
  {
    id: 'item-init-2',
    folderId: 'folder-hadith-gems',
    type: 'hadith',
    title: 'پاکیزگی آدھا ایمان ہے',
    arabicText: 'الطُّهُورُ شَطْرُ الإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلأُ الْمِيزَانَ...',
    translation: 'پاکیزگی آدھا ایمان ہے اور الحمد للہ میزان کو بھر دیتا ہے۔',
    source: 'صحیح مسلم: 223',
    dateAdded: new Date().toISOString(),
    userNotes: 'وضو اور طہارت کے دوران ذکر کا اہتمام کریں۔'
  },
  {
    id: 'item-init-3',
    folderId: 'folder-jumma-prep',
    type: 'dua',
    title: 'کثرت سے درود شریف',
    arabicText: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ',
    translation: 'اے اللہ! رحمت نازل فرما محمد ﷺ پر اور ان کی آل پر۔',
    source: 'سنن ابی داؤد',
    dateAdded: new Date().toISOString(),
    userNotes: 'جمعہ کے دن کم از کم 100 مرتبہ درود پاک پڑھیں۔'
  }
];

export function loadFolders(): Folder[] {
  try {
    const raw = localStorage.getItem(FOLDERS_KEY);
    if (!raw) {
      localStorage.setItem(FOLDERS_KEY, JSON.stringify(DEFAULT_INITIAL_FOLDERS));
      return DEFAULT_INITIAL_FOLDERS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error loading folders', err);
    return DEFAULT_INITIAL_FOLDERS;
  }
}

export function saveFolders(folders: Folder[]): void {
  try {
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
  } catch (err) {
    console.error('Error saving folders', err);
  }
}

export function loadFolderItems(): FolderItem[] {
  try {
    const raw = localStorage.getItem(ITEMS_KEY);
    if (!raw) {
      localStorage.setItem(ITEMS_KEY, JSON.stringify(INITIAL_FOLDER_ITEMS));
      return INITIAL_FOLDER_ITEMS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error loading folder items', err);
    return INITIAL_FOLDER_ITEMS;
  }
}

export function saveFolderItems(items: FolderItem[]): void {
  try {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  } catch (err) {
    console.error('Error saving folder items', err);
  }
}

// Cached audio track markers for offline playback support
export function getCachedAudioList(): string[] {
  try {
    const raw = localStorage.getItem(AUDIO_CACHE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function markAudioAsCached(url: string): void {
  try {
    const list = getCachedAudioList();
    if (!list.includes(url)) {
      list.push(url);
      localStorage.setItem(AUDIO_CACHE_KEY, JSON.stringify(list));
    }
  } catch (err) {
    console.error('Error marking audio cached', err);
  }
}

export function isAudioCached(url: string): boolean {
  const list = getCachedAudioList();
  return list.includes(url);
}
