export interface CityLocation {
  name: string;
  nameUrdu: string;
  country: string;
  countryUrdu: string;
  lat: number;
  lng: number;
  timezone: number; // UTC offset in hours
}

export const POPULAR_CITIES: CityLocation[] = [
  { name: 'Karachi', nameUrdu: 'کراچی', country: 'Pakistan', countryUrdu: 'پاکستان', lat: 24.8607, lng: 67.0011, timezone: 5 },
  { name: 'Lahore', nameUrdu: 'لاہور', country: 'Pakistan', countryUrdu: 'پاکستان', lat: 31.5204, lng: 74.3587, timezone: 5 },
  { name: 'Islamabad', nameUrdu: 'اسلام آباد', country: 'Pakistan', countryUrdu: 'پاکستان', lat: 33.6844, lng: 73.0479, timezone: 5 },
  { name: 'Peshawar', nameUrdu: 'پشاور', country: 'Pakistan', countryUrdu: 'پاکستان', lat: 34.0151, lng: 71.5249, timezone: 5 },
  { name: 'Quetta', nameUrdu: 'کوئٹہ', country: 'Pakistan', countryUrdu: 'پاکستان', lat: 30.1798, lng: 66.9750, timezone: 5 },
  { name: 'Makkah', nameUrdu: 'مکہ مکرمہ', country: 'Saudi Arabia', countryUrdu: 'سعودی عرب', lat: 21.4225, lng: 39.8262, timezone: 3 },
  { name: 'Madinah', nameUrdu: 'مدینہ منورہ', country: 'Saudi Arabia', countryUrdu: 'سعودی عرب', lat: 24.4672, lng: 39.6112, timezone: 3 },
  { name: 'Dubai', nameUrdu: 'دبئی', country: 'UAE', countryUrdu: 'متحدہ عرب امارات', lat: 25.2048, lng: 55.2708, timezone: 4 },
  { name: 'Riyadh', nameUrdu: 'ریاض', country: 'Saudi Arabia', countryUrdu: 'سعودی عرب', lat: 24.7136, lng: 46.6753, timezone: 3 },
  { name: 'London', nameUrdu: 'لندن', country: 'UK', countryUrdu: 'برطانیہ', lat: 51.5074, lng: -0.1278, timezone: 0 },
  { name: 'New York', nameUrdu: 'نیویارک', country: 'USA', countryUrdu: 'امریکہ', lat: 40.7128, lng: -74.0060, timezone: -4 },
  { name: 'Istanbul', nameUrdu: 'استنبول', country: 'Turkey', countryUrdu: 'ترکی', lat: 41.0082, lng: 28.9784, timezone: 3 },
  { name: 'Dhaka', nameUrdu: 'ڈھاکہ', country: 'Bangladesh', countryUrdu: 'بنگلہ دیش', lat: 23.8103, lng: 90.4125, timezone: 6 },
  { name: 'Cairo', nameUrdu: 'قاہرہ', country: 'Egypt', countryUrdu: 'مصر', lat: 30.0444, lng: 31.2357, timezone: 2 },
  { name: 'Delhi', nameUrdu: 'دہلی', country: 'India', countryUrdu: 'بھارت', lat: 28.6139, lng: 77.2090, timezone: 5.5 }
];

export interface PrayerTimesResult {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  tahajjud: string;
  rawDates: {
    fajr: Date;
    sunrise: Date;
    dhuhr: Date;
    asr: Date;
    maghrib: Date;
    isha: Date;
  };
  nextPrayer: {
    name: string;
    nameUrdu: string;
    time: string;
    timeRemainingFormatted: string;
    secondsRemaining: number;
  };
  currentPrayer: {
    name: string;
    nameUrdu: string;
  };
}

const rad = (deg: number) => (deg * Math.PI) / 180.0;
const deg = (rad: number) => (rad * 180.0) / Math.PI;

