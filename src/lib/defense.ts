// Pairs attacks with defenses. No runtime imports, so node --test can load it (defense.test.ts).
import { parseState } from './validate.ts';

// Leaving the position the attack needs defends it: escapes, but also sweeps and passes.
const ESCAPE_TIPOS = new Set(['fuga', 'reposicao', 'inversao', 'raspagem', 'passagem']);

/** The other side(s) of the same position: "montada/cima" -> ["montada/baixo"]. A single-role position (em-pe/neutro) faces itself. */
export function opponentStates(state: string, papeis: string[]): string[] {
  const { posicao, papel } = parseState(state);
  const others = papeis.filter((r) => r !== papel);
  return (others.length ? others : [papel]).map((r) => `${posicao}/${r}`);
}

/**
 * Techniques the defender can answer `attacks` with: escape-type exits (fuga, reposicao, inversao)
 * of the opponent state(s) of each attack's origin. Unique ids, `self` excluded, in first-seen order.
 */
export function escapesAgainst(
  self: string,
  attacks: { de: string }[],
  transitions: { de: string; tecnica: string }[],
  papeisOf: (posicao: string) => string[],
  tipoOf: (tecnica: string) => string,
): string[] {
  const states = new Set(attacks.flatMap((a) => opponentStates(a.de, papeisOf(parseState(a.de).posicao))));
  const ids = transitions.filter((tr) => states.has(tr.de) && ESCAPE_TIPOS.has(tipoOf(tr.tecnica)) && tr.tecnica !== self).map((tr) => tr.tecnica);
  return [...new Set(ids)];
}
