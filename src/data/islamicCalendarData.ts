import { getHijriDate } from '../utils/prayerTimes';

export interface HijriMonthInfo {
  month: number; // 1 to 12
  nameUrdu: string;
  nameArabic: string;
  nameEn: string;
  significanceUrdu: string;
  significanceEn: string;
}

export interface ImportantIslamicDate {
  id: string;
  month: number;
  day: number;
  titleUrdu: string;
  titleEn: string;
  category: 'eid' | 'fasting' | 'history' | 'sacred';
  descriptionUrdu: string;
  descriptionEn: string;
  recommendedActsUrdu: string;
  recommendedActsEn: string;
}

export const HIJRI_MONTHS: HijriMonthInfo[] = [
  {
    month: 1,
    nameUrdu: 'محرم الحرام',
    nameArabic: 'مُحَرَّم',
    nameEn: 'Muharram',
    significanceUrdu: 'حرمت والے چار مہینوں میں سے پہلا مہینہ اور اسلامی سال کا آغاز۔',
    significanceEn: 'First month of the Islamic calendar and one of the four sacred months.'
  },
  {
    month: 2,
    nameUrdu: 'صفر المظفر',
    nameArabic: 'صَفَر',
    nameEn: 'Safar',
    significanceUrdu: 'اسلامی سال کا دوسرا مہینہ؛ تمام مہینے اللہ کے ہیں اور توہم پرستی کی اسلام میں کوئی جگہ نہیں۔',
    significanceEn: 'Second Hijri month; Islam rejects superstitions and teaches complete trust in Allah.'
  },
  {
    month: 3,
    nameUrdu: 'ربیع الاول',
    nameArabic: 'رَبِيع الأَوَّل',
    nameEn: 'Rabi al-Awwal',
    significanceUrdu: 'سیرتِ طیبہ ﷺ، ولادتِ باسعادت اور ہجرتِ مدینہ کا بابرکت مہینہ۔',
    significanceEn: 'Blessed month associated with the birth, Hijrah, and Seerah of Prophet Muhammad ﷺ.'
  },
  {
    month: 4,
    nameUrdu: 'ربیع الثانی',
    nameArabic: 'رَبِيع الثَّانِي',
    nameEn: 'Rabi al-Thani',
    significanceUrdu: 'اسلامی ہجری تقویم کا چوتھا مہینہ۔',
    significanceEn: 'Fourth month of the Islamic Hijri calendar.'
  },
  {
    month: 5,
    nameUrdu: 'جمادی الاولیٰ',
    nameArabic: 'جُمَادَى الأُولَىٰ',
    nameEn: 'Jumada al-Awwal',
    significanceUrdu: 'اسلامی ہجری تقویم کا پانچواں مہینہ۔',
    significanceEn: 'Fifth month of the Islamic Hijri calendar.'
  },
  {
    month: 6,
    nameUrdu: 'جمادی الثانیہ',
    nameArabic: 'جُمَادَى الثَّانِيَة',
    nameEn: 'Jumada al-Thani',
    significanceUrdu: 'اسلامی ہجری تقویم کا چھٹا مہینہ۔',
    significanceEn: 'Sixth month of the Islamic Hijri calendar.'
  },
  {
    month: 7,
    nameUrdu: 'رجب المرجب',
    nameArabic: 'رَجَب',
    nameEn: 'Rajab',
    significanceUrdu: 'حرمت والے چار مہینوں میں سے ایک، جس میں واقعہ اسراء و معراج پیش آیا۔',
    significanceEn: 'One of the four sacred months in which the miraculous Night Journey (Isra & Miraj) occurred.'
  },
  {
    month: 8,
    nameUrdu: 'شعبان المعظم',
    nameArabic: 'شَعْبَان',
    nameEn: 'Sha\'ban',
    significanceUrdu: 'نبی کریم ﷺ رمضان کے بعد سب سے زیادہ نفلی روزے اسی مہینے میں رکھا کرتے تھے۔',
    significanceEn: 'Month preceding Ramadan in which Prophet Muhammad ﷺ fasted most abundantly outside Ramadan.'
  },
  {
    month: 9,
    nameUrdu: 'رمضان المبارک',
    nameArabic: 'رَمَضَان',
    nameEn: 'Ramadan',
    significanceUrdu: 'نزولِ قرآن، روزوں، تراویح اور شبِ قدر کا عظیم ترین مہینہ۔',
    significanceEn: 'The holiest month: revelation of the Quran, obligatory fasting, Tarawih, and Laylatul Qadr.'
  },
  {
    month: 10,
    nameUrdu: 'شوال المکرم',
    nameArabic: 'شَوَّال',
    nameEn: 'Shawwal',
    significanceUrdu: 'عید الفطر اور شوال کے 6 مسنون روزوں کا بابرکت مہینہ۔',
    significanceEn: 'Month of Eid al-Fitr and the six Sunnah fasts that equal fasting a full year.'
  },
  {
    month: 11,
    nameUrdu: 'ذوالقعدہ',
    nameArabic: 'ذُو القَعْدَة',
    nameEn: 'Dhu al-Qi\'dah',
    significanceUrdu: 'حرمت والے مہینوں اور اشہرِ حج (حج کے مہینوں) میں سے ایک۔',
    significanceEn: 'Sacred month and one of the months of Hajj preparation.'
  },
  {
    month: 12,
    nameUrdu: 'ذوالحجہ',
    nameArabic: 'ذُو الحِجَّة',
    nameEn: 'Dhu al-Hijjah',
    significanceUrdu: 'حجِ بیت اللہ، عشرہ ذوالحجہ، یومِ عرفہ اور عید الاضحیٰ کا عظیم مہینہ۔',
    significanceEn: 'Sacred month of the annual Hajj pilgrimage, Day of Arafah, and Eid al-Adha.'
  }
];