export function calculatePrayerTimes(
  lat: number,
  lng: number,
  date: Date = new Date(),
  asrMethod: 'hanafi' | 'shafii' = 'hanafi'
): PrayerTimesResult {
  // Day of year
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  // Solar declination approx
  const b = (2 * Math.PI * (dayOfYear - 81)) / 365;
  const declination = deg(Math.asin(Math.sin(rad(23.45)) * Math.sin(b)));

  // Equation of time in minutes
  const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);

  // Timezone offset of local device in hours
  const timezoneOffsetHours = -date.getTimezoneOffset() / 60;

  // Solar noon in hours
  const solarNoon = 12 + timezoneOffsetHours - lng / 15 - eot / 60;

  // Hour angle helper
  const hourAngle = (angle: number) => {
    const cosHA =
      (Math.sin(rad(angle)) - Math.sin(rad(lat)) * Math.sin(rad(declination))) /
      (Math.cos(rad(lat)) * Math.cos(rad(declination)));
    if (cosHA > 1) return 0;
    if (cosHA < -1) return 180;
    return deg(Math.acos(cosHA));
  };

  // Sun angles
  const fajrHA = hourAngle(-18.0);
  const sunriseHA = hourAngle(-0.833);
  const maghribHA = hourAngle(-0.833);
  const ishaHA = hourAngle(-18.0);

  // Asr shadow
  const shadowFactor = asrMethod === 'hanafi' ? 2 : 1;
  const asrAlt = deg(Math.atan(1 / (shadowFactor + Math.tan(rad(Math.abs(lat - declination))))));
  const asrHA = hourAngle(asrAlt);

  const fajrDec = solarNoon - fajrHA / 15;
  const sunriseDec = solarNoon - sunriseHA / 15;
  const dhuhrDec = solarNoon;
  const asrDec = solarNoon + asrHA / 15;
  const maghribDec = solarNoon + maghribHA / 15;
  const ishaDec = solarNoon + ishaHA / 15;

  const toDateObj = (decimalHour: number): Date => {
    const d = new Date(date);
    let hrs = Math.floor(decimalHour);
    let mins = Math.floor((decimalHour - hrs) * 60);
    if (mins < 0) {
      mins += 60;
      hrs -= 1;
    }
    if (hrs < 0) hrs += 24;
    if (hrs >= 24) hrs %= 24;
    d.setHours(hrs, mins, 0, 0);
    return d;
  };

  const fajrDate = toDateObj(fajrDec);
  const sunriseDate = toDateObj(sunriseDec);
  const dhuhrDate = toDateObj(dhuhrDec);
  const asrDate = toDateObj(asrDec);
  const maghribDate = toDateObj(maghribDec);
  const ishaDate = toDateObj(ishaDec);

  const formatTime = (d: Date): string => {
    let hours = d.getHours();
    const minutes = d.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 hour is 12
    const minStr = minutes < 10 ? '0' + minutes : minutes;
    return `${hours}:${minStr} ${ampm}`;
  };

  // Tahajjud is recommended in the last third of the night (between Isha & Fajr)
  const tahajjudTime = new Date(fajrDate.getTime() - 90 * 60 * 1000);

  // Find next prayer & current prayer
  const now = date.getTime();
  const prayerList = [
    { name: 'Fajr', nameUrdu: 'فجر', date: fajrDate },
    { name: 'Sunrise', nameUrdu: 'طلوعِ آفتاب', date: sunriseDate },
    { name: 'Dhuhr', nameUrdu: 'ظہر', date: dhuhrDate },
    { name: 'Asr', nameUrdu: 'عصر', date: asrDate },
    { name: 'Maghrib', nameUrdu: 'مغرب', date: maghribDate },
    { name: 'Isha', nameUrdu: 'عشاء', date: ishaDate },
  ];

  let nextP = prayerList[0];
  let currentP = prayerList[prayerList.length - 1];
  let secondsRemaining = 0;

  for (let i = 0; i < prayerList.length; i++) {
    if (now < prayerList[i].date.getTime()) {
      nextP = prayerList[i];
      currentP = i > 0 ? prayerList[i - 1] : prayerList[prayerList.length - 1];
      secondsRemaining = Math.max(0, Math.floor((nextP.date.getTime() - now) / 1000));
      break;
    }
  }

  // If after Isha, next is tomorrow's Fajr
  if (now >= ishaDate.getTime()) {
    const tomorrowFajr = new Date(fajrDate);
    tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
    nextP = { name: 'Fajr', nameUrdu: 'فجر', date: tomorrowFajr };
    currentP = { name: 'Isha', nameUrdu: 'عشاء', date: ishaDate };
    secondsRemaining = Math.max(0, Math.floor((tomorrowFajr.getTime() - now) / 1000));
  }

  const hoursLeft = Math.floor(secondsRemaining / 3600);
  const minutesLeft = Math.floor((secondsRemaining % 3600) / 60);
  const secondsLeft = secondsRemaining % 60;

  const timeRemainingFormatted =
    hoursLeft > 0
      ? `${hoursLeft}h ${minutesLeft}m`
      : `${minutesLeft}m ${secondsLeft}s`;

  return {
    fajr: formatTime(fajrDate),
    sunrise: formatTime(sunriseDate),
    dhuhr: formatTime(dhuhrDate),
    asr: formatTime(asrDate),
    maghrib: formatTime(maghribDate),
    isha: formatTime(ishaDate),
    tahajjud: formatTime(tahajjudTime),
    rawDates: {
      fajr: fajrDate,
      sunrise: sunriseDate,
      dhuhr: dhuhrDate,
      asr: asrDate,
      maghrib: maghribDate,
      isha: ishaDate
    },
    nextPrayer: {
      name: nextP.name,
      nameUrdu: nextP.nameUrdu,
      time: formatTime(nextP.date),
      timeRemainingFormatted,
      secondsRemaining
    },
    currentPrayer: {
      name: currentP.name,
      nameUrdu: currentP.nameUrdu
    }
  };
}

