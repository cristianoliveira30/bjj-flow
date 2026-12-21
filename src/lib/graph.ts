import { getCollection } from 'astro:content';
import { video } from '../content.config';
import { fundamentalsVideos } from '../i18n/fundamentals';

export { parseState, validate, type Position, type Technique, type Control, type Transition, type Papel } from './validate';
import { validate, type Position, type Transition } from './validate';

export type Graph = Awaited<ReturnType<typeof build>>;

async function build() {
  const [positions, techniques, controls] = await Promise.all([
    getCollection('positions'),
    getCollection('techniques'),
    getCollection('controls'),
  ]);
  const problems = validate(positions, techniques, controls);
  // the fundamentals clips live in TS, not YAML: run the same schema on them
  for (const v of fundamentalsVideos) {
    const r = video.safeParse(v);
    if (!r.success) problems.push(`fundamentals › vídeo ${v.youtube}@${v.inicio}: ${r.error.issues.map((i) => i.message).join('; ')}`);
  }
  if (problems.length) throw new Error(`Conteúdo inválido:\n- ${problems.join('\n- ')}`);
  const transitions: Transition[] = techniques.flatMap((t) => t.data.transicoes.map((tr) => ({ ...tr, tecnica: t.id })));
  return {
    positions,
    techniques,
    controls,
    transitions,
    position: new Map(positions.map((p) => [p.id, p])),
    technique: new Map(techniques.map((t) => [t.id, t])),
    control: new Map(controls.map((c) => [c.id, c])),
  };
}

let cache: Promise<Graph> | undefined;
/** Loads all content once per build; throws (failing the build) on any broken rule. */
export const loadGraph = () => (cache ??= build());

/** Edges leaving a state, e.g. outgoing(g.transitions, "guarda-fechada/baixo"). */
export const outgoing = (transitions: Transition[], state: string) => transitions.filter((t) => t.de === state);
/** Edges arriving at a state. */
export const incoming = (transitions: Transition[], state: string) => transitions.filter((t) => t.para === state);
/** Direct children of a position in the hierarchy. */
export const childrenOf = (positions: Position[], id: string) => positions.filter((p) => p.data.pai?.id === id);
/** All states ("posicao/papel") that exist. */
export const allStates = (positions: Position[]) =>
  positions.flatMap((p) => Object.keys(p.data.papeis).map((papel) => `${p.id}/${papel}`));
