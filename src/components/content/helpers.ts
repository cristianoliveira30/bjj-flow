// Small data helpers shared by the content pages (build time only).
import type { Position, Technique } from '../../lib/graph';
import type { Lang } from '../../i18n/ui';
import { tipoLabel } from '../../i18n/terms';

export const tipoOrder = Object.keys(tipoLabel);
export const otherLang = (lang: Lang): Lang => (lang === 'pt' ? 'en' : 'pt');

/** Accent- and case-insensitive form used by the technique search (same rule runs in the browser). */
export const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** Rulesets a technique works in, from its transitions: "kimono", "sem-kimono" or "ambos". */
export function techniqueMode(t: Technique): 'kimono' | 'sem-kimono' | 'ambos' {
  const modes = new Set(t.data.transicoes.map((tr) => tr.modalidade));
  if (modes.has('ambos') || modes.size > 1) return 'ambos';
  return [...modes][0];
}

/** Index order: grouped by tipo, then alphabetical in the page language. */
export const sortTechniques = (list: Technique[], lang: Lang) =>
  [...list].sort(
    (a, b) =>
      tipoOrder.indexOf(a.data.tipo) - tipoOrder.indexOf(b.data.tipo) ||
      a.data.nome[lang].localeCompare(b.data.nome[lang], lang),
  );

/** Longest word length, used to fit display titles (see .c-hero-title). */
export const longestWord = (s: string) => Math.max(...s.split(/\s+/).map((w) => w.length));

/** Root-first parent chain, excluding the position itself. */
export function ancestors(p: Position, byId: Map<string, Position>) {
  const chain: Position[] = [];
  for (let cur = p.data.pai && byId.get(p.data.pai.id); cur; cur = cur.data.pai && byId.get(cur.data.pai.id)) {
    if (chain.includes(cur)) break; // graph.ts already rejects cycles; belt and braces
    chain.unshift(cur);
  }
  return chain;
}