export const IMPORTANT_ISLAMIC_DATES: ImportantIslamicDate[] = [
  {
    id: 'muharram-1',
    month: 1,
    day: 1,
    titleUrdu: 'اسلامی نیا ہجری سال',
    titleEn: 'Islamic New Year (1 Muharram)',
    category: 'history',
    descriptionUrdu: 'ہجرتِ مدینہ کی یاد میں سیدنا عمر فاروقؓ کے دور میں ہجری تقویم کا آغاز یکم محرم سے مقرر ہوا۔',
    descriptionEn: 'Marks the beginning of the Hijri year, commemorating the Prophet\'s migration (Hijrah) to Madinah.',
    recommendedActsUrdu: 'نئے سال کی خیر و برکت کی دعا اور رمضان کے بعد محرم کے نفلی روزوں کی نیت۔',
    recommendedActsEn: 'Pray for blessings in the new year and reflect on the lessons of Hijrah.'
  },
  {
    id: 'muharram-9',
    month: 1,
    day: 9,
    titleUrdu: 'یومِ تاسوعا',
    titleEn: 'Day of Tasu\'a (9 Muharram)',
    category: 'fasting',
    descriptionUrdu: 'نبی کریم ﷺ نے آئندہ سال نویں محرم کا روزہ عاشورہ کے ساتھ رکھنے کا عزم فرمایا۔',
    descriptionEn: 'Prophet Muhammad ﷺ expressed the intention to fast the 9th alongside the 10th of Muharram.',
    recommendedActsUrdu: 'نویں اور دسویں محرم کا روزہ رکھنا (صحیح مسلم)۔',
    recommendedActsEn: 'Fast on the 9th and 10th of Muharram (Sahih Muslim).'
  },
  {
    id: 'muharram-10',
    month: 1,
    day: 10,
    titleUrdu: 'یومِ عاشورہ',
    titleEn: 'Day of Ashura (10 Muharram)',
    category: 'fasting',
    descriptionUrdu: 'اس دن اللہ تعالیٰ نے سیدنا موسیٰؑ کو فرعون سے نجات عطا فرمائی، اور نواسۂ رسول سیدنا حسینؓ کی شہادت بھی اسی دن ہوئی۔',
    descriptionEn: 'The day Allah saved Musa (AS) from Pharaoh, also remembered for the martyrdom of Imam Hussain (RA).',
    recommendedActsUrdu: 'عاشورہ کا روزہ پچھلے ایک سال کے صغیرہ گناہوں کا کفارہ بنتا ہے (صحیح مسلم)۔',
    recommendedActsEn: 'Fasting on Ashura expiates sins of the previous year (Sahih Muslim).'
  },
  {
    id: 'rabi1-12',
    month: 3,
    day: 12,
    titleUrdu: 'یومِ سیرت النبی ﷺ / 12 ربیع الاول',
    titleEn: '12 Rabi al-Awwal (Seerah & Mercy to Mankind)',
    category: 'history',
    descriptionUrdu: 'آپ ﷺ کی ولادتِ باسعادت اور وصال کا معروف تاریخ ساز دن، جب سیرتِ طیبہ پر عمل کا عہد تازہ کیا جاتا ہے۔',
    descriptionEn: 'Widely recognized date of the birth and passing of Prophet Muhammad ﷺ.',
    recommendedActsUrdu: 'کثرت سے درود شریف پڑھنا، سیرت النبی ﷺ کا مطالعہ اور سنتِ نبوی کی پیروی۔',
    recommendedActsEn: 'Increase Salawat (Durood), study the Seerah, and revive Prophetic Sunnahs.'
  },
  {
    id: 'rajab-27',
    month: 7,
    day: 27,
    titleUrdu: 'شبِ اسراء و معراج (مذکور تاریخ)',
    titleEn: 'Al-Isra wal-Mi\'raj (Night Journey)',
    category: 'sacred',
    descriptionUrdu: 'نبی کریم ﷺ کا مسجدِ حرام سے مسجدِ اقصیٰ اور پھر آسمانوں پر تشریف لے جانے اور پانچ وقت کی نماز فرض ہونے کا عظیم واقعہ۔',
    descriptionEn: 'Commemorates the miraculous Night Journey from Makkah to Al-Aqsa and Ascension, where the five daily prayers were gifted.',
    recommendedActsUrdu: 'پانچوں نمازوں کی پابندی کا عہد، سورۃ الاسراء کا مطالعہ اور ذکر و دعا۔',
    recommendedActsEn: 'Reflect on Surah Al-Isra, safeguard the five daily prayers, and make Dua.'
  },
  {
    id: 'shaban-15',
    month: 8,
    day: 15,
    titleUrdu: 'نصف شعبان (15 شعبان)',
    titleEn: 'Mid-Sha\'ban (15 Sha\'ban)',
    category: 'sacred',
    descriptionUrdu: 'حدیث کے مطابق نصف شعبان کی رات اللہ تعالیٰ مشرک اور کینہ رکھنے والے کے سوا تمام مخلوق کی مغفرت فرماتا ہے۔',
    descriptionEn: 'Allah forgives all creation on the night of mid-Sha\'ban except one who associates partners or harbors malice (Ibn Majah).',
    recommendedActsUrdu: 'دل کو حسد و کینہ سے پاک کرنا، توبہ و استغفار اور شعبان کے مسنون روزے۔',
    recommendedActsEn: 'Purify the heart from grudges, seek forgiveness, and fast in Sha\'ban.'
  },
  {
    id: 'ramadan-1',
    month: 9,
    day: 1,
    titleUrdu: 'یکم رمضان المبارک',
    titleEn: 'First Day of Ramadan',
    category: 'fasting',
    descriptionUrdu: 'ماہِ صیام کا آغاز؛ جنت کے دروازے کھول دیے جاتے ہیں اور جہنم کے دروازے بند کر دیے جاتے ہیں۔',
    descriptionEn: 'Start of the blessed month of fasting; the gates of Paradise are opened.',
    recommendedActsUrdu: 'سحری، روزہ، تراویح، تلاوتِ قرآن اور صدقہ و خیرات کا اہتمام۔',
    recommendedActsEn: 'Observe Suhoor, fasting, Tarawih, daily Quran recitation, and charity.'
  },
  {
    id: 'ramadan-17',
    month: 9,
    day: 17,
    titleUrdu: 'یومِ غزوہ بدر الکبریٰ',
    titleEn: 'Battle of Badr (17 Ramadan 2 AH)',
    category: 'history',
    descriptionUrdu: 'اسلام کی تاریخ کا پہلا اور فیصلہ کن معرکہ، جب 313 صحابہ کرامؓ کو اللہ کی نصرت سے عظیم فتح عطا ہوئی۔',
    descriptionEn: 'Historic decisive battle in 2 AH where 313 Companions achieved victory through Allah\'s help.',
    recommendedActsUrdu: 'بدری صحابہؓ کے اخلاص و توکل کو یاد کرنا اور دین کی سربلندی کی دعا۔',
    recommendedActsEn: 'Remember the courage and reliance on Allah shown by the Companions of Badr.'
  },
  {
    id: 'ramadan-21',
    month: 9,
    day: 21,
    titleUrdu: 'عشرہ اخیرہ اور 21 ویں طاق رات',
    titleEn: 'Last 10 Days & 21st Night (Laylatul Qadr Search)',
    category: 'sacred',
    descriptionUrdu: 'رمضان کے آخری عشرے کا آغاز، مسنون اعتکاف اور طاق راتوں میں شبِ قدر کی تلاش۔',
    descriptionEn: 'Beginning of the last ten nights, I\'tikaf, and seeking Laylatul Qadr in odd nights.',
    recommendedActsUrdu: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي کی کثرت۔',
    recommendedActsEn: 'Recite the Sunnah Dua for Laylatul Qadr abundantly and increase Qiyam.'
  },
  {
    id: 'ramadan-27',
    month: 9,
    day: 27,
    titleUrdu: '27 ویں شبِ رمضان (امکانی شبِ قدر)',
    titleEn: '27th Night of Ramadan (Laylatul Qadr)',
    category: 'sacred',
    descriptionUrdu: 'شبِ قدر ہزار مہینوں سے بہتر ہے؛ اسے رمضان کے آخری عشرے کی تمام طاق راتوں (21، 23، 25، 27، 29) میں تلاش کرنا سنت ہے۔',
    descriptionEn: 'Laylatul Qadr is better than 1,000 months — sought across all odd nights (21, 23, 25, 27, 29).',
    recommendedActsUrdu: 'نوافل، تلاوتِ قرآن، گریہ و زاری اور استغفار۔',
    recommendedActsEn: 'Night prayer, Quran, sincere repentance, and heartfelt Duas.'
  },
  {
    id: 'shawwal-1',
    month: 10,
    day: 1,
    titleUrdu: 'عید الفطر المبارک',
    titleEn: 'Eid al-Fitr (1 Shawwal)',
    category: 'eid',
    descriptionUrdu: 'رمضان کے روزوں کی تکمیل پر اللہ کے شکرانے اور مسرت کا عظیم اسلامی تہوار۔',
    descriptionEn: 'Joyous festival marking the completion of Ramadan fasting and gratitude to Allah.',
    recommendedActsUrdu: 'نمازِ عید سے قبل صدقہ فطر ادا کرنا، غسل، عمدہ لباس اور تکبیرات۔',
    recommendedActsEn: 'Pay Zakat al-Fitr before Eid prayer, recite Takbirat, and share joy with family and needy.'
  },
  {
    id: 'shawwal-2',
    month: 10,
    day: 2,
    titleUrdu: 'شوال کے 6 روزوں کا آغاز',
    titleEn: 'Six Fasts of Shawwal Begin',
    category: 'fasting',
    descriptionUrdu: 'رمضان کے بعد شوال کے چھ روزے رکھنے والے کو پورے سال کے روزوں کا ثواب ملتا ہے (صحیح مسلم)۔',
    descriptionEn: 'Whoever fasts Ramadan then follows it with 6 days of Shawwal is rewarded as fasting a whole year (Sahih Muslim).',
    recommendedActsUrdu: 'شوال کے مہینے میں 6 نفلی روزے (لگاتار یا وقفے وقفے سے) رکھنا۔',
    recommendedActsEn: 'Fast any 6 days during Shawwal (consecutively or separately).'
  },
  {
    id: 'dhulhijjah-8',
    month: 12,
    day: 8,
    titleUrdu: 'یومِ ترویہ (مناسکِ حج کا آغاز)',
    titleEn: 'Day of Tarwiyah (Start of Hajj)',
    category: 'sacred',
    descriptionUrdu: 'آٹھ ذوالحجہ کو حجاج کرام منیٰ کی طرف روانہ ہوتے ہیں اور حج کے مناسک کا آغاز ہوتا ہے۔',
    descriptionEn: 'Pilgrims proceed to Mina as the sacred rites of Hajj formally commence.',
    recommendedActsUrdu: 'عشرہ ذوالحجہ کے دنوں میں تہلیل، تکبیر اور تحمید کی کثرت۔',
    recommendedActsEn: 'Increase Takbir, Tahlil, Tahmid, and righteous deeds in the first 10 days.'
  },
  {
    id: 'dhulhijjah-9',
    month: 12,
    day: 9,
    titleUrdu: 'یومِ عرفہ (حج کا رکنِ اعظم)',
    titleEn: 'Day of Arafah (9 Dhu al-Hijjah)',
    category: 'fasting',
    descriptionUrdu: 'سال کا افضل ترین دن؛ غیر حجاج کے لیے اس دن کا روزہ گزشتہ اور آئندہ دو سال کے گناہوں کا کفارہ ہے۔',
    descriptionEn: 'Best day of the year! Fasting on Arafah expiates the sins of the previous and coming year (Sahih Muslim).',
    recommendedActsUrdu: 'عرفہ کا روزہ (غیر حجاج)، تکبیراتِ تشریق (فجر سے) اور کثرتِ دعا۔',
    recommendedActsEn: 'Fast (for non-pilgrims), recite Takbirat al-Tashreeq starting Fajr, and make abundant Dua.'
  },
  {
    id: 'dhulhijjah-10',
    month: 12,
    day: 10,
    titleUrdu: 'عید الاضحیٰ المبارک (یوم النحر)',
    titleEn: 'Eid al-Adha (10 Dhu al-Hijjah)',
    category: 'eid',
    descriptionUrdu: 'سیدنا ابراہیمؑ اور سیدنا اسماعیلؑ کی عظیم قربانی اور اطاعتِ الٰہی کی یادگار اور عیدِ قرباں۔',
    descriptionEn: 'Feast of Sacrifice commemorating the devotion of Prophet Ibrahim (AS) and Ismail (AS).',
    recommendedActsUrdu: 'نمازِ عید، تکبیراتِ تشریق اور سنتِ ابراہیمی کے مطابق قربانی و تقسیمِ گوشت۔',
    recommendedActsEn: 'Eid prayer, Takbirat, performing Qurbani, and sharing meat with relatives and the poor.'
  },
  {
    id: 'dhulhijjah-11',
    month: 12,
    day: 11,
    titleUrdu: 'ایامِ تشریق (11 تا 13 ذوالحجہ)',
    titleEn: 'Days of Tashreeq (11–13 Dhu al-Hijjah)',
    category: 'sacred',
    descriptionUrdu: 'کھانے پینے اور اللہ کے ذکر کے ایام؛ ان دنوں میں روزہ رکھنا منع ہے اور ہر فرض نماز کے بعد تکبیراتِ تشریق پڑھی جاتی ہیں۔',
    descriptionEn: 'Days of eating, drinking, and remembering Allah; fasting is prohibited and Takbirat al-Tashreeq continues.',
    recommendedActsUrdu: 'ہر فرض نماز کے بعد تکبیراتِ تشریق اور قربانی کے ایام کا احترام۔',
    recommendedActsEn: 'Recite Takbirat al-Tashreeq after each obligatory prayer until 13th Asr.'
  }
];

