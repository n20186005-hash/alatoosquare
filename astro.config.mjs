import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.SITE_URL?.trim() || 'https://alatoosquare.com';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'ky',
    locales: ['ky', 'ru', 'en'],
    prefixDefaultLocale: false,
    redirectToDefaultLocale: false,
  },
  integrations: [
    sitemap({
      filter: (url) => !/\/404\/?$/.test(url),
      serialize(item) {
        const groups = [
          ['', 'ru', 'en'],
          ['karuul-almashuu', 'ru/smena-karaula', 'en/guard-changing-ceremony'],
          ['kantip-jetuu', 'ru/kak-dobratsya', 'en/how-to-get-there'],
          ['jakynky-jerler', 'ru/chto-ryadom', 'en/nearby-attractions'],
        ];
        const group = groups.find(g => g.some(p => new URL(item.url).pathname === '/' + (p ? p + '/' : '')));
        const sharedSlug = new URL(item.url).pathname.match(/^\/(?:ru\/|en\/)?((?:places|routes)\/[a-z0-9-]+)\/$/)?.[1];
        if (sharedSlug) item.links = ['', 'ru/', 'en/'].map((prefix, i) => ({
          lang: ['ky', 'ru', 'en'][i],
          url: siteUrl.replace(/\/$/, '') + '/' + prefix + sharedSlug + '/',
        }));
        if (group) item.links = group.map((p, i) => ({lang: ['ky', 'ru', 'en'][i], url: siteUrl.replace(/\/$/, '') + '/' + (p ? p + '/' : '')}));
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
