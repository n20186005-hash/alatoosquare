export type Locale = 'ky' | 'ru' | 'en';

export const locales: Locale[] = ['ky', 'ru', 'en'];
export const defaultLocale: Locale = 'ky';

export const localeMeta: Record<
  Locale,
  { htmlLang: string; ogLocale: string; hreflang: string; label: string; short: string; prefix: string }
> = {
  ky: { htmlLang: 'ky', ogLocale: 'ky_KG', hreflang: 'ky', label: 'Кыргызча', short: 'KG', prefix: '' },
  ru: { htmlLang: 'ru', ogLocale: 'ru_KG', hreflang: 'ru', label: 'Русский', short: 'RU', prefix: '/ru' },
  en: { htmlLang: 'en', ogLocale: 'en_US', hreflang: 'en', label: 'English', short: 'EN', prefix: '/en' },
};

export const interfaceLabels = {
  ky: { languages: 'Тилдер', breadcrumb: 'Барактын жолу', navigation: 'Негизги меню', photoCredits: 'Сүрөттөрдүн авторлору', mapProvider: 'Google Карталар' },
  ru: { languages: 'Языки', breadcrumb: 'Навигационная цепочка', navigation: 'Основное меню', photoCredits: 'Авторы фотографий', mapProvider: 'Google Карты' },
  en: { languages: 'Languages', breadcrumb: 'Breadcrumb', navigation: 'Main navigation', photoCredits: 'Photo credits', mapProvider: 'Google Maps' },
} satisfies Record<Locale, Record<string, string>>;

const routeGroups: Record<Locale, string>[] = [
  { ky: '', ru: '', en: '' },
  { ky: 'karuul-almashuu', ru: 'smena-karaula', en: 'guard-changing-ceremony' },
  { ky: 'kantip-jetuu', ru: 'kak-dobratsya', en: 'how-to-get-there' },
  { ky: 'jakynky-jerler', ru: 'chto-ryadom', en: 'nearby-attractions' },
];
export function localizedPath(locale: Locale, path = '/'): string {
  const clean = path.replace(/^\/+|\/+$/g, '').replace(/^(ru|en)\//, '');
  const group = routeGroups.find(g => Object.values(g).includes(clean));
  const slug = group ? group[locale] : clean;
  return `${localeMeta[locale].prefix}${slug ? '/' + slug : ''}/`;
}
export function hreflangAlternates(site: string, path = '/') {
  const base = site.replace(/\/$/, '');
  return [...locales.map(l => ({ hreflang: localeMeta[l].hreflang, href: base + localizedPath(l, path) })),
    { hreflang: 'x-default', href: base + localizedPath('en', path) }];
}
