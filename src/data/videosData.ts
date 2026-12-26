export type VideoCategory = 'all' | 'seerah' | 'tafsir' | 'education' | 'lectures';

export interface IslamicVideoSeries {
  id: string;
  category: Exclude<VideoCategory, 'all'>;
  titleUrdu: string;
  titleEn: string;
  speakerUrdu: string;
  speakerEn: string;
  languageTag: string;
  episodesInfo: string;
  descriptionUrdu: string;
  descriptionEn: string;
  embedUrl: string;
  externalUrl: string;
  keyTakeawaysUrdu: string[];
  keyTakeawaysEn: string[];
}

export const ISLAMIC_VIDEO_SERIES: IslamicVideoSeries[] = [
  {
    id: 'yasir-qadhi-seerah',
    category: 'seerah',
    titleUrdu: 'سیرتِ نبی کریم ﷺ (مکمل علمی لیکچر سیریز)',
    titleEn: 'Seerah of Prophet Muhammad ﷺ (Complete Series)',
    speakerUrdu: 'ڈاکٹر یاسر قاضی',
    speakerEn: 'Dr. Yasir Qadhi',
    languageTag: 'English • 100+ Lectures',
    episodesInfo: '104 Episodes Playlist',
    descriptionUrdu: 'عرب کی قبل از اسلام تاریخ، ولادتِ نبوی ﷺ، مکی و مدنی دور، غزوات اور وصال تک سیرتِ طیبہ کا نہایت مفصل اور مستند مطالعہ۔',
    descriptionEn: 'Comprehensive academic & spiritual walkthrough of pre-Islamic Arabia, Makkah & Madinah eras, battles, and lessons from the Prophet\'s ﷺ life.',
    embedUrl: 'https://www.youtube-nocookie.com/embed/videoseries?list=PLAEA99D24CA2F9A8F',
    externalUrl: 'https://www.youtube.com/playlist?list=PLAEA99D24CA2F9A8F',
    keyTakeawaysUrdu: [
      'نبوت سے قبل "الصادق الامین" کے اخلاقی مقام کا تفصیلی جائزہ۔',
      'صبر، استقامت اور ہجرتِ مدینہ کی حکمتیں اور میثاقِ مدینہ۔',
      'فتح مکہ کے موقع پر عام معافی اور عالمگیر رحمت کا عملی نمونہ۔'
    ],
    keyTakeawaysEn: [
      'Moral integrity of the Prophet ﷺ before Prophethood (Al-Sadiq Al-Amin).',
      'Strategic wisdom of Hijrah, Masjid an-Nabawi, and brotherhood in Madinah.',
      'Universal mercy demonstrated during the peaceful Conquest of Makkah.'
    ]
  },
  {
    id: 'bayan-ul-quran-urdu',
    category: 'tafsir',
    titleUrdu: 'بیان القرآن — مکمل اردو درسِ قرآن و تفسیر',
    titleEn: 'Bayan-ul-Quran — Complete Urdu Quran Tafseer',
    speakerUrdu: 'ڈاکٹر اسرار احمدؒ',
    speakerEn: 'Dr. Israr Ahmed (RH)',
    languageTag: 'Urdu • Video/Audio Archive',
    episodesInfo: 'Complete 30 Juz Series',
    descriptionUrdu: 'قرآن مجید کے نظم، سورتوں کے باہمی ربط، اردو ترجمہ اور عصری تقاضوں کی روشنی میں پُراثر اور فکر انگیز درسِ قرآن۔',
    descriptionEn: 'Profound Urdu Quranic commentary highlighting Surah coherence, spiritual depth, and practical application of divine guidance.',
    embedUrl: 'https://archive.org/embed/BAYANULQURAN_201608',
    externalUrl: 'https://archive.org/details/BAYANULQURAN_201608',
    keyTakeawaysUrdu: [
      'ہر سورت کا مرکزی مضمون اور آیات کا باہمی نظم و ربط۔',
      'اسلام کے انفرادی و اجتماعی نظام کی قرآنی بصیرت۔',
      'آسان اور عام فہم اردو زبان میں دل نشین اندازِ بیان۔'
    ],
    keyTakeawaysEn: [
      'Central theme and structural coherence across Surahs of the Quran.',
      'Individual spirituality alongside Quranic guidance for society.',
      'Delivered in clear, deeply moving Urdu scholarship.'
    ]
  },
  {
    id: 'mufti-menk-prophets',
    category: 'education',
    titleUrdu: 'قصص الانبیاءؑ (انبیاء کرام کی حیات و اسباق)',
    titleEn: 'Stories of the Prophets (Educational Series)',
    speakerUrdu: 'مفتی اسماعیل مینک',
    speakerEn: 'Mufti Ismail Menk',
    languageTag: 'English • 29 Episodes',
    episodesInfo: '29 Episodes Playlist',
    descriptionUrdu: 'حضرت آدمؑ سے لے کر حضرت عیسیٰؑ اور خاتم النبیین ﷺ تک تمام انبیاء کرامؑ کے قرآنی واقعات اور بچوں و بڑوں کے لیے عملی اسباق۔',
    descriptionEn: 'Authentic Quranic narratives of the Prophets from Adam (AS) to Isa (AS) with timeless lessons for youth and families.',
    embedUrl: 'https://www.youtube-nocookie.com/embed/videoseries?list=PL9821CA747E7E0674',
    externalUrl: 'https://www.youtube.com/playlist?list=PL9821CA747E7E0674',
    keyTakeawaysUrdu: [
      'حضرت ابراہیمؑ کا توکل اور حضرت یوسفؑ کا صبر و عفو۔',
      'حضرت موسیٰؑ کی استقامت اور حضرت ایوبؑ کی شکر گزاری۔',
      'انبیاء کرام کی دعوتِ توحید کا مشترکہ پیغام۔'
    ],
    keyTakeawaysEn: [
      'Reliance on Allah through the trials of Ibrahim (AS) and Yusuf (AS).',
      'Patience of Ayyub (AS) and courage of Musa (AS) in facing tyranny.',
      'Unified call of every Prophet to worship Allah alone.'
    ]
  },
  {
    id: 'seerat-un-nabi-urdu-series',
    category: 'lectures',
    titleUrdu: 'سیرت النبی ﷺ (اردو مستند بیانات سیریز)',
    titleEn: 'Seerat-un-Nabi ﷺ (Urdu Lecture Collection)',
    speakerUrdu: 'مستند اردو علماء و مقررین',
    speakerEn: 'Urdu Seerah Lectures',
    languageTag: 'Urdu • Complete Series',
    episodesInfo: 'Full Urdu Collection',
    descriptionUrdu: 'آپ ﷺ کے شمائل، عبادت، گھریلو زندگی، عفو و درگزر اور صحابہ کرامؓ کی تربیت پر مشتمل ایمان افروز اردو بیانات۔',
    descriptionEn: 'Heart-touching Urdu lectures examining the noble character, family life, humility, and teachings of the Messenger of Allah ﷺ.',
    embedUrl: 'https://archive.org/embed/Seerat-un-nabi-seerah-urdu-mp3-audio',
    externalUrl: 'https://archive.org/details/Seerat-un-nabi-seerah-urdu-mp3-audio',
    keyTakeawaysUrdu: [
      'رسول اللہ ﷺ کا اخلاقِ حسنہ اور گھر والوں کے ساتھ رحمدلانہ برتاؤ۔',
      'دعوتِ دین میں حکمت، نرمی اور صبر کا عملی اسوہ۔',
      'خطبہ حجۃ الوداع کے عالمگیر انسانی حقوق اور پیغام۔'
    ],
    keyTakeawaysEn: [
      'Noble character and gentle mercy toward family, youth, and neighbors.',
      'Wisdom and patience in calling others toward truth.',
      'Universal values proclaimed in the Farewell Sermon.'
    ]
  }
];