/**
 * Exact lookup matching getHijriDate() in prayerTimes.ts so every calendar cell
 * aligns 100% with the app's header Hijri clock.
 */
export function getHijriComponents(date: Date): {
  year: number;
  month: number;
  day: number;
  monthNameUrdu: string;
  monthNameEn: string;
} {
  const res = getHijriDate(date);
  const monthIdx = HIJRI_MONTHS.findIndex((m) => m.nameEn === res.monthNameEn);
  return {
    year: res.year,
    month: monthIdx >= 0 ? monthIdx + 1 : 1,
    day: res.day,
    monthNameUrdu: res.monthNameUrdu,
    monthNameEn: res.monthNameEn
  };
}

/**
 * Converts a Hijri date (year, month 1..12, day 1..30) to a Gregorian Date
 * verified against getHijriComponents so navigation never drifts.
 */
export function hijriToGregorianDate(hYear: number, hMonth: number, hDay: number): Date {
  // Tabular Islamic calendar to Julian Day approximation
  const jdApprox =
    Math.floor((11 * hYear + 3) / 30) +
    354 * hYear +
    30 * hMonth -
    Math.floor((hMonth - 1) / 2) +
    hDay +
    1948440 -
    385;

  // Julian Day to Gregorian
  let l = jdApprox + 68569;
  const n = Math.floor((4 * l) / 146097);
  l = l - Math.floor((146097 * n + 3) / 4);
  const i = Math.floor((4000 * (l + 1)) / 1461001);
  l = l - Math.floor((1461 * i) / 4) + 31;
  const j = Math.floor((80 * l) / 2447);
  const d = l - Math.floor((2447 * j) / 80);
  l = Math.floor(j / 11);
  const m = j + 2 - 12 * l;
  const y = 100 * (n - 49) + i + l;

  const candidate = new Date(y, m - 1, d, 12, 0, 0, 0);

  // Fine-tune within ±4 days so getHijriComponents matches exact (hYear, hMonth, hDay)
  for (let offset = 0; offset <= 4; offset++) {
    for (const sign of offset === 0 ? [0] : [-1, 1]) {
      const test = new Date(candidate);
      test.setDate(candidate.getDate() + offset * sign);
      const comp = getHijriComponents(test);
      if (comp.year === hYear && comp.month === hMonth && comp.day === hDay) {
        return test;
      }
    }
  }
  return candidate;
}

