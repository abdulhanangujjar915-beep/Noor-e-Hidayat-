export interface RamadanDua {
  id: string;
  titleUrdu: string;
  titleEn: string;
  arabic: string;
  urduTranslation: string;
  englishTranslation: string;
  reference: string;
  whenUrdu: string;
}

export const RAMADAN_DUAS: RamadanDua[] = [
  {
    id: 'sehri-niyyah',
    titleUrdu: 'سحری (روزہ رکھنے) کی نیت',
    titleEn: 'Intention for Fasting (Sehri)',
    arabic: 'وَبِصَوْمِ غَدٍ نَوَيْتُ مِنْ شَهْرِ رَمَضَانَ',
    urduTranslation: 'اور میں نے ماہِ رمضان کے کل کے روزے کی نیت کی۔',
    englishTranslation: 'And I intend to fast tomorrow for the month of Ramadan.',
    reference: 'فقہی روایات و سنن',
    whenUrdu: 'سحری ختم ہونے سے پہلے دل اور زبان سے ارادہ کریں۔'
  },
  {
    id: 'iftar-dua-1',
    titleUrdu: 'افطاری (روزہ کھولنے) کی مسنون دعا',
    titleEn: 'Dua for Breaking the Fast (Iftar)',
    arabic: 'اللَّهُمَّ إِنِّي لَكَ صُمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَعَلَىٰ رِزْقِكَ أَفْطَرْتُ',
    urduTranslation: 'اے اللہ! میں نے تیرے ہی لیے روزہ رکھا، اور تجھ ہی پر ایمان لایا، اور تجھ ہی پر بھروسہ کیا، اور تیرے ہی دیے ہوئے رزق سے افطار کیا۔',
    englishTranslation: 'O Allah, I fasted for You and in You I believe and upon You I rely, and with Your provision I break my fast.',
    reference: 'سنن ابوداؤد: 2358',
    whenUrdu: 'مغرب کی اذان ہوتے ہی روزہ افطار کرتے وقت پڑھیں۔'
  },
  {
    id: 'iftar-dua-sunnah',
    titleUrdu: 'افطار کے بعد کی مسنون دعا (پیاس بجھنے پر)',
    titleEn: 'Sunnah Dua After Breaking Fast',
    arabic: 'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
    urduTranslation: 'پیاس بجھ گئی، رگیں تر ہو گئیں اور اللہ نے چاہا تو اجر ثابت ہو گیا۔',
    englishTranslation: 'The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills.',
    reference: 'سنن ابوداؤد: 2357',
    whenUrdu: 'پہلا گھونٹ پانی پینے کے بعد پڑھنا مسنون ہے۔'
  },
  {
    id: 'ashra-1-dua',
    titleUrdu: 'پہلے عشرے کی دعا (عشرہ رحمت: 1 تا 10 رمضان)',
    titleEn: 'First Ashra Dua (Days 1 - 10: Mercy)',
    arabic: 'رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ',
    urduTranslation: 'اے میرے رب! بخش دے اور رحم فرما، اور تو سب سے بہترین رحم فرمانے والا ہے۔',
    englishTranslation: 'O my Lord! Forgive and have mercy, for You are the best of those who show mercy.',
    reference: 'سورۃ المؤمنون: 118',
    whenUrdu: 'پہلے دس دن کثرت سے ورد کریں۔'
  },
  {
    id: 'ashra-2-dua',
    titleUrdu: 'دوسرے عشرے کی دعا (عشرہ مغفرت: 11 تا 20 رمضان)',
    titleEn: 'Second Ashra Dua (Days 11 - 20: Forgiveness)',
    arabic: 'أَسْتَغْفِرُ اللَّهَ رَبِّي مِنْ كُلِّ ذَنْبٍ وَأَتُوبُ إِلَيْهِ',
    urduTranslation: 'میں اللہ سے اپنے تمام گناہوں کی بخشش مانگتا ہوں جو میرا رب ہے اور اسی کی طرف رجوع کرتا ہوں۔',
    englishTranslation: 'I seek forgiveness from Allah, my Lord, for every sin and I turn to Him in repentance.',
    reference: 'کتبِ احادیث',
    whenUrdu: 'دوسرے عشرے میں ہر وقت ذکر کا حصہ بنائیں۔'
  },
  {
    id: 'ashra-3-dua',
    titleUrdu: 'تیسرے عشرے کی دعا (عشرہ نجات: 21 تا 30 رمضان)',
    titleEn: 'Third Ashra Dua (Days 21 - 30: Freedom from Fire)',
    arabic: 'اللَّهُمَّ أَجِرْنَا مِنَ النَّارِ، يَا مُجِيرُ يَا مُجِيرُ يَا مُجِيرُ',
    urduTranslation: 'اے اللہ! ہمیں جہنم کی آگ سے پناہ عطا فرما، اے پناہ دینے والے! اے پناہ دینے والے!',
    englishTranslation: 'O Allah, save us from the fire of Hell, O Grantor of Refuge!',
    reference: 'سنن ابوداؤد',
    whenUrdu: 'آخری عشرے کی طاق راتوں اور اعتکاف میں کثرت سے پڑھیں۔'
  },
  {
    id: 'laylatul-qadr-dua',
    titleUrdu: 'شبِ قدر (لیلۃ القدر) کی مسنون دعا',
    titleEn: 'Dua for Laylatul Qadr (Night of Power)',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    urduTranslation: 'اے اللہ! بیشک تو بہت معاف فرمانے والا ہے، معافی کو پسند فرماتا ہے، پس مجھے معاف فرما دے۔',
    englishTranslation: 'O Allah, You are Most Forgiving, and You love forgiveness, so forgive me.',
    reference: 'جامع ترمذی: 3513 (حضرت عائشہ رضی اللہ عنہا سے مروی)',
    whenUrdu: 'رمضان کی 21، 23، 25، 27 اور 29 ویں راتوں میں کثرت سے پڑھیں۔'
  },
  {
    id: 'tarawih-tasbeeh',
    titleUrdu: 'تسبیحِ تراویح (ہر چار رکعت کے بعد)',
    titleEn: 'Tasbeeh of Tarawih',
    arabic: 'سُبْحَانَ ذِي الْمُلْكِ وَالْمَلَكُوتِ، سُبْحَانَ ذِي الْعِزَّةِ وَالْعَظَمَةِ وَالْهَيْبَةِ وَالْقُدْرَةِ وَالْكِبْرِيَاءِ وَالْجَبَرُوتِ، سُبْحَانَ الْمَلِكِ الْحَيِّ الَّذِي لَا يَنَامُ وَلَا يَمُوتُ، سُبُّوحٌ قُدُّوسٌ رَبُّنَا وَرَبُّ الْمَلَائِكَةِ وَالرُّوحِ، لَا إِلٰهَ إِلَّا اللّٰهُ، نَسْتَغْفِرُ اللّٰهَ، نَسْأَلُكَ الْجَنَّةَ وَنَعُوذُ بِكَ مِنَ النَّارِ',
    urduTranslation: 'پاک ہے وہ ذات جو زمین اور آسمان کی بادشاہی کی مالک ہے، پاک ہے وہ ذات جو عزت، عظمت، ہیبت، قدرت، بڑائی اور غلبے کی مالک ہے۔ پاک ہے وہ حقیقی بادشاہ جو زندہ ہے، نہ سوتا ہے اور نہ مرے گا۔ وہ نہایت پاک اور بہت مقدس ہے، ہمارا اور فرشتوں کا اور روح کا پروردگار ہے۔ اللہ کے سوا کوئی معبود نہیں، ہم اللہ سے بخشش مانگتے ہیں، تجھ سے جنت کا سوال کرتے ہیں اور جہنم کی آگ سے تیری پناہ چاہتے ہیں۔',
    englishTranslation: 'Glory be to the Owner of the physical and spiritual realm, the Owner of honor, greatness, majesty, power, pride, and omnipotence. Glory be to the Sovereign who never sleeps nor dies. Exalted and Holy, Lord of us and Lord of the angels and Jibreel. There is no deity except Allah; we seek Allah\'s forgiveness, ask You for Paradise, and seek refuge in You from the Fire.',
    reference: 'روایاتِ اسلاف و فقہی کتب',
    whenUrdu: 'تراویح کی نماز میں ہر 4 رکعت کے وقفے میں پڑھی جاتی ہے۔'
  }
];

