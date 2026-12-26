import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  Language,
  Reciter,
  AyatItem,
  Folder,
  FolderItem
} from '../types';
import { RECITERS_LIST, getAudioUrlForAyat } from '../data/recitersData';
import { IMPORTANT_AYATS } from '../data/quranData';
import {
  loadFolders,
  saveFolders,
  loadFolderItems,
  saveFolderItems,
  isAudioCached,
  markAudioAsCached
} from '../utils/storage';
import { POPULAR_CITIES, CityLocation } from '../utils/prayerTimes';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  // Reciter & Audio
  selectedReciter: Reciter;
  setSelectedReciter: (r: Reciter) => void;
  currentPlayingAyat: AyatItem | null;
  isPlaying: boolean;
  audioProgress: number; // 0 to 100
  audioCurrentTime: number; // in seconds
  audioDuration: number; // in seconds
  audioError: string | null;
  playAyat: (ayat: AyatItem, reciterOverride?: Reciter) => void;
  togglePlayPause: () => void;
  stopAudio: () => void;
  playNextAyat: () => void;
  playPrevAyat: () => void;
  isAyatCachedLocally: (ayat: AyatItem, reciter?: Reciter) => boolean;
  downloadAyatForOffline: (ayat: AyatItem, reciter?: Reciter) => Promise<boolean>;
  
  // Folders & Items
  folders: Folder[];
  folderItems: FolderItem[];
  createFolder: (name: string, nameUrdu: string, description: string, color?: string, iconName?: string) => Folder;
  deleteFolder: (folderId: string) => void;
  addItemToFolder: (
    folderId: string,
    type: FolderItem['type'],
    title: string,
    arabicText?: string,
    translation?: string,
    source?: string,
    notes?: string
  ) => void;
  removeItemFromFolder: (itemId: string) => void;
  updateItemNotes: (itemId: string, notes: string) => void;

  // Add-to-folder modal
  itemToSave: {
    type: FolderItem['type'];
    title: string;
    arabicText?: string;
    translation?: string;
    source?: string;
  } | null;
  openSaveModal: (item: {
    type: FolderItem['type'];
    title: string;
    arabicText?: string;
    translation?: string;
    source?: string;
  }) => void;
  closeSaveModal: () => void;

  // Location & Namaz settings
  selectedCity: CityLocation;
  setSelectedCity: (city: CityLocation) => void;
  userCoords: { lat: number; lng: number } | null;
  setUserCoords: (coords: { lat: number; lng: number } | null) => void;
  asrMethod: 'hanafi' | 'shafii';
  setAsrMethod: (m: 'hanafi' | 'shafii') => void;
  useGpsLocation: boolean;
  setUseGpsLocation: (val: boolean) => void;
  requestGpsLocation: () => Promise<boolean>;

  // Notification / Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('noor_lang') as Language) || 'ur';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('noor_lang', lang);
  };

  // Reciter state
  const [selectedReciter, setSelectedReciterState] = useState<Reciter>(() => {
    const savedId = localStorage.getItem('noor_reciter_id');
    const found = RECITERS_LIST.find((r) => r.id === savedId);
    return found || RECITERS_LIST[0]; // Mishary Alafasy default
  });

  const setSelectedReciter = (r: Reciter) => {
    setSelectedReciterState(r);
    localStorage.setItem('noor_reciter_id', r.id);
  };

  // Audio state & elements
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentPlayingAyat, setCurrentPlayingAyat] = useState<AyatItem | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioProgress, setAudioProgress] = useState<number>(0);
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [audioError, setAudioError] = useState<string | null>(null);

  // Folders state
  const [folders, setFolders] = useState<Folder[]>(loadFolders);
  const [folderItems, setFolderItems] = useState<FolderItem[]>(loadFolderItems);

  // Save Modal
  const [itemToSave, setItemToSave] = useState<{
    type: FolderItem['type'];
    title: string;
    arabicText?: string;
    translation?: string;
    source?: string;
  } | null>(null);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  // Location & prayer setup
  const [selectedCity, setSelectedCity] = useState<CityLocation>(POPULAR_CITIES[0]); // Karachi default
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [useGpsLocation, setUseGpsLocation] = useState<boolean>(false);
  const [asrMethod, setAsrMethod] = useState<'hanafi' | 'shafii'>('hanafi');

  // Initialize Audio element
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const onTimeUpdate = () => {
      if (audio.duration && audio.duration > 0) {
        setAudioCurrentTime(audio.currentTime);
        setAudioProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const onLoadedMetadata = () => {
      setAudioDuration(audio.duration || 0);
      setAudioError(null);
    };

    const onEnded = () => {
      setIsPlaying(false);
      setAudioProgress(100);
      // Auto-advance to next ayat if possible
      playNextAyat();
    };

    const onError = () => {
      setAudioError('آڈیو لوڈ کرنے میں دشواری پیش آئی، انٹرنیٹ چیک کریں۔');
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.pause();
    };
  }, []);

  const playAyat = (ayat: AyatItem, reciterOverride?: Reciter) => {
    const reciter = reciterOverride || selectedReciter;
    const audioUrl = getAudioUrlForAyat(reciter.serverSubfolder, ayat.surahNumber, ayat.ayatNumber);
    
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = audioUrl;
      audioRef.current.load();
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setCurrentPlayingAyat(ayat);
          setAudioError(null);
          markAudioAsCached(audioUrl);
        })
        .catch((err) => {
          console.warn('Audio play prevented or failed', err);
          setAudioError('آڈیو پلے نہیں ہو سکی۔ براہِ کرم دوبارہ کوشش کریں۔');
          setIsPlaying(false);
        });
    }
  };

  const togglePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      if (currentPlayingAyat) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else if (IMPORTANT_AYATS.length > 0) {
        playAyat(IMPORTANT_AYATS[0]);
      }
    }
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentPlayingAyat(null);
  };

  const playNextAyat = () => {
    if (!currentPlayingAyat) return;
    const currentIndex = IMPORTANT_AYATS.findIndex((a) => a.id === currentPlayingAyat.id);
    if (currentIndex !== -1 && currentIndex < IMPORTANT_AYATS.length - 1) {
      playAyat(IMPORTANT_AYATS[currentIndex + 1]);
    } else {
      setIsPlaying(false);
    }
  };

  const playPrevAyat = () => {
    if (!currentPlayingAyat) return;
    const currentIndex = IMPORTANT_AYATS.findIndex((a) => a.id === currentPlayingAyat.id);
    if (currentIndex > 0) {
      playAyat(IMPORTANT_AYATS[currentIndex - 1]);
    }
  };

  const isAyatCachedLocally = (ayat: AyatItem, reciter?: Reciter): boolean => {
    const r = reciter || selectedReciter;
    const url = getAudioUrlForAyat(r.serverSubfolder, ayat.surahNumber, ayat.ayatNumber);
    return isAudioCached(url);
  };

  const downloadAyatForOffline = async (ayat: AyatItem, reciter?: Reciter): Promise<boolean> => {
    const r = reciter || selectedReciter;
    const url = getAudioUrlForAyat(r.serverSubfolder, ayat.surahNumber, ayat.ayatNumber);
    try {
      // Fetch into cache
      const response = await fetch(url);
      if (response.ok) {
        markAudioAsCached(url);
        showToast(language === 'ur' ? 'آڈیو آف لائن محفوظ ہو گئی!' : 'Audio saved for offline!');
        return true;
      }
      return false;
    } catch {
      showToast(language === 'ur' ? 'ڈاؤن لوڈ میں رکاوٹ آئی' : 'Failed to cache audio');
      return false;
    }
  };

  // Folder management
  const createFolder = (
    name: string,
    nameUrdu: string,
    description: string,
    color: string = '#0D9488',
    iconName: string = 'Folder'
  ): Folder => {
    const newFolder: Folder = {
      id: 'folder-' + Date.now(),
      name,
      nameUrdu,
      iconName,
      color,
      description,
      createdAt: new Date().toISOString()
    };
    const updated = [newFolder, ...folders];
    setFolders(updated);
    saveFolders(updated);
    showToast(language === 'ur' ? 'نیا فولڈر تیار ہو گیا!' : 'Folder created successfully!');
    return newFolder;
  };

  const deleteFolder = (folderId: string) => {
    const updatedFolders = folders.filter((f) => f.id !== folderId);
    setFolders(updatedFolders);
    saveFolders(updatedFolders);
    // Remove its items
    const updatedItems = folderItems.filter((i) => i.folderId !== folderId);
    setFolderItems(updatedItems);
    saveFolderItems(updatedItems);
    showToast(language === 'ur' ? 'فولڈر حذف کر دیا گیا' : 'Folder deleted');
  };

  const addItemToFolder = (
    folderId: string,
    type: FolderItem['type'],
    title: string,
    arabicText?: string,
    translation?: string,
    source?: string,
    notes?: string
  ) => {
    const newItem: FolderItem = {
      id: 'item-' + Date.now(),
      folderId,
      type,
      title,
      arabicText,
      translation,
      source,
      dateAdded: new Date().toISOString(),
      userNotes: notes || ''
    };
    const updated = [newItem, ...folderItems];
    setFolderItems(updated);
    saveFolderItems(updated);
    const targetFolder = folders.find((f) => f.id === folderId);
    const folderName = targetFolder ? (language === 'ur' ? targetFolder.nameUrdu : targetFolder.name) : 'Folder';
    showToast(language === 'ur' ? `"${folderName}" میں محفوظ کر لیا گیا!` : `Saved to ${folderName}!`);
  };

  const removeItemFromFolder = (itemId: string) => {
    const updated = folderItems.filter((i) => i.id !== itemId);
    setFolderItems(updated);
    saveFolderItems(updated);
    showToast(language === 'ur' ? 'مواد ہٹا دیا گیا' : 'Item removed');
  };

  const updateItemNotes = (itemId: string, notes: string) => {
    const updated = folderItems.map((item) =>
      item.id === itemId ? { ...item, userNotes: notes } : item
    );
    setFolderItems(updated);
    saveFolderItems(updated);
    showToast(language === 'ur' ? 'نوٹ محفوظ کر لیا گیا' : 'Note updated');
  };

  const openSaveModal = (item: {
    type: FolderItem['type'];
    title: string;
    arabicText?: string;
    translation?: string;
    source?: string;
  }) => {
    setItemToSave(item);
  };

  const closeSaveModal = () => {
    setItemToSave(null);
  };

  const requestGpsLocation = async (): Promise<boolean> => {
    if (!('geolocation' in navigator)) {
      showToast(language === 'ur' ? 'آپ کے براؤزر میں جی پی ایس کی سہولت موجود نہیں۔' : 'GPS not supported on this browser');
      return false;
    }
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setUserCoords(coords);
          setUseGpsLocation(true);
          showToast(language === 'ur' ? 'آپ کے موجودہ مقام سے اوقات اور قبلہ سمت معلوم کر لی گئی!' : 'Location updated from GPS!');
          resolve(true);
        },
        () => {
          showToast(language === 'ur' ? 'مقام کی اجازت نہیں مل سکی۔ شہر منتخب کریں۔' : 'Location permission denied. Please pick a city.');
          resolve(false);
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        selectedReciter,
        setSelectedReciter,
        currentPlayingAyat,
        isPlaying,
        audioProgress,
        audioCurrentTime,
        audioDuration,
        audioError,
        playAyat,
        togglePlayPause,
        stopAudio,
        playNextAyat,
        playPrevAyat,
        isAyatCachedLocally,
        downloadAyatForOffline,
        folders,
        folderItems,
        createFolder,
        deleteFolder,
        addItemToFolder,
        removeItemFromFolder,
        updateItemNotes,
        itemToSave,
        openSaveModal,
        closeSaveModal,
        selectedCity,
        setSelectedCity,
        userCoords,
        setUserCoords,
        asrMethod,
        setAsrMethod,
        useGpsLocation,
        setUseGpsLocation,
        requestGpsLocation,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
