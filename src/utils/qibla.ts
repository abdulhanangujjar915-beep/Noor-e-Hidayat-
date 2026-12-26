// Kaaba Coordinates in Makkah, Saudi Arabia
export const KAABA_COORDINATES = {
  lat: 21.422518,
  lng: 39.826182
};

const toRad = (deg: number) => (deg * Math.PI) / 180;
const toDeg = (rad: number) => (rad * 180) / Math.PI;

export interface QiblaCalculation {
  qiblaBearing: number; // 0 - 360 degrees from True North
  compassCardinal: string;
  compassCardinalUrdu: string;
  distanceKm: number;
}

export function calculateQibla(userLat: number, userLng: number): QiblaCalculation {
  const φ1 = toRad(userLat);
  const φ2 = toRad(KAABA_COORDINATES.lat);
  const Δλ = toRad(KAABA_COORDINATES.lng - userLng);

  // Great circle forward azimuth formula
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);

  let θ = toDeg(Math.atan2(y, x));
  const qiblaBearing = (θ + 360) % 360;

  // Calculate distance in km (Haversine formula)
  const R = 6371; // Earth radius in km
  const Δφ = toRad(KAABA_COORDINATES.lat - userLat);
  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distanceKm = Math.round(R * c);

  // Cardinal direction
  const cardinals = [
    { label: 'North', urdu: 'شمال', min: 348.75, max: 11.25 },
    { label: 'NNE', urdu: 'شمال شمال مشرق', min: 11.25, max: 33.75 },
    { label: 'NE', urdu: 'شمال مشرق', min: 33.75, max: 56.25 },
    { label: 'ENE', urdu: 'مشرق شمال مشرق', min: 56.25, max: 78.75 },
    { label: 'East', urdu: 'مشرق', min: 78.75, max: 101.25 },
    { label: 'ESE', urdu: 'مشرق جنوب مشرق', min: 101.25, max: 123.75 },
    { label: 'SE', urdu: 'جنوب مشرق', min: 123.75, max: 146.25 },
    { label: 'SSE', urdu: 'جنوب جنوب مشرق', min: 146.25, max: 168.75 },
    { label: 'South', urdu: 'جنوب', min: 168.75, max: 191.25 },
    { label: 'SSW', urdu: 'جنوب جنوب مغرب', min: 191.25, max: 213.75 },
    { label: 'SW', urdu: 'جنوب مغرب', min: 213.75, max: 236.25 },
    { label: 'WSW', urdu: 'مغرب جنوب مغرب', min: 236.25, max: 258.75 },
    { label: 'West', urdu: 'مغرب', min: 258.75, max: 281.25 },
    { label: 'WNW', urdu: 'مغرب شمال مغرب', min: 281.25, max: 303.75 },
    { label: 'NW', urdu: 'شمال مغرب', min: 303.75, max: 326.25 },
    { label: 'NNW', urdu: 'شمال شمال مغرب', min: 326.25, max: 348.75 }
  ];

  let matchedCardinal = cardinals[0];
  for (const c of cardinals) {
    if (c.min > c.max) {
      if (qiblaBearing >= c.min || qiblaBearing < c.max) {
        matchedCardinal = c;
        break;
      }
    } else if (qiblaBearing >= c.min && qiblaBearing < c.max) {
      matchedCardinal = c;
      break;
    }
  }

  return {
    qiblaBearing: Math.round(qiblaBearing * 10) / 10,
    compassCardinal: matchedCardinal.label,
    compassCardinalUrdu: matchedCardinal.urdu,
    distanceKm
  };
}
