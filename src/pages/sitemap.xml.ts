import type { APIRoute } from 'astro';
import { href, langs, switchLang } from '../i18n/ui';
import { loadGraph } from '../lib/graph';
import { hasDonation } from '../config';

// Every page once per language, each listing its translations (hreflang) so search engines pair them.
export const GET: APIRoute = async ({ site }) => {
  const g = await loadGraph();
  const paths = [
    href.home('en'), href.positions('en'), href.techniques('en'), href.fundamentals('en'),
    ...(hasDonation ? [href.support('en')] : []),
    ...g.positions.map((p) => href.position('en', p.id)),
    ...g.techniques.map((t) => href.technique('en', t.id)),
  ];
  const url = (p: string) => new URL(p, site).href;
  const entries = paths.flatMap((p) => langs.map((l) => {
    const alts = langs.map((a) => `<xhtml:link rel="alternate" hreflang="${a === 'pt' ? 'pt-BR' : a}" href="${url(switchLang(p, a))}"/>`).join('');
    return `<url><loc>${url(switchLang(p, l))}</loc>${alts}</url>`;
  }));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