export const RAMADAN_FAZAIL = [
  {
    titleUrdu: 'گناہوں کی بخشش',
    titleEn: 'Forgiveness of Past Sins',
    descUrdu: 'جس نے ایمان اور احتساب کے ساتھ رمضان کا روزہ رکھا، اس کے پچھلے تمام گناہ معاف کر دیے جاتے ہیں۔ (صحیح بخاری)',
    descEn: 'Whoever fasts Ramadan out of faith and hope for reward, all his previous sins will be forgiven.'
  },
  {
    titleUrdu: 'روزہ دار کے منہ کی خوشبو',
    titleEn: 'Pleasing to Allah',
    descUrdu: 'اللہ کی قسم! روزہ دار کے منہ کی بو اللہ تعالیٰ کے نزدیک مشک کی خوشبو سے بھی زیادہ پسندیدہ ہے۔ (صحیح مسلم)',
    descEn: 'The smell coming from the mouth of a fasting person is more beloved to Allah than the scent of musk.'
  },
  {
    titleUrdu: 'بابِ ریان سے داخلہ',
    titleEn: 'Entry through Bab ar-Rayyan',
    descUrdu: 'جنت کا ایک خاص دروازہ ہے جس کا نام "ریان" ہے، قیامت کے دن صرف روزہ دار اس سے جنت میں داخل ہوں گے۔ (صحیح بخاری)',
    descEn: 'In Paradise there is a gate called Rayyan, through which only fasting people will enter on Resurrection Day.'
  },
  {
    titleUrdu: 'افطار کے وقت دعا کی قبولیت',
    titleEn: 'Accepted Supplication at Iftar',
    descUrdu: 'روزہ دار کی افطار کے وقت مانگی گئی دعا کبھی رد نہیں ہوتی۔ (سنن ابن ماجہ)',
    descEn: 'The supplication of a fasting person when breaking their fast is never rejected.'
  }
];