// Approximate Hijri calendar converter
export function getHijriDate(date: Date = new Date()): { day: number; monthNameUrdu: string; monthNameEn: string; year: number } {
  // Approximate Hijri algorithm adjusted for Islamic calendar
  const d = date.getDate();
  const m = date.getMonth() + 1;
  const y = date.getFullYear();

  let jd =
    Math.floor((1461 * (y + 4800 + Math.floor((m - 14) / 12))) / 4) +
    Math.floor((367 * (m - 2 - 12 * Math.floor((m - 14) / 12))) / 12) -
    Math.floor((3 * Math.floor((y + 4900 + Math.floor((m - 14) / 12)) / 100)) / 4) +
    d -
    32075;

  let l = jd - 1948440 + 10632;
  let n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  let j =
    Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
    Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l =
    l -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  let hijriMonth = Math.floor((24 * l) / 709);
  let hijriDay = l - Math.floor((709 * hijriMonth) / 24);
  let hijriYear = 30 * n + j - 30;

  const monthNamesUrdu = [
    'محرم الحرام',
    'صفر المظفر',
    'ربیع الاول',
    'ربیع الثانی',
    'جمادی الاولیٰ',
    'جمادی الثانیہ',
    'رجب المرجب',
    'شعبان المعظم',
    'رمضان المبارک',
    'شوال المکرم',
    'ذوالقعدہ',
    'ذوالحجہ'
  ];

  const monthNamesEn = [
    'Muharram',
    'Safar',
    'Rabi al-Awwal',
    'Rabi al-Thani',
    'Jumada al-Awwal',
    'Jumada al-Thani',
    'Rajab',
    'Sha\'ban',
    'Ramadan',
    'Shawwal',
    'Dhu al-Qi\'dah',
    'Dhu al-Hijjah'
  ];

  const mIdx = Math.max(0, Math.min(11, hijriMonth - 1));

  return {
    day: Math.max(1, Math.min(30, hijriDay)),
    monthNameUrdu: monthNamesUrdu[mIdx],
    monthNameEn: monthNamesEn[mIdx],
    year: hijriYear
  };
}
