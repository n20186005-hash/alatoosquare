import googleRatings from './google-maps-ratings.json';
import records from './nearby.json';

export const places = records;
export type Place = typeof places[number];

export const googleMapsCheckedOn = '2026-12-08';
export const googleMapsRatings: Readonly<Partial<Record<string, {
  value: number;
  count: number;
  cid: string;
}>>> = googleRatings;

// Use the lower-gorge approaches as navigation points for the two canyon guides.
export const googleMapTargets: Readonly<Partial<Record<string, { point: string; cid?: string }>>> = {
  'erkindik-boulevard': { point: '42.8814186,74.6070033' },
  'old-square': { point: '42.87917,74.60444', cid: '221054447521526375' },
  'issyk-ata-gorge': { point: '42.6010768,74.9089824' },
  'kegeti-gorge': { point: '42.564523,75.119103' },
  'chon-kemin-valley': { point: '42.744176,76.127787', cid: '1483362862193053678' },
};

export const visitorFacts: Record<string, {
  address?: Record<'ky' | 'ru' | 'en', string>;
  organizationSource?: string;
  organization?: { ky: string; ru: string; en: string };
  rating?: { value: number; count: number; source: string; date: string };
}> = {
  'panfilov-park': {
    address: { ky: 'Михаил Фрунзе көчөсү 370', ru: 'ул. Михаила Фрунзе, 370', en: '370 Mikhail Frunze Street' },
    rating: { value: 4.7, count: 647, source: 'https://yandex.com/maps/org/park_panfilova/63500123936/', date: '2026-12-08' },
  },
  'frunze-museum': {
    address: { ky: 'Михаил Фрунзе көчөсү 364', ru: 'ул. Михаила Фрунзе, 364', en: '364 Mikhail Frunze Street' },
    rating: { value: 4.4, count: 57, source: 'https://yandex.com/maps/org/m_v_frunze_museum/11675915772/', date: '2026-12-08' },
  },
  'state-history-museum': {
    organization: { ky: 'Кыргыз мамлекеттик тарых музейи', ru: 'Национальный исторический музей Кыргызстана', en: 'Kyrgyz State Historical Museum' },
  },
  'fine-arts-museum': {
    rating: { value: 4.5, count: 102, source: 'https://yandex.com/maps/org/kyrgyz_national_museum_of_fine_arts_named_after_g_aitiev/53687238037/', date: '2026-12-08' },
    address: { ky: 'Жусуп Абдрахманов көчөсү 196', ru: 'ул. Юсупа Абдрахманова, 196', en: '196 Jusup Abdrakhmanov Street' },
    organization: { ky: 'Гапар Айтиев атындагы музей', ru: 'Музей имени Гапара Айтиева', en: 'Gapar Aitiev National Museum of Fine Arts' },
  },
  'russian-drama-theatre': {
    organization: { ky: 'Чыңгыз Айтматов атындагы театр', ru: 'Театр имени Чингиза Айтматова', en: 'Chingiz Aitmatov Russian Drama Theatre' },
  },
  'bishkek-botanical-garden': {
    organization: { ky: 'Кыргыз Республикасынын Улуттук илимдер академиясы', ru: 'Национальная академия наук Кыргызской Республики', en: 'National Academy of Sciences of the Kyrgyz Republic' },
  },
  'opera-ballet-theatre': {
    organization: { ky: 'Кыргыз улуттук опера жана балет театры', ru: 'Кыргызский национальный театр оперы и балета', en: 'Kyrgyz National Opera and Ballet Theatre' },
  },
  'bishkek-ii-station': {
    address: { ky: 'Эркиндик бульвары 1А', ru: 'бульвар Эркиндик, 1А', en: '1A Erkindik Boulevard' },
    organization: { ky: 'Кыргыз темир жолу', ru: 'Кыргыз темир жолу', en: 'Kyrgyz Railways' },
  },
  'bishkek-city-hall': {
    organization: { ky: 'Бишкек мэриясы', ru: 'Мэрия Бишкека', en: 'Bishkek City Hall' },
  },
};
