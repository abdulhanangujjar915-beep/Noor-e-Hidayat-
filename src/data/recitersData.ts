import { Reciter } from '../types';

export interface IslamicReciter extends Reciter {
  landmarkUrdu: string;
  landmarkEn: string;
  emblemIcon: string;
}

export const RECITERS_LIST: IslamicReciter[] = [
  {
    id: 'muaiqly',
    name: 'Maher Al-Muaiqly',
    nameArabic: 'ماهر بن حمد المعيقلي',
    nameUrdu: 'ماہر المعیقلی (امام کعبہ)',
    country: 'Saudi Arabia',
    style: 'Imam of Masjid Al-Haram, Makkah',
    avatar: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=300&q=80', // Holy Kaaba
    landmarkUrdu: 'مسجد الحرام، مکہ مکرمہ',
    landmarkEn: 'Masjid al-Haram, Makkah',
    emblemIcon: 'Kaaba',
    serverSubfolder: 'Maher_AlMuaiqly_64kbps',
  },
  {
    id: 'sudais',
    name: 'Abdul Rahman Al-Sudais',
    nameArabic: 'عبد الرحمن السديس',
    nameUrdu: 'عبد الرحمن السدیس (امام حرم)',
    country: 'Saudi Arabia',
    style: 'Chief Imam of Masjid al-Haram',
    avatar: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=300&q=80', // Grand Mosque of Makkah
    landmarkUrdu: 'مسجد الحرام، مکہ مکرمہ',
    landmarkEn: 'Grand Mosque of Makkah',
    emblemIcon: 'Kaaba',
    serverSubfolder: 'Abdurrahmaan_As-Sudais_192kbps',
  },
  {
    id: 'alafasy',
    name: 'Mishary Rashid Alafasy',
    nameArabic: 'مشاري بن راشد العفاسي',
    nameUrdu: 'میشاری راشد العفاسی',
    country: 'Kuwait',
    style: 'Murattal - Melodic & Clear',
    avatar: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=300&q=80', // Holy Quran on wooden Rehal
    landmarkUrdu: 'قرآن مجید و رحل',
    landmarkEn: 'The Holy Quran',
    emblemIcon: 'Quran',
    serverSubfolder: 'Alafasy_128kbps',
  },
  {
    id: 'abdulbasit',
    name: 'Abdul Basit Abdul Samad',
    nameArabic: 'عبد الباسط عبد الصمد',
    nameUrdu: 'عبد الباسط عبد الصمد',
    country: 'Egypt',
    style: 'Murattal - Golden Voice of Egypt',
    avatar: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=300&q=80', // Classic Islamic Dome & Architecture
    landmarkUrdu: 'جامع الازہر، قاہرہ',
    landmarkEn: 'Historic Islamic Architecture',
    emblemIcon: 'Mosque',
    serverSubfolder: 'Abdul_Basit_Murattal_192kbps',
  },
  {
    id: 'ghamdi',
    name: 'Saad Al-Ghamdi',
    nameArabic: 'سعد بن سعيد الغامدي',
    nameUrdu: 'سعد الغامدی',
    country: 'Saudi Arabia',
    style: 'Heartfelt & Rhythmic',
    avatar: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=300&q=80', // Masjid an-Nabawi Madinah
    landmarkUrdu: 'مسجد نبوی، مدینہ منورہ',
    landmarkEn: 'Masjid an-Nabawi, Madinah',
    emblemIcon: 'Minaret',
    serverSubfolder: 'Ghamadi_40kbps',
  },
  {
    id: 'husary',
    name: 'Mahmoud Khalil Al-Husary',
    nameArabic: 'محمود خليل الحصري',
    nameUrdu: 'محمود خلیل الحصری (معلم تجوید)',
    country: 'Egypt',
    style: 'Pristine Classical Tajweed',
    avatar: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=300&q=80', // Islamic Calligraphy & Illumination
    landmarkUrdu: 'فنِ خطاطی و تجوید',
    landmarkEn: 'Classical Tajweed & Calligraphy',
    emblemIcon: 'Calligraphy',
    serverSubfolder: 'Husary_128kbps',
  },
  {
    id: 'shatri',
    name: 'Abu Bakr Al-Shatri',
    nameArabic: 'أبو بكر الشاطري',
    nameUrdu: 'ابو بکر الشاطری',
    country: 'Saudi Arabia',
    style: 'Gentle & Meditative',
    avatar: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=300&q=80', // Serene Islamic Mosque Arches
    landmarkUrdu: 'محراب و منبر',
    landmarkEn: 'Mihrab & Islamic Arches',
    emblemIcon: 'Mosque',
    serverSubfolder: 'Abu_Bakr_Ash-Shaatree_128kbps',
  }
];

export function getAudioUrlForAyat(reciterSubfolder: string, surahNum: number, ayatNum: number): string {
  const surahStr = String(surahNum).padStart(3, '0');
  const ayatStr = String(ayatNum).padStart(3, '0');
  return `https://everyayah.com/data/${reciterSubfolder}/${surahStr}${ayatStr}.mp3`;
}
