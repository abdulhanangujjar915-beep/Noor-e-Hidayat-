export interface DuaItem {
  id: string;
  category: 'daily' | 'morning_evening' | 'protection' | 'eating' | 'sleeping' | 'masjid' | 'travel' | 'forgiveness';
  categoryUrdu: string;
  categoryEn: string;
  titleUrdu: string;
  titleEn: string;
  arabic: string;
  urduTranslation: string;
  englishTranslation: string;
  reference: string;
  virtueUrdu: string;
  times?: string;
}

export const MASNOON_DUAS: DuaItem[] = [
  // Subah o Sham
  {
    id: 'dua-morning-1',
    category: 'morning_evening',
    categoryUrdu: 'صبح و شام کے اذکار',
    categoryEn: 'Morning & Evening',
    titleUrdu: 'صبح بیدار ہونے کی دعا',
    titleEn: 'Upon Waking Up',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    urduTranslation: 'تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں مارنے (سلانے) کے بعد زندہ کیا اور اسی کی طرف جی اٹھنا ہے۔',
    englishTranslation: 'All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.',
    reference: 'صحیح البخاری: 6312',
    virtueUrdu: 'صبح کا آغاز شکرِ الٰہی سے کرنے سے پورا دن بابرکت گزرتا ہے۔'
  },
  {
    id: 'dua-morning-protection',
    category: 'morning_evening',
    categoryUrdu: 'صبح و شام کے اذکار',
    categoryEn: 'Morning & Evening',
    titleUrdu: 'ہر نقصان و آفت سے حفاظت کی دعا (صبح و شام 3 بار)',
    titleEn: 'Protection from All Harm (3 times)',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    urduTranslation: 'اللہ کے نام سے جس کے نام کی برکت سے زمین اور آسمان میں کوئی چیز نقصان نہیں پہنچا سکتی اور وہی خوب سننے والا جاننے والا ہے۔',
    englishTranslation: 'In the Name of Allah, with Whose Name nothing can cause harm in the earth nor in the heavens, and He is the All-Hearing, the All-Knowing.',
    reference: 'سنن ابوداؤد: 5088، جامع ترمذی: 3388',
    virtueUrdu: 'جو شخص صبح و شام 3 مرتبہ یہ پڑھے اسے کوئی اچانک مصیبت نہیں پہنچ سکتی۔',
    times: 'صبح 3 بار اور شام 3 بار'
  },
  {
    id: 'dua-sayyidul-istighfar',
    category: 'forgiveness',
    categoryUrdu: 'توبہ و استغفار',
    categoryEn: 'Forgiveness',
    titleUrdu: 'سید الاستغفار (توبہ کی سب سے افضل ترین دعا)',
    titleEn: 'Sayyid al-Istighfar (Supreme Forgiveness)',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    urduTranslation: 'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، اور میں اپنی طاقت کے مطابق تیرے عہد اور وعدے پر قائم ہوں۔ میں اپنے اعمال کے شر سے تیری پناہ مانگتا ہوں، اپنے اوپر تیری نعمتوں کا اقرار کرتا ہوں اور اپنے گناہوں کا اعتراف کرتا ہوں، پس مجھے بخش دے، کیونکہ تیرے سوا گناہوں کو کوئی نہیں بخش سکتا۔',
    englishTranslation: 'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your slave, and I abide by Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favors upon me and I confess my sins to You, so forgive me, for none forgives sins except You.',
    reference: 'صحیح البخاری: 6306',
    virtueUrdu: 'جو شخص یقین کے ساتھ شام کو پڑھے اور اسی رات فوت ہو جائے تو وہ جنتی ہے، اور اگر صبح پڑھے اور اسی دن فوت ہو جائے تو بھی جنتی ہے۔'
  },
  // Khana Peena
  {
    id: 'dua-eating-before',
    category: 'eating',
    categoryUrdu: 'کھانے پینے کی دعائیں',
    categoryEn: 'Eating & Drinking',
    titleUrdu: 'کھانا شروع کرنے کی دعا',
    titleEn: 'Before Eating',
    arabic: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
    urduTranslation: 'اللہ کے نام کے ساتھ اور اللہ ہی کی برکت پر شروع کرتا ہوں۔',
    englishTranslation: 'In the name of Allah and with the blessings of Allah.',
    reference: 'مستدرک حاکم، حصن المسلم',
    virtueUrdu: 'کھانے میں برکت پیدا ہوتی ہے اور شیطان شریک نہیں ہوتا۔'
  },
  {
    id: 'dua-eating-after',
    category: 'eating',
    categoryUrdu: 'کھانے پینے کی دعائیں',
    categoryEn: 'Eating & Drinking',
    titleUrdu: 'کھانے کے بعد کی دعا',
    titleEn: 'After Eating',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِينَ',
    urduTranslation: 'تمام تعریفیں اللہ ہی کے لیے ہیں جس نے ہمیں کھلایا اور پلایا اور ہمیں مسلمانوں میں سے بنایا۔',
    englishTranslation: 'Praise be to Allah Who fed us and gave us drink and made us Muslims.',
    reference: 'سنن ابوداؤد: 3850',
    virtueUrdu: 'رزق میں شکر کا ذریعہ اور نعمتوں کی حفاظت۔'
  },
  // Sona Jagna
  {
    id: 'dua-sleeping-before',
    category: 'sleeping',
    categoryUrdu: 'سونے جاگنے کی دعائیں',
    categoryEn: 'Sleeping',
    titleUrdu: 'سوتے وقت کی دعا',
    titleEn: 'Before Sleeping',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    urduTranslation: 'اے اللہ! میں تیرے ہی نام کے ساتھ مرتا ہوں (سوتا ہوں) اور جیتا ہوں (جاگتا ہوں)۔',
    englishTranslation: 'In Your Name, O Allah, I die and I live.',
    reference: 'صحیح البخاری: 6324',
    virtueUrdu: 'رات بھر سکون کی نیند اور حفاظت۔'
  },
  // Ghar se nikalna
  {
    id: 'dua-leaving-home',
    category: 'daily',
    categoryUrdu: 'روزمرہ زندگی کی دعائیں',
    categoryEn: 'Daily Life',
    titleUrdu: 'گھر سے نکلتے وقت کی دعا',
    titleEn: 'Leaving Home',
    arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    urduTranslation: 'اللہ کے نام سے، میں نے اللہ پر بھروسہ کیا، اور برائی سے بچنے اور نیکی کرنے کی طاقت اللہ ہی کی توفیق سے ہے۔',
    englishTranslation: 'In the name of Allah, I place my trust in Allah; there is no might and no power except by Allah.',
    reference: 'سنن ابوداؤد: 5095',
    virtueUrdu: 'فرشتے کہتے ہیں: تو کفایت کر دیا گیا، بچا لیا گیا اور شیطان اس سے دور ہو جاتا ہے۔'
  },
  {
    id: 'dua-entering-home',
    category: 'daily',
    categoryUrdu: 'روزمرہ زندگی کی دعائیں',
    categoryEn: 'Daily Life',
    titleUrdu: 'گھر میں داخل ہونے کی دعا',
    titleEn: 'Entering Home',
    arabic: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
    urduTranslation: 'ہم اللہ کے نام کے ساتھ داخل ہوئے اور اللہ کے نام کے ساتھ نکلے اور اپنے رب اللہ پر ہم نے بھروسہ کیا۔',
    englishTranslation: 'In the name of Allah we enter, in the name of Allah we leave, and upon our Lord we rely.',
    reference: 'سنن ابوداؤد: 5096',
    virtueUrdu: 'گھر میں برکت اور شیطان کے داخلے کی ممانعت۔'
  },
  // Masjid
  {
    id: 'dua-masjid-enter',
    category: 'masjid',
    categoryUrdu: 'مسجد کی دعائیں',
    categoryEn: 'Mosque',
    titleUrdu: 'مسجد میں داخل ہونے کی دعا',
    titleEn: 'Entering the Mosque',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    urduTranslation: 'اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔',
    englishTranslation: 'O Allah, open for me the doors of Your mercy.',
    reference: 'صحیح مسلم: 713',
    virtueUrdu: 'دایاں پاؤں پہلے رکھیں اور درود کے بعد یہ دعا پڑھیں۔'
  },
  {
    id: 'dua-masjid-leave',
    category: 'masjid',
    categoryUrdu: 'مسجد کی دعائیں',
    categoryEn: 'Mosque',
    titleUrdu: 'مسجد سے نکلنے کی دعا',
    titleEn: 'Leaving the Mosque',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    urduTranslation: 'اے اللہ! میں تجھ سے تیرے فضل کا سوال کرتا ہوں۔',
    englishTranslation: 'O Allah, I ask You from Your bounty.',
    reference: 'صحیح مسلم: 713',
    virtueUrdu: 'بایاں پاؤں پہلے نکال کر پڑھیں۔'
  },
  // Safar
  {
    id: 'dua-travel',
    category: 'travel',
    categoryUrdu: 'سفر کی مسنون دعا',
    categoryEn: 'Travel',
    titleUrdu: 'سواری پر سوار ہونے اور سفر کی دعا',
    titleEn: 'Dua for Traveling',
    arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ',
    urduTranslation: 'پاک ہے وہ ذات جس نے اس (سواری) کو ہمارے قابو میں کر دیا حالانکہ ہم اسے قابو میں لانے والے نہ تھے، اور بیشک ہم اپنے پروردگار کی طرف لوٹ کر جانے والے ہیں۔',
    englishTranslation: 'Glory unto Him Who has subjected this to us, whereas we were unable to do it by ourselves, and verily unto our Lord we shall return.',
    reference: 'صحیح مسلم: 1342 (سورۃ الزخرف: 13-14)',
    virtueUrdu: 'سفر میں حادثات اور مشکلات سے حفاظت۔'
  },
  // Pareshani & Shifa
  {
    id: 'dua-anxiety',
    category: 'protection',
    categoryUrdu: 'حفاظت و شفاء',
    categoryEn: 'Protection & Healing',
    titleUrdu: 'پریشانی اور غم دور کرنے کی دعا',
    titleEn: 'Dua for Relieving Distress',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ',
    urduTranslation: 'اللہ کے سوا کوئی معبود نہیں جو عظمت والا اور بردبار ہے، اللہ کے سوا کوئی معبود نہیں جو عرشِ عظیم کا مالک ہے، اللہ کے سوا کوئی معبود نہیں جو آسمانوں اور زمین کا اور عرشِ کریم کا رب ہے۔',
    englishTranslation: 'There is no deity except Allah, the Magnificent, the Forbearing. There is no deity except Allah, Lord of the Magnificent Throne. There is no deity except Allah, Lord of the heavens and earth and Lord of the Noble Throne.',
    reference: 'صحیح البخاری: 6346، صحیح مسلم: 2730',
    virtueUrdu: 'رسول اللہ ﷺ کرب اور سخت پریشانی کے وقت یہ دعا کثرت سے فرماتے تھے۔'
  },
  {
    id: 'dua-illness-visit',
    category: 'protection',
    categoryUrdu: 'حفاظت و شفاء',
    categoryEn: 'Protection & Healing',
    titleUrdu: 'مریض کی عیادت اور شفائے امراض کی دعا',
    titleEn: 'Dua for the Sick (Healing)',
    arabic: 'أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ',
    urduTranslation: 'میں عظمت والے اللہ سے، جو عرشِ عظیم کا مالک ہے، سوال کرتا ہوں کہ وہ تجھے شفا عطا فرمائے۔',
    englishTranslation: 'I ask Allah the Magnificent, Lord of the Magnificent Throne, to cure you.',
    reference: 'سنن ابوداؤد: 3106، جامع ترمذی: 2083',
    virtueUrdu: 'جو شخص کسی مریض کی عیادت کرتے وقت 7 بار یہ دعا پڑھے، اللہ تعالیٰ اسے بیماری سے شفا عطا فرماتا ہے۔'
  }
];
