const origin = 'https://alatoosquare.com';
const routes = new Set(['/routes/bishkek-travel-map/', '/ru/routes/bishkek-travel-map/', '/en/routes/bishkek-travel-map/', '/', '/karuul-almashuu/', '/kantip-jetuu/', '/jakynky-jerler/', '/ru/', '/ru/smena-karaula/', '/ru/kak-dobratsya/', '/ru/chto-ryadom/', '/en/', '/en/guard-changing-ceremony/', '/en/how-to-get-there/', '/en/nearby-attractions/', '/routes/bishkek-half-day-walk/', '/ru/routes/bishkek-half-day-walk/', '/en/routes/bishkek-half-day-walk/']);
export default {
  async fetch(request, env) {
    const u = new URL(request.url);
    if (u.hostname === 'www.alatoosquare.com' || (u.hostname === 'alatoosquare.com' && u.protocol === 'http:')) {
      return new Response(null, { status: 308, headers: { Location: origin + u.pathname + u.search } });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return env.ASSETS.fetch(request);
    const clean = u.pathname.replace(/index\.html$/, '').replace(/\/+$/, '') + '/';
    if ((routes.has(clean) || /^\/(?:ru\/|en\/)?places\/[a-z0-9-]+\/$/.test(clean)) && clean !== u.pathname) return new Response(null, { status: 308, headers: { Location: clean + u.search } });
    const response = await env.ASSETS.fetch(request);
    const errorAlias = /^\/(?:en\/|ru\/)?404(?:\.html|\/)?$/.test(u.pathname);
    if (response.status !== 404 && !errorAlias) return request.method === 'HEAD' ? new Response(null, response) : response;
    // Fetch the canonical asset path, not /404.html: ASSETS can redirect file aliases.
    const error = await env.ASSETS.fetch(new Request(new URL('/404', u), { method: 'GET' }));
    const raw = error.status >= 300 && error.status < 400 ? '' : await error.text();
    const body = raw || '<!doctype html><html lang="en"><head><meta name="robots" content="noindex,follow"><title>Page not found · Ala-Too Square</title></head><body><h1>404 · Page not found</h1><a href="/">Кыргызча</a> · <a href="/ru/">Русский</a> · <a href="/en/">English</a></body></html>';
    const headers = new Headers({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, follow' });
    return new Response(request.method === 'HEAD' ? null : body, { status: 404, headers });
  }
};
