// Root "/" picks the language: saved choice (cookie) > visitor's country > browser language > English.
const PT_COUNTRIES = new Set(['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL']);

export function pickLang(cookie, country, acceptLanguage) {
  const saved = /(?:^|;\s*)lang=(pt|en)\b/.exec(cookie || '');
  if (saved) return saved[1];
  if (country) return PT_COUNTRIES.has(country) ? 'pt' : 'en';
  return /^pt\b/i.test(acceptLanguage || '') ? 'pt' : 'en';
}

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/') return env.ASSETS.fetch(request);
    const h = request.headers;
    const lang = pickLang(h.get('Cookie'), request.cf?.country, h.get('Accept-Language'));
    return new Response(null, { status: 302, headers: { Location: `/${lang}/`, 'Cache-Control': 'no-store', Vary: 'Cookie, Accept-Language' } });
  },
};
