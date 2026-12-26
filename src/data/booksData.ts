export type BookCategory = 'all' | 'tafsir' | 'hadith' | 'seerah' | 'duas';

export interface BookExcerptChapter {
  titleUrdu: string;
  titleEn: string;
  arabicQuote?: string;
  contentUrdu: string;
  contentEn: string;
}

export interface IslamicBookItem {
  id: string;
  category: Exclude<BookCategory, 'all'>;
  titleUrdu: string;
  titleEn: string;
  titleArabic: string;
  authorUrdu: string;
  authorEn: string;
  languageLabel: string;
  volumesOrPages: string;
  descriptionUrdu: string;
  descriptionEn: string;
  archiveUrl?: string;
  archiveEmbedUrl?: string;
  chapters: BookExcerptChapter[];
}

export const ISLAMIC_BOOKS: IslamicBookItem[] = [
  {
    id: 'tafsir-ibn-kathir',
    category: 'tafsir',
    titleUrdu: 'تفسیر ابنِ کثیر (مکمل اردو)',
    titleEn: 'Tafsir Ibn Kathir (Complete Urdu)',
    titleArabic: 'تفسير القرآن العظيم',
    authorUrdu: 'امام عمادالدین اسماعیل بن کثیرؒ',
    authorEn: 'Imam Ismail ibn Kathir (RH)',
    languageLabel: 'Urdu / Arabic',
    volumesOrPages: 'Complete Volumes',
    descriptionUrdu: 'قرآن کریم کی معتبر ترین تفسیر بالماثور، جس میں قرآن کی تفسیر قرآن، احادیثِ صحیحہ اور آثارِ صحابہؓ سے کی گئی ہے۔',
    descriptionEn: 'One of the most respected classical Quranic commentaries (Tafsir bil-Ma\'thur) explaining verses through Quran, Sahih Hadith, and statements of the Companions.',
    archiveUrl: 'https://archive.org/details/tafseeribnkaseerurducompletevolumes',
    archiveEmbedUrl: 'https://archive.org/embed/tafseeribnkaseerurducompletevolumes',
    chapters: [
      {
        titleUrdu: 'تفسیر سورۃ الفاتحہ — قرآن کا خلاصہ',
        titleEn: 'Tafsir of Surah Al-Fatihah — Mother of the Quran',
        arabicQuote: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ',
        contentUrdu: 'امام ابن کثیرؒ فرماتے ہیں کہ سورۃ الفاتحہ کو ام القرآن کہا جاتا ہے کیونکہ اس میں توحید، ربوبیت، رحمت، آخرت پر ایمان اور خالص عبادت و دعا کا جامع خلاصہ بیان کر دیا گیا ہے۔ "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ" پورے دین کا محور ہے۔',
        contentEn: 'Imam Ibn Kathir explains that Al-Fatihah is called Umm al-Quran (Mother of the Quran) because it summarizes Tawhid, Allah\'s mercy, the Day of Judgment, and sincere devotion: "You alone we worship, and You alone we ask for help."'
      },
      {
        titleUrdu: 'تفسیر آیت الکرسی (سورۃ البقرہ: 255)',
        titleEn: 'Tafsir of Ayat-ul-Kursi (Al-Baqarah 2:255)',
        arabicQuote: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
        contentUrdu: 'اس عظیم آیت میں اللہ تعالیٰ کے دس صفاتِ کمال کا بیان ہے: وحدانیت، الحی القیوم (ہمیشہ زندہ اور کائنات کو تھامنے والا)، اونگھ اور نیند سے پاک، آسمان و زمین کی بادشاہت اور کامل علم۔',
        contentEn: 'Ibn Kathir notes that this greatest verse affirms Allah\'s absolute Oneness, eternal life (Al-Hayy), self-subsistence (Al-Qayyum), total sovereignty, and all-encompassing knowledge.'
      }
    ]
  },
  {
    id: 'sahih-bukhari',
    category: 'hadith',
    titleUrdu: 'صحیح البخاری (اردو ترجمہ و شرح)',
    titleEn: 'Sahih al-Bukhari (Complete Urdu)',
    titleArabic: 'الجامع المسند الصحيح',
    authorUrdu: 'امام محمد بن اسماعیل البخاریؒ',
    authorEn: 'Imam Muhammad ibn Ismail al-Bukhari (RH)',
    languageLabel: 'Arabic / Urdu',
    volumesOrPages: '7,563 Hadiths',
    descriptionUrdu: 'قرآن مجید کے بعد روئے زمین پر صحیح ترین کتاب، جس میں عقائد، عبادات، اخلاق اور احکام کی مستند ترین احادیث جمع کی گئی ہیں۔',
    descriptionEn: 'The most authentic collection of Prophetic traditions after the Holy Quran, compiled over 16 years with rigorous chain verification.',
    archiveUrl: 'https://archive.org/details/SaheehBukhari-UrduTranslation-CompleteVolumes',
    archiveEmbedUrl: 'https://archive.org/embed/SaheehBukhari-UrduTranslation-CompleteVolumes',
    chapters: [
      {
        titleUrdu: 'کتاب بدء الوحی — اعمال کا دارومدار نیت پر',
        titleEn: 'Book of Revelation — Actions Are Judged by Intentions',
        arabicQuote: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
        contentUrdu: 'امام بخاریؒ نے اپنی صحیح کا آغاز اس حدیث سے کیا تاکہ ہر طالبِ علم اور عمل کرنے والا اپنے دل کی نیت کو صرف اللہ کی رضا کے لیے خالص کرے۔',
        contentEn: 'Imam al-Bukhari placed this Hadith first as a reminder to purify intentions purely for Allah before embarking on knowledge or worship.'
      },
      {
        titleUrdu: 'کتاب الایمان — بہترین اسلام اور حسنِ اخلاق',
        titleEn: 'Book of Faith — Safety from Tongue & Hand',
        arabicQuote: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
        contentUrdu: 'حقیقی مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ رہیں، اور مہاجر وہ ہے جو اللہ کی حرام کردہ باتوں کو چھوڑ دے۔',
        contentEn: 'A true Muslim is the one from whose tongue and hands other Muslims remain safe, and the true emigrant forsakes what Allah prohibited.'
      }
    ]
  },
  {
    id: 'sahih-muslim',
    category: 'hadith',
    titleUrdu: 'صحیح المسلم (اردو ترجمہ)',
    titleEn: 'Sahih Muslim (Complete Urdu)',
    titleArabic: 'المسند الصحيح المختصر',
    authorUrdu: 'امام مسلم بن حجاج القشیریؒ',
    authorEn: 'Imam Muslim ibn al-Hajjaj (RH)',
    languageLabel: 'Arabic / Urdu',
    volumesOrPages: 'Complete Volumes',
    descriptionUrdu: 'احادیث کی دوسری صحیح ترین کتاب، جو اپنی بہترین ترتیب، اسناد کی تحقیق اور الفاظ کی دقتِ نظر کے لیے مشہور ہے۔',
    descriptionEn: 'Second most authentic Hadith collection, acclaimed for grouping related narrations together with precise wording.',
    archiveUrl: 'https://archive.org/details/saheh-al-muslim-urdu',
    archiveEmbedUrl: 'https://archive.org/embed/saheh-al-muslim-urdu',
    chapters: [
      {
        titleUrdu: 'حدیثِ جبریلؑ — اسلام، ایمان اور احسان',
        titleEn: 'Hadith of Jibril (AS) — Islam, Iman, and Ihsan',
        arabicQuote: 'أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ',
        contentUrdu: 'احسان یہ ہے کہ تم اللہ کی عبادت اس طرح کرو گویا تم اسے دیکھ رہے ہو، اور اگر تم اسے نہیں دیکھتے تو یہ یقین رکھو کہ وہ تمہیں دیکھ رہا ہے۔',
        contentEn: 'Ihsan is to worship Allah as though you see Him; and even though you do not see Him, know that He always sees you.'
      },
      {
        titleUrdu: 'کتاب الطہارۃ — پاکیزگی اور ذکر کا وزن',
        titleEn: 'Book of Purification — Purity & Gratitude',
        arabicQuote: 'الطُّهُورُ شَطْرُ الإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلأُ الْمِيزَانَ',
        contentUrdu: 'ظاہری و باطنی پاکیزگی آدھا ایمان ہے، الحمدللہ میزان کو بھر دیتا ہے، نماز نور ہے، صدقہ دلیل ہے اور قرآن تمہارے حق میں یا خلاف حجت ہے۔',
        contentEn: 'Cleanliness is half of faith, Alhamdulillah fills the scale, Salah is light, charity is proof, patience is illumination, and Quran is a proof for or against you.'
      }
    ]
  },
  {
    id: 'riyad-us-saliheen',
    category: 'hadith',
    titleUrdu: 'ریاض الصالحین (اردو ترجمہ و فوائد)',
    titleEn: 'Riyad-us-Saliheen (Gardens of the Righteous)',
    titleArabic: 'رياض الصالحين',
    authorUrdu: 'امام محی الدین یحییٰ بن شرف النوویؒ',
    authorEn: 'Imam Yahya ibn Sharaf an-Nawawi (RH)',
    languageLabel: 'Arabic / Urdu',
    volumesOrPages: '1,896 Hadiths',
    descriptionUrdu: 'اخلاق، تقویٰ، توبہ، صبر، والدین کے حقوق، دعاؤں اور روزمرہ کی اسلامی زندگی پر مشتمل ہر مسلم گھرانے کی مقبول ترین کتاب۔',
    descriptionEn: 'Beloved compilation covering sincerity, repentance, patience, character, family rights, and daily etiquette through Quran and Hadith.',
    archiveUrl: 'https://archive.org/details/riyad-us-saliheen-urdu',
    archiveEmbedUrl: 'https://archive.org/embed/riyad-us-saliheen-urdu',
    chapters: [
      {
        titleUrdu: 'باب الاخلاص — ہر کام میں اللہ کی رضا',
        titleEn: 'Chapter on Sincerity (Ikhlas)',
        arabicQuote: 'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ',
        contentUrdu: 'امام نوویؒ فرماتے ہیں کہ اللہ تعالیٰ تمہاری ظاہری شکلوں اور مال و دولت کو نہیں دیکھتا بلکہ تمہارے دلوں کے اخلاص اور اعمال کو دیکھتا ہے۔',
        contentEn: 'Allah does not look at your appearances or wealth, rather He looks at your hearts and deeds.'
      },
      {
        titleUrdu: 'باب الصبر — مومن کا ہر حال میں خیر',
        titleEn: 'Chapter on Patience (Sabr)',
        arabicQuote: 'عَجَبًا لأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ',
        contentUrdu: 'مومن کا معاملہ عجیب ہے؛ اگر اسے خوشی ملتی ہے تو شکر کرتا ہے اور اگر کوئی تکلیف آتی ہے تو صبر کرتا ہے، اور دونوں حالتیں اس کے لیے خیر ہیں۔',
        contentEn: 'Wondrous is the affair of the believer: if blessed with ease he is grateful, and if afflicted with hardship he shows patience—both are good for him.'
      }
    ]
  },
  {
    id: 'ar-raheeq-al-makhtum',
    category: 'seerah',
    titleUrdu: 'الرحیق المختوم (مستند سیرتِ نبوی ﷺ)',
    titleEn: 'Ar-Raheeq Al-Makhtum (The Sealed Nectar)',
    titleArabic: 'الرحيق المختوم',
    authorUrdu: 'مولانا صفی الرحمٰن مبارکپوریؒ',
    authorEn: 'Safiur Rahman al-Mubarakpuri (RH)',
    languageLabel: 'Urdu',
    volumesOrPages: 'Award-Winning Seerah',
    descriptionUrdu: 'رابطہ عالمِ اسلامی سے اول انعام یافتہ سیرت النبی ﷺ کی مستند ترین کتاب، جو ولادت سے وصال تک تمام واقعات کا جامع بیان ہے۔',
    descriptionEn: 'First-prize winning biography of Prophet Muhammad ﷺ detailing the Makkah & Madinah periods with verified historical chains.',
    archiveUrl: 'https://archive.org/details/Ar-RaheeqAl-makhtumUrdu',
    archiveEmbedUrl: 'https://archive.org/embed/Ar-RaheeqAl-makhtumUrdu',
    chapters: [
      {
        titleUrdu: 'غارِ حرا میں پہلی وحی اور دعوت کا آغاز',
        titleEn: 'The First Revelation in Cave Hira',
        arabicQuote: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ',
        contentUrdu: 'چالیس برس کی عمر میں رمضان کے مہینے میں غارِ حرا میں حضرت جبریلؑ تشریف لائے اور نبوت کا آغاز ہوا۔ حضرت خدیجہؓ نے آپ ﷺ کو تسلی دی کہ اللہ آپ کو کبھی رسوا نہیں فرمائے گا۔',
        contentEn: 'At age 40 in Ramadan, Angel Jibril brought Surah Al-Alaq inside Cave Hira. Khadijah (RA) comforted the Prophet ﷺ, reminding him of his truthfulness, generosity, and care for the vulnerable.'
      },
      {
        titleUrdu: 'ہجرتِ مدینہ اور مواخاتِ مدینہ',
        titleEn: 'Hijrah & Brotherhood of Ansar and Muhajirun',
        contentUrdu: 'مدینہ منورہ تشریف آوری کے بعد آپ ﷺ نے مسجد نبوی کی تعمیر، انصار و مہاجرین کے درمیان تاریخی مواخات (بھائی چارہ) اور میثاقِ مدینہ کے ذریعے ایک مثالی فلاحی معاشرہ قائم فرمایا۔',
        contentEn: 'Upon reaching Madinah, the Prophet ﷺ built Masjid an-Nabawi, established historic brotherhood between Ansar and Muhajirun, and drafted the Charter of Madinah.'
      }
    ]
  },
  {
    id: 'arbaeen-nawawi',
    category: 'hadith',
    titleUrdu: 'اربعینِ نووی (چالیس جامع احادیث)',
    titleEn: '40 Hadith an-Nawawi (Al-Arba\'in)',
    titleArabic: 'الأربعون النووية',
    authorUrdu: 'امام محی الدین النوویؒ',
    authorEn: 'Imam an-Nawawi (RH)',
    languageLabel: 'Arabic / Urdu',
    volumesOrPages: '42 Core Hadiths',
    descriptionUrdu: 'اسلام کے بنیادی اصولوں، عقیدہ، حلال و حرام اور حسنِ اخلاق پر مشتمل بیالیس نہایت جامع اور مختصر احادیثِ نبویہ ﷺ۔',
    descriptionEn: 'Forty-two concise foundational Hadiths covering the core principles of Islamic creed, ethics, lawful/unlawful matters, and spirituality.',
    chapters: [
      {
        titleUrdu: 'حدیث 13: اپنے بھائی کے لیے وہی پسند کرنا',
        titleEn: 'Hadith 13: Loving Good for Your Brother',
        arabicQuote: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
        contentUrdu: 'تم میں سے کوئی شخص اس وقت تک کامل مومن نہیں ہو سکتا جب تک اپنے مسلمان بھائی کے لیے بھی وہی بھلائی پسند نہ کرے جو اپنے لیے پسند کرتا ہے۔',
        contentEn: 'None of you truly believes until he loves for his brother what he loves for himself.'
      },
      {
        titleUrdu: 'حدیث 15: اچھی بات یا خاموشی اور اکرامِ ضیف',
        titleEn: 'Hadith 15: Good Speech, Neighbors, and Guests',
        arabicQuote: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
        contentUrdu: 'جو اللہ اور آخرت کے دن پر ایمان رکھتا ہے وہ بھلائی کی بات کہے یا خاموش رہے، اپنے پڑوسی کا اکرام کرے اور مہمان کی عزت کرے۔',
        contentEn: 'Whoever believes in Allah and the Last Day should speak good or remain silent, honor his neighbor, and honor his guest.'
      }
    ]
  },
  {
    id: 'hisn-ul-muslim',
    category: 'duas',
    titleUrdu: 'حصن المسلم (مسنون دعاؤں کا قلعہ)',
    titleEn: 'Hisn al-Muslim (Fortress of the Muslim)',
    titleArabic: 'حصن المسلم من أذكار الكتاب والسنة',
    authorUrdu: 'شیخ سعید بن علی القحطانیؒ',
    authorEn: 'Shaykh Sa\'id ibn Wahf al-Qahtani (RH)',
    languageLabel: 'Arabic / Urdu',
    volumesOrPages: '132 Dua Chapters',
    descriptionUrdu: 'قرآن و حدیث سے ثابت صبح و شام کے اذکار، نماز، سفر، بیماری، پریشانی اور ہر موقع کی مستند مسنون دعاؤں کا جامع مجموعہ۔',
    descriptionEn: 'Authentic pocket manual of Duas from Quran & Sunnah for morning, evening, prayer, travel, anxiety, and everyday life.',
    chapters: [
      {
        titleUrdu: 'صبح و شام کا حفاظت کا عظیم ذکر',
        titleEn: 'Morning & Evening Protection Adhkar',
        arabicQuote: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
        contentUrdu: 'جو شخص صبح اور شام تین تین مرتبہ یہ دعا پڑھ لے، اسے زمین و آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی۔ (سنن ترمذی، ابوداؤد)',
        contentEn: 'Whoever recites this three times in the morning and evening will not be harmed by anything in the earth or heavens (Abu Dawud, Tirmidhi).'
      },
      {
        titleUrdu: 'علم، رزق اور مقبول عمل کی مسنون دعا (فجر کے بعد)',
        titleEn: 'Dua After Fajr for Beneficial Knowledge & Provision',
        arabicQuote: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
        contentUrdu: 'اے اللہ! میں تجھ سے نفع دینے والا علم، پاکیزہ رزق اور مقبول عمل کا سوال کرتا ہوں۔ (سنن ابن ماجہ)',
        contentEn: 'O Allah, I ask You for beneficial knowledge, pure wholesome provision, and deeds that are accepted (Ibn Majah).'
      }
    ]
  }
];
