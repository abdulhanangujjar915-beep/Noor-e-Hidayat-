export type QuizCategory = 'all' | 'quran' | 'hadith' | 'seerah' | 'prophets' | 'fiqh';

export interface QuizQuestion {
  id: string;
  category: Exclude<QuizCategory, 'all'>;
  questionUrdu: string;
  questionEn: string;
  optionsUrdu: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationUrdu: string;
  explanationEn: string;
  reference: string;
}

export const QUIZ_CATEGORIES: { id: QuizCategory; labelUrdu: string; labelEn: string }[] = [
  { id: 'all', labelUrdu: 'تمام موضوعات', labelEn: 'All Topics' },
  { id: 'quran', labelUrdu: 'قرآنِ مجید', labelEn: 'Holy Quran' },
  { id: 'hadith', labelUrdu: 'احادیث و سنت', labelEn: 'Hadith & Sunnah' },
  { id: 'seerah', labelUrdu: 'سیرت النبی ﷺ', labelEn: 'Seerah' },
  { id: 'prophets', labelUrdu: 'انبیاء و تاریخ', labelEn: 'Prophets & History' },
  { id: 'fiqh', labelUrdu: 'نماز و عبادات', labelEn: 'Worship & Fiqh' }
];

export const ISLAMIC_QUIZ_QUESTIONS: QuizQuestion[] = [
  // QURAN
  {
    id: 'q1',
    category: 'quran',
    questionUrdu: 'قرآن مجید کی سب سے پہلی نازل ہونے والی وحی کس سورت کی ابتدائی آیات تھیں؟',
    questionEn: 'Which Surah contains the very first verses revealed in the Holy Quran?',
    optionsUrdu: ['سورۃ الفاتحہ', 'سورۃ العلق', 'سورۃ المزمل', 'سورۃ البقرہ'],
    optionsEn: ['Surah Al-Fatihah', 'Surah Al-Alaq', 'Surah Al-Muzzammil', 'Surah Al-Baqarah'],
    correctIndex: 1,
    explanationUrdu: 'غارِ حرا میں سب سے پہلی وحی سورۃ العلق کی ابتدائی پانچ آیات (اقْرَأْ بِاسْمِ رَبِّكَ) نازل ہوئیں۔',
    explanationEn: 'The first five verses of Surah Al-Alaq ("Read in the name of your Lord") were revealed in Cave Hira.',
    reference: 'صحیح بخاری: حدیث 3'
  },
  {
    id: 'q2',
    category: 'quran',
    questionUrdu: 'قرآن مجید کی کس سورت کو "عروس القرآن" (قرآن کی دلہن) یا "قلبِ قرآن" کہا جاتا ہے؟',
    questionEn: 'Which Surah is famously referred to in Hadith as the "Heart of the Quran"?',
    optionsUrdu: ['سورۃ الملک', 'سورۃ یٰسین', 'سورۃ الرحمٰن', 'سورۃ الکہف'],
    optionsEn: ['Surah Al-Mulk', 'Surah Yasin', 'Surah Ar-Rahman', 'Surah Al-Kahf'],
    correctIndex: 1,
    explanationUrdu: 'سنن ترمذی کی روایت میں سورۃ یٰسین کو قرآن کا دل (قلبِ قرآن) قرار دیا گیا ہے، جبکہ سورۃ الرحمٰن کو زینتِ قرآن کہا جاتا ہے۔',
    explanationEn: 'Surah Yasin is described as the heart of the Quran in classical Hadith compilations (Jami at-Tirmidhi 2887).',
    reference: 'جامع ترمذی: 2887'
  },
  {
    id: 'q3',
    category: 'quran',
    questionUrdu: 'قرآن پاک کی کون سی سورت بسم اللہ کے بغیر شروع ہوتی ہے؟',
    questionEn: 'Which Surah of the Holy Quran begins without Bismillah?',
    optionsUrdu: ['سورۃ الانفال', 'سورۃ التوبہ', 'سورۃ النمل', 'سورۃ محمد'],
    optionsEn: ['Surah Al-Anfal', 'Surah At-Tawbah', 'Surah An-Naml', 'Surah Muhammad'],
    correctIndex: 1,
    explanationUrdu: 'سورۃ التوبہ کے آغاز میں بسم اللہ نہیں ہے، جبکہ سورۃ النمل میں دو مرتبہ بسم اللہ آئی ہے۔',
    explanationEn: 'Surah At-Tawbah does not begin with Bismillah, while Surah An-Naml contains Bismillah twice.',
    reference: 'القرآن: سورۃ التوبہ (9)'
  },
  {
    id: 'q4',
    category: 'quran',
    questionUrdu: 'قرآن مجید میں کل کتنی سورتیں ہیں؟',
    questionEn: 'How many total Surahs are there in the Holy Quran?',
    optionsUrdu: ['110 سورتیں', '112 سورتیں', '114 سورتیں', '120 سورتیں'],
    optionsEn: ['110 Surahs', '112 Surahs', '114 Surahs', '120 Surahs'],
    correctIndex: 2,
    explanationUrdu: 'قرآن مجید میں کل 114 سورتیں اور 30 پارے ہیں، جن کا آغاز سورۃ الفاتحہ اور اختتام سورۃ الناس پر ہوتا ہے۔',
    explanationEn: 'The Holy Quran consists of 114 Surahs across 30 Juz, starting with Al-Fatihah and ending with An-Nas.',
    reference: 'مصحفِ عثمانی'
  },
  {
    id: 'q5',
    category: 'quran',
    questionUrdu: 'قرآن مجید کی سب سے طویل سورت کون سی ہے؟',
    questionEn: 'Which is the longest Surah in the Holy Quran?',
    optionsUrdu: ['سورۃ آل عمران', 'سورۃ النساء', 'سورۃ البقرہ', 'سورۃ الاعراف'],
    optionsEn: ['Surah Aal-e-Imran', 'Surah An-Nisa', 'Surah Al-Baqarah', 'Surah Al-A\'raf'],
    correctIndex: 2,
    explanationUrdu: 'سورۃ البقرہ قرآن پاک کی سب سے طویل سورت ہے جس میں 286 آیات ہیں۔',
    explanationEn: 'Surah Al-Baqarah is the longest Surah in the Quran, containing 286 verses.',
    reference: 'القرآن: سورۃ البقرہ (2)'
  },
  {
    id: 'q6',
    category: 'quran',
    questionUrdu: 'آیت الکرسی قرآن پاک کی کس سورت میں واقع ہے؟',
    questionEn: 'In which Surah is Ayat-ul-Kursi located?',
    optionsUrdu: ['سورۃ البقرہ (آیت 255)', 'سورۃ آل عمران (آیت 18)', 'سورۃ الحشر (آیت 22)', 'سورۃ النور (آیت 35)'],
    optionsEn: ['Surah Al-Baqarah (Verse 255)', 'Surah Aal-e-Imran (Verse 18)', 'Surah Al-Hashr (Verse 22)', 'Surah An-Nur (Verse 35)'],
    correctIndex: 0,
    explanationUrdu: 'آیت الکرسی سورۃ البقرہ کی 255 ویں آیت ہے اور صحیح مسلم کے مطابق قرآن کی سب سے عظیم آیت ہے۔',
    explanationEn: 'Ayat-ul-Kursi is verse 255 of Surah Al-Baqarah and is cited in Sahih Muslim as the greatest verse of the Quran.',
    reference: 'صحیح مسلم: 810'
  },
  {
    id: 'q7',
    category: 'quran',
    questionUrdu: 'کس سورت کو قرآن مجید کا ایک تہائی (1/3) قرار دیا گیا ہے؟',
    questionEn: 'Which Surah is equal in reward to one-third (1/3) of the Quran?',
    optionsUrdu: ['سورۃ الفلق', 'سورۃ الاخلاص', 'سورۃ الکوثر', 'سورۃ النصر'],
    optionsEn: ['Surah Al-Falaq', 'Surah Al-Ikhlas', 'Surah Al-Kawthar', 'Surah An-Nasr'],
    correctIndex: 1,
    explanationUrdu: 'صحیح بخاری و مسلم میں نبی کریم ﷺ نے فرمایا کہ "قُلْ هُوَ اللَّهُ أَحَدٌ" (سورۃ الاخلاص) ایک تہائی قرآن کے برابر ہے۔',
    explanationEn: 'Prophet Muhammad ﷺ stated in Sahih al-Bukhari & Muslim that Surah Al-Ikhlas equals one-third of the Quran.',
    reference: 'صحیح بخاری: 5013'
  },

  // HADITH & SUNNAH
  {
    id: 'h1',
    category: 'hadith',
    questionUrdu: 'صحیح بخاری کی سب سے پہلی حدیث کس موضوع پر ہے؟',
    questionEn: 'What is the subject of the very first Hadith in Sahih al-Bukhari?',
    optionsUrdu: ['اعمال کا دارومدار نیتوں پر ہے', 'صفائی نصف ایمان ہے', 'مسلمان وہ ہے جس کی زبان سے دوسرے محفوظ رہیں', 'اسلام پانچ ستونوں پر قائم ہے'],
    optionsEn: ['Actions are judged by intentions', 'Cleanliness is half of faith', 'A Muslim is one from whose tongue others are safe', 'Islam is built on five pillars'],
    correctIndex: 0,
    explanationUrdu: 'امام بخاریؒ نے اپنی کتاب کا آغاز "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ" (اعمال کا دارومدار نیتوں پر ہے) سے فرمایا۔',
    explanationEn: 'Imam al-Bukhari opened Sahih al-Bukhari with the Hadith: "Verily actions are judged only by intentions."',
    reference: 'صحیح بخاری: حدیث 1'
  },
  {
    id: 'h2',
    category: 'hadith',
    questionUrdu: 'حدیثِ نبوی ﷺ کے مطابق دینِ اسلام میں "الطُّهُورُ شَطْرُ الْإِيمَانِ" کا کیا مطلب ہے؟',
    questionEn: 'According to Sahih Muslim, what completes "Half of Faith" (Shatr al-Iman)?',
    optionsUrdu: ['روزہ رکھنا', 'پاکیزگی و طہارت', 'زکوٰۃ ادا کرنا', 'سفرِ حج'],
    optionsEn: ['Fasting', 'Purification / Cleanliness (Tuhur)', 'Paying Zakat', 'Journey of Hajj'],
    correctIndex: 1,
    explanationUrdu: 'صحیح مسلم (حدیث 223) میں آپ ﷺ نے فرمایا: "پاکیزگی آدھا ایمان ہے اور الحمد للہ میزان کو بھر دیتا ہے۔"',
    explanationEn: 'In Sahih Muslim (223), the Prophet ﷺ said: "Purification is half of faith, and Alhamdulillah fills the scales."',
    reference: 'صحیح مسلم: 223'
  },
  {
    id: 'h3',
    category: 'hadith',
    questionUrdu: 'کون سی دو دعائیں / کلمات زبان پر ہلکے، میزان میں بھاری اور رحمٰن کو محبوب ہیں؟',
    questionEn: 'Which words are light on the tongue, heavy on the Scales, and beloved to Allah?',
    optionsUrdu: [
      'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
      'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ',
      'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
      'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ'
    ],
    optionsEn: [
      'SubhanAllahi wa bihamdihi, SubhanAllahil-Azim',
      'Astaghfirullahal-Azim',
      'HasbunAllahu wa ni\'mal Wakil',
      'Inna lillahi wa inna ilayhi raji\'un'
    ],
    correctIndex: 0,
    explanationUrdu: 'صحیح بخاری کی آخری حدیث کے مطابق یہ دونوں کلمات رحمٰن کو نہایت محبوب اور ترازو میں بہت وزنی ہیں۔',
    explanationEn: 'Mentioned in the final Hadith of Sahih al-Bukhari (7563): SubhanAllahi wa bihamdihi, SubhanAllahil-Azim.',
    reference: 'صحیح بخاری: 7563'
  },
  {
    id: 'h4',
    category: 'hadith',
    questionUrdu: 'نبی کریم ﷺ نے کس چیز کو "دین کا ستون" قرار دیا ہے؟',
    questionEn: 'What did Prophet Muhammad ﷺ call the "Pillar of the Religion"?',
    optionsUrdu: ['نماز', 'صدقہ', 'جہاد', 'مسواک'],
    optionsEn: ['Prayer (Salah)', 'Charity (Sadaqah)', 'Striving (Jihad)', 'Miswak'],
    correctIndex: 0,
    explanationUrdu: 'سنن ترمذی (2616) میں آپ ﷺ نے فرمایا کہ معاملے کی جڑ اسلام ہے اور اس کا ستون نماز ہے۔',
    explanationEn: 'In Jami at-Tirmidhi (2616), the Prophet ﷺ stated: "The head of the matter is Islam, and its pillar is the Salah."',
    reference: 'جامع ترمذی: 2616'
  },
  {
    id: 'h5',
    category: 'hadith',
    questionUrdu: 'کس صحابیؓ نے سب سے زیادہ احادیث روایت کیں؟',
    questionEn: 'Which Companion (RA) narrated the highest number of Hadiths?',
    optionsUrdu: ['حضرت ابوبکر صدیقؓ', 'حضرت عمر فاروقؓ', 'حضرت ابوہریرہؓ', 'حضرت عبداللہ بن عباسؓ'],
    optionsEn: ['Abu Bakr as-Siddiq (RA)', 'Umar ibn al-Khattab (RA)', 'Abu Hurairah (RA)', 'Abdullah ibn Abbas (RA)'],
    correctIndex: 2,
    explanationUrdu: 'حضرت ابوہریرہؓ نے 5,374 احادیث روایت فرمائیں اور وہ اصحابِ صفہ میں سے تھے جنہوں نے اپنی زندگی علمِ حدیث کے لیے وقف کر دی۔',
    explanationEn: 'Abu Hurairah (RA) narrated over 5,300 Hadiths after dedicating his time in Madinah to learning from the Prophet ﷺ.',
    reference: 'تاريخ التراث / طبقات المحدثين'
  },
  {
    id: 'h6',
    category: 'hadith',
    questionUrdu: 'نبی کریم ﷺ نے جنت کس کے قدموں تلے ہونے کی بشارت دی ہے؟',
    questionEn: 'Under whose feet did the Prophet ﷺ inform us Paradise lies?',
    optionsUrdu: ['استاد کے', 'والدہ (ماں) کے', 'بڑے بھائی کے', 'پڑوسی کے'],
    optionsEn: ['Teacher\'s feet', 'Mother\'s feet', 'Elder brother\'s feet', 'Neighbor\'s feet'],
    correctIndex: 1,
    explanationUrdu: 'سنن نسائی (3104) میں حضرت معاویہ بن جاہمہؓ کو آپ ﷺ نے فرمایا: "اپنی والدہ کی خدمت میں لگے رہو کیونکہ جنت ان کے قدموں کے پاس ہے۔"',
    explanationEn: 'In Sunan an-Nasa\'i (3104), the Prophet ﷺ told a companion seeking battle: "Stay with your mother, for Paradise is at her feet."',
    reference: 'سنن نسائی: 3104'
  },

  // SEERAH
  {
    id: 's1',
    category: 'seerah',
    questionUrdu: 'ہجرتِ مدینہ کے سفر میں غارِ ثور میں نبی کریم ﷺ کے رفیق کون تھے؟',
    questionEn: 'Who accompanied Prophet Muhammad ﷺ in the Cave of Thawr during the Hijrah?',
    optionsUrdu: ['حضرت علی بن ابی طالبؓ', 'حضرت ابوبکر صدیقؓ', 'حضرت عثمان غنیؓ', 'حضرت زید بن حارثہؓ'],
    optionsEn: ['Ali ibn Abi Talib (RA)', 'Abu Bakr as-Siddiq (RA)', 'Uthman ibn Affan (RA)', 'Zaid ibn Harithah (RA)'],
    correctIndex: 1,
    explanationUrdu: 'ہجرت کے وقت حضرت ابوبکر صدیقؓ غارِ ثور میں آپ ﷺ کے ساتھ تھے اور قرآن نے انہیں "ثَانِيَ اثْنَيْنِ" فرمایا۔',
    explanationEn: 'Abu Bakr as-Siddiq (RA) was the companion in Cave Thawr, mentioned in Surah At-Tawbah 9:40.',
    reference: 'سورۃ التوبہ: 40 • صحیح بخاری: 3653'
  },
  {
    id: 's2',
    category: 'seerah',
    questionUrdu: 'مدینہ منورہ میں پہنچ کر نبی کریم ﷺ نے سب سے پہلے کون سی مسجد تعمیر فرمائی؟',
    questionEn: 'Which was the first mosque built upon arriving at the outskirts of Madinah?',
    optionsUrdu: ['مسجد نبوی', 'مسجد قبلتین', 'مسجد قبا', 'مسجد جمعہ'],
    optionsEn: ['Masjid an-Nabawi', 'Masjid al-Qiblatayn', 'Masjid Quba', 'Masjid al-Jumu\'ah'],
    correctIndex: 2,
    explanationUrdu: 'قبا کے مقام پر آپ ﷺ نے مسجدِ قبا کی بنیاد رکھی، جسے قرآن میں تقویٰ پر قائم مسجد کہا گیا اور یہاں دو رکعت نفل عمرے کے برابر اجر رکھتے ہیں۔',
    explanationEn: 'Masjid Quba was the first mosque established by the Prophet ﷺ; praying two rak\'ahs there carries the reward of an Umrah.',
    reference: 'سنن ابن ماجہ: 1412'
  },
  {
    id: 's3',
    category: 'seerah',
    questionUrdu: 'نبی کریم ﷺ کی پہلی زوجہ مطہرہ کون تھیں جنہوں نے سب سے پہلے اسلام قبول کیا؟',
    questionEn: 'Who was the first wife of Prophet Muhammad ﷺ and the first person to accept Islam?',
    optionsUrdu: ['حضرت عائشہ صدیقہؓ', 'حضرت خدیجہ الکبریٰؓ', 'حضرت حفصہؓ', 'حضرت ام سلمہؓ'],
    optionsEn: ['Aishah bint Abi Bakr (RA)', 'Khadijah bint Khuwaylid (RA)', 'Hafsah bint Umar (RA)', 'Umm Salamah (RA)'],
    correctIndex: 1,
    explanationUrdu: 'ام المؤمنین حضرت خدیجہؓ نے پہلی وحی کے فوراً بعد آپ ﷺ کی تصدیق کی اور ہر مشکل وقت میں آپ کا ساتھ دیا۔',
    explanationEn: 'Khadijah bint Khuwaylid (RA) immediately believed in and comforted the Prophet ﷺ after the first revelation.',
    reference: 'صحیح بخاری: 3818'
  },
  {
    id: 's4',
    category: 'seerah',
    questionUrdu: 'غزوہ بدر کس ہجری سال اور کس مہینے میں پیش آیا؟',
    questionEn: 'In which Hijri year and month did the Battle of Badr take place?',
    optionsUrdu: ['2 ہجری، 17 رمضان', '3 ہجری، 7 شوال', '5 ہجری، ذوالقعدہ', '8 ہجری، 20 رمضان'],
    optionsEn: ['2 AH, 17 Ramadan', '3 AH, 7 Shawwal', '5 AH, Dhu al-Qi\'dah', '8 AH, 20 Ramadan'],
    correctIndex: 0,
    explanationUrdu: 'غزوہ بدر کبریٰ 17 رمضان 2 ہجری کو پیش آیا جس میں 313 صحابہ کرامؓ شریک تھے۔',
    explanationEn: 'The Battle of Badr took place on 17 Ramadan, 2 AH with 313 Companions.',
    reference: 'الرحیق المختوم • صحیح بخاری: 3955'
  },
  {
    id: 's5',
    category: 'seerah',
    questionUrdu: 'صلح حدیبیہ کس سال میں طے پائی جسے قرآن نے "فتح مبین" قرار دیا؟',
    questionEn: 'In which year did the Treaty of Hudaybiyyah occur, called a "Clear Victory" in Surah Al-Fath?',
    optionsUrdu: ['4 ہجری', '6 ہجری', '7 ہجری', '9 ہجری'],
    optionsEn: ['4 AH', '6 AH', '7 AH', '9 AH'],
    correctIndex: 1,
    explanationUrdu: 'صلح حدیبیہ ذوالقعدہ 6 ہجری میں ہوئی، جس کے بعد اسلام تیزی سے پورے جزیرۃ العرب میں پھیلا۔',
    explanationEn: 'The Treaty of Hudaybiyyah took place in 6 AH and opened the doors for widespread peaceful growth of Islam.',
    reference: 'سورۃ الفتح: 1 • صحیح بخاری: 2731'
  },
  {
    id: 's6',
    category: 'seerah',
    questionUrdu: 'فتح مکہ کس تاریخ کو ہوئی جب آپ ﷺ نے عام معافی کا اعلان فرمایا؟',
    questionEn: 'When did the Conquest of Makkah (Fath Makkah) take place?',
    optionsUrdu: ['رمضان 6 ہجری', 'رمضان 8 ہجری', 'شوال 9 ہجری', 'ذوالحجہ 10 ہجری'],
    optionsEn: ['Ramadan 6 AH', 'Ramadan 8 AH', 'Shawwal 9 AH', 'Dhu al-Hijjah 10 AH'],
    correctIndex: 1,
    explanationUrdu: 'رمضان 8 ہجری میں بغیر خونریزی کے مکہ مکرمہ فتح ہوا اور آپ ﷺ نے بیت اللہ کو بتوں سے پاک فرمایا۔',
    explanationEn: 'In Ramadan 8 AH, Makkah was opened peacefully and the Ka\'bah was purified of idols.',
    reference: 'صحیح بخاری: 4280'
  },

  // PROPHETS & HISTORY
  {
    id: 'p1',
    category: 'prophets',
    questionUrdu: 'کس نبیؑ کو قرآن مجید میں "خلیل اللہ" (اللہ کا دوست) کا لقب عطا ہوا؟',
    questionEn: 'Which Prophet was honored with the title "Khalilullah" (Friend of Allah)?',
    optionsUrdu: ['حضرت موسیٰؑ', 'حضرت ابراہیمؑ', 'حضرت عیسیٰؑ', 'حضرت نوحؑ'],
    optionsEn: ['Prophet Musa (AS)', 'Prophet Ibrahim (AS)', 'Prophet Isa (AS)', 'Prophet Nuh (AS)'],
    correctIndex: 1,
    explanationUrdu: 'سورۃ النساء آیت 125 میں اللہ تعالیٰ نے فرمایا: "وَاتَّخَذَ اللَّهُ إِبْرَاهِيمَ خَلِيلًا"۔',
    explanationEn: 'Surah An-Nisa (4:125) explicitly states that Allah took Ibrahim (AS) as an intimate friend (Khalil).',
    reference: 'سورۃ النساء: 125'
  },
  {
    id: 'p2',
    category: 'prophets',
    questionUrdu: 'کس نبیؑ کا نام قرآن مجید میں سب سے زیادہ مرتبہ (136 بار) آیا ہے؟',
    questionEn: 'Which Prophet\'s name is mentioned the most times (136 times) in the Holy Quran?',
    optionsUrdu: ['حضرت ابراہیمؑ', 'حضرت یوسفؑ', 'حضرت موسیٰؑ', 'حضرت عیسیٰؑ'],
    optionsEn: ['Prophet Ibrahim (AS)', 'Prophet Yusuf (AS)', 'Prophet Musa (AS)', 'Prophet Isa (AS)'],
    correctIndex: 2,
    explanationUrdu: 'قرآن پاک میں سب سے زیادہ تذکرہ حضرت موسیٰؑ کا آیا ہے، جن کا اسمِ گرامی 136 مرتبہ مذکور ہے۔',
    explanationEn: 'Prophet Musa (AS) is mentioned by name 136 times across numerous Surahs of the Quran.',
    reference: 'تفسیر و احصاء قرآنی'
  },
  {
    id: 'p3',
    category: 'prophets',
    questionUrdu: 'کون سے دو انبیاءؑ نے خانہ کعبہ کی بنیادیں بلند کر کے اس کی تعمیر فرمائی؟',
    questionEn: 'Which two Prophets raised the foundations and built the Ka\'bah together?',
    optionsUrdu: ['حضرت آدمؑ اور حضرت شیثؑ', 'حضرت ابراہیمؑ اور حضرت اسماعیلؑ', 'حضرت داؤدؑ اور حضرت سلیمانؑ', 'حضرت موسیٰؑ اور حضرت ہارونؑ'],
    optionsEn: ['Adam & Sheeth (AS)', 'Ibrahim & Ismail (AS)', 'Dawud & Sulaiman (AS)', 'Musa & Harun (AS)'],
    correctIndex: 1,
    explanationUrdu: 'سورۃ البقرہ آیت 127 کے مطابق حضرت ابراہیمؑ اور حضرت اسماعیلؑ نے مل کر بیت اللہ کی بنیادیں اٹھائیں اور قبولیت کی دعا کی۔',
    explanationEn: 'In Surah Al-Baqarah (2:127), Prophet Ibrahim (AS) and his son Ismail (AS) raised the foundations of the House.',
    reference: 'سورۃ البقرہ: 127'
  },
  {
    id: 'p4',
    category: 'prophets',
    questionUrdu: 'کس نبیؑ کو مچھلی نے نگل لیا تھا اور انہوں نے تاریکیوں میں "لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ" پڑھا؟',
    questionEn: 'Which Prophet made the famous Dua from inside the belly of the whale?',
    optionsUrdu: ['حضرت ایوبؑ', 'حضرت یونسؑ', 'حضرت ذکریاؑ', 'حضرت الیاسؑ'],
    optionsEn: ['Prophet Ayyub (AS)', 'Prophet Yunus (AS)', 'Prophet Zakariyya (AS)', 'Prophet Ilyas (AS)'],
    correctIndex: 1,
    explanationUrdu: 'حضرت یونسؑ (ذوالنون) کی یہ دعا قبول ہوئی اور حدیث کے مطابق جو مسلمان بھی اس دعا کے ساتھ پکارے اللہ اس کی دعا قبول فرماتا ہے۔',
    explanationEn: 'Prophet Yunus (AS) called out with this Tasbih in Surah Al-Anbiya (21:87) and Allah rescued him.',
    reference: 'سورۃ الانبیاء: 87 • جامع ترمذی: 3505'
  },
  {
    id: 'p5',
    category: 'prophets',
    questionUrdu: 'قرآن پاک میں کس سورت میں ایک ہی سلسلے میں 119 آیات میں حضرت یوسفؑ کا مکمل قصہ بیان ہوا ہے؟',
    questionEn: 'Which Surah narrates the complete life story of Prophet Yusuf (AS) in one continuous sequence?',
    optionsUrdu: ['سورۃ القصص', 'سورۃ یوسف', 'سورۃ طٰہٰ', 'سورۃ مریم'],
    optionsEn: ['Surah Al-Qasas', 'Surah Yusuf', 'Surah Ta-Ha', 'Surah Maryam'],
    correctIndex: 1,
    explanationUrdu: 'سورۃ یوسف کو قرآن میں "أَحْسَنَ الْقَصَصِ" (بہترین قصہ) کہا گیا ہے جو صبر و عفو کی روشن مثال ہے۔',
    explanationEn: 'Surah Yusuf (Chapter 12) narrates his complete story and is described in the Quran as "the best of stories."',
    reference: 'سورۃ یوسف: 3'
  },
  {
    id: 'p6',
    category: 'prophets',
    questionUrdu: 'اسلامی تقویم (ہجری سن) کا باقاعدہ آغاز کس خلیفہِ راشد کے دور میں ہوا؟',
    questionEn: 'Under which rightly-guided Caliph was the Hijri calendar officially established?',
    optionsUrdu: ['حضرت ابوبکر صدیقؓ', 'حضرت عمر فاروقؓ', 'حضرت عثمان غنیؓ', 'حضرت علی المرتضیٰؓ'],
    optionsEn: ['Abu Bakr (RA)', 'Umar ibn al-Khattab (RA)', 'Uthman ibn Affan (RA)', 'Ali ibn Abi Talib (RA)'],
    correctIndex: 1,
    explanationUrdu: 'خلیفہ دوم سیدنا عمر فاروقؓ نے صحابہؓ کے مشورے سے ہجرتِ مدینہ کے سال سے ہجری تقویم اور یکم محرم سے سال کے آغاز کا فیصلہ فرمایا۔',
    explanationEn: 'Caliph Umar ibn al-Khattab (RA), in consultation with the Companions, initiated the Hijri calendar starting from the year of Hijrah.',
    reference: 'البدایہ والنہایہ / تاریخ طبری'
  },

  // FIQH & WORSHIP
  {
    id: 'f1',
    category: 'fiqh',
    questionUrdu: 'سونے، چاندی اور نقدی پر سال گزرنے کے بعد زکوٰۃ کی شرح کتنے فیصد فرض ہے؟',
    questionEn: 'What percentage is obligatory to pay as Zakat on eligible wealth held for one lunar year?',
    optionsUrdu: ['1.5 فیصد', '2.5 فیصد (چالیسواں حصہ)', '5 فیصد', '10 فیصد'],
    optionsEn: ['1.5%', '2.5% (1/40th)', '5%', '10%'],
    correctIndex: 1,
    explanationUrdu: 'نقدی، سونے چاندی اور مالِ تجارت پر نصاب پورا ہونے اور ایک قمری سال گزرنے پر 2.5 فیصد (ربع عشر / چالیسواں حصہ) زکوٰۃ فرض ہے۔',
    explanationEn: 'The prescribed rate of Zakat on savings, gold, silver, and trade goods meeting Nisab for one lunar year is 2.5%.',
    reference: 'صحیح بخاری: 1454'
  },
  {
    id: 'f2',
    category: 'fiqh',
    questionUrdu: 'چاندی کا شرعی نصاب کتنے تولہ یا گرام کے برابر ہوتا ہے؟',
    questionEn: 'What is the Shar\'i Nisab threshold for silver in grams (approx.)?',
    optionsUrdu: ['87.48 گرام', '312.5 گرام', '612.36 گرام (52.5 تولہ)', '1000 گرام'],
    optionsEn: ['87.48 grams', '312.5 grams', '612.36 grams (52.5 tolas)', '1000 grams'],
    correctIndex: 2,
    explanationUrdu: 'حدیث میں 200 درہم چاندی نصاب ہے، جو جدید وزن میں 612.36 گرام (ساڑھے باون تولہ) اور سونا 87.48 گرام (ساڑھے سات تولہ) ہے۔',
    explanationEn: '200 dirhams of silver equals approximately 612.36 grams (52.5 tolas), while gold Nisab is 87.48 grams.',
    reference: 'صحیح بخاری: 1447'
  },
  {
    id: 'f3',
    category: 'fiqh',
    questionUrdu: 'وضو کے کتنے فرائض قرآن مجید (سورۃ المائدہ: 6) میں بیان کیے گئے ہیں؟',
    questionEn: 'How many obligatory (Fard) acts of Wudu are explicitly mentioned in Surah Al-Ma\'idah (5:6)?',
    optionsUrdu: ['3 فرائض', '4 فرائض', '6 فرائض', '7 فرائض'],
    optionsEn: ['3 Fard acts', '4 Fard acts', '6 Fard acts', '7 Fard acts'],
    correctIndex: 1,
    explanationUrdu: 'قرآن میں وضو کے چار بنیادی فرائض ہیں: پورا چہرہ دھونا، کہنیوں سمیت دونوں ہاتھ دھونا، سر کا مسح کرنا، اور ٹخنوں سمیت دونوں پاؤں دھونا۔',
    explanationEn: 'Surah Al-Ma\'idah 5:6 specifies four acts: washing the face, washing arms to elbows, wiping the head, and washing feet to ankles.',
    reference: 'سورۃ المائدہ: 6'
  },
  {
    id: 'f4',
    category: 'fiqh',
    questionUrdu: 'نمازِ جنازہ کی حیثیت شریعت میں کیا ہے؟',
    questionEn: 'What is the Islamic legal ruling on the Funeral Prayer (Salat al-Janazah)?',
    optionsUrdu: ['سنتِ مؤکدہ', 'فرضِ عین', 'فرضِ کفایہ', 'مستحب'],
    optionsEn: ['Sunnah Mu\'akkadah', 'Fard al-Ayn', 'Fard al-Kifayah', 'Mustahabb'],
    correctIndex: 2,
    explanationUrdu: 'نمازِ جنازہ فرضِ کفایہ ہے یعنی اگر محلے یا بستی کے کچھ مسلمان ادا کر دیں تو سب کی طرف سے فرض ادا ہو جاتا ہے، ورنہ سب گنہگار ہوں گے۔',
    explanationEn: 'Salat al-Janazah is Fard al-Kifayah (communal obligation): if a sufficient number perform it, the duty is lifted from others.',
    reference: 'فقہ السنہ / صحیح مسلم: 945'
  },
  {
    id: 'f5',
    category: 'fiqh',
    questionUrdu: 'رمضان کے بعد شوال کے کتنے نفلی روزے رکھنے سے پورے سال کے روزوں کا ثواب ملتا ہے؟',
    questionEn: 'Fasting how many days in Shawwal after Ramadan equals the reward of fasting the whole year?',
    optionsUrdu: ['3 روزے', '6 روزے', '10 روزے', '15 روزے'],
    optionsEn: ['3 days', '6 days', '10 days', '15 days'],
    correctIndex: 1,
    explanationUrdu: 'صحیح مسلم (حدیث 1164) کے مطابق جو رمضان کے روزے رکھے پھر شوال کے 6 روزے رکھے، تو اسے پورے سال کے روزوں کا اجر ملتا ہے۔',
    explanationEn: 'Sahih Muslim (1164): "Whoever fasts Ramadan and follows it with six days of Shawwal, it is as if he fasted the entire year."',
    reference: 'صحیح مسلم: 1164'
  },
  {
    id: 'f6',
    category: 'fiqh',
    questionUrdu: 'پانی دستیاب نہ ہونے یا بیماری کی صورت میں مٹی یا پاک پتھر سے پاکی حاصل کرنے کو کیا کہتے ہیں؟',
    questionEn: 'What is the dry purification performed with clean earth when water is unavailable or harmful?',
    optionsUrdu: ['غسل', 'مسح', 'تیمم', 'استنجاء'],
    optionsEn: ['Ghusl', 'Masah', 'Tayammum', 'Istinja'],
    correctIndex: 2,
    explanationUrdu: 'پانی نہ ملنے یا استعمال پر قدرت نہ ہونے پر پاک مٹی سے تیمم کرنا شریعت کی آسان رخصت ہے۔',
    explanationEn: 'Tayammum is dry purification using clean earth, granted as a mercy in Surah Al-Ma\'idah 5:6.',
    reference: 'سورۃ المائدہ: 6'
  }
];