/**
 * Generates all 29 or 30 days of a given Hijri month & year, matched to exact Gregorian dates.
 */
export interface HijriCalendarCell {
  hijriDay: number;
  hijriMonth: number;
  hijriYear: number;
  gregorianDate: Date;
  weekday: number; // 0 (Sun) - 6 (Sat)
  isToday: boolean;
  isAyyamulBeed: boolean;
  events: ImportantIslamicDate[];
}

export function buildHijriMonthGrid(hYear: number, hMonth: number): HijriCalendarCell[] {
  const firstDayGreg = hijriToGregorianDate(hYear, hMonth, 1);
  const today = new Date();
  const todayComp = getHijriComponents(today);

  const cells: HijriCalendarCell[] = [];
  for (let offset = 0; offset < 30; offset++) {
    const gDate = new Date(firstDayGreg);
    gDate.setDate(firstDayGreg.getDate() + offset);
    const comp = getHijriComponents(gDate);

    // Stop if the month rolled into the next Hijri month (29-day month)
    if (comp.month !== hMonth || comp.year !== hYear) {
      break;
    }

    const events = IMPORTANT_ISLAMIC_DATES.filter(
      (ev) => ev.month === hMonth && ev.day === comp.day
    );

    cells.push({
      hijriDay: comp.day,
      hijriMonth: hMonth,
      hijriYear: hYear,
      gregorianDate: gDate,
      weekday: gDate.getDay(),
      isToday:
        todayComp.year === hYear &&
        todayComp.month === hMonth &&
        todayComp.day === comp.day,
      isAyyamulBeed: comp.day === 13 || comp.day === 14 || comp.day === 15,
      events
    });
  }

  return cells;
}
