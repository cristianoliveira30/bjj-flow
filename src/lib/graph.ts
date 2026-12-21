import { getCollection, type CollectionEntry } from 'astro:content';

export type Position = CollectionEntry<'positions'>;
export type Technique = CollectionEntry<'techniques'>;
export type Control = CollectionEntry<'controls'>;
export type Transition = Technique['data']['transicoes'][number] & { tecnica: string };
export type Papel = 'cima' | 'baixo' | 'atacante' | 'defensor' | 'neutro';

/** "guarda-fechada/baixo" -> { posicao: "guarda-fechada", papel: "baixo" } */
export const parseState = (state: string) => {
  const [posicao, papel] = state.split('/');
  return { posicao, papel: papel as Papel };
};

/** Checks what Zod can't: rules that cross collections. Returns the problems found. */
export function validate(positions: Position[], techniques: Technique[], controls: Control[]): string[] {
  const pos = new Map(positions.map((p) => [p.id, p]));
  const ctl = new Map(controls.map((c) => [c.id, c]));
  const problems: string[] = [];
  const seen = new Set<string>();

  const checkState = (state: string, where: string) => {
    const { posicao, papel } = parseState(state);
    const position = pos.get(posicao);
    if (!position) problems.push(`${where}: posição "${posicao}" não existe`);
    else if (!(papel in position.data.papeis)) problems.push(`${where}: "${posicao}" não tem o papel "${papel}"`);
  };

  for (const t of techniques) {
    const own = new Set(t.data.transicoes.map((tr) => tr.id));
    for (const v of t.data.midia.videos)
      if (v.transicao && !own.has(v.transicao))
        problems.push(`${t.id} › vídeo ${v.youtube}@${v.inicio}: transição "${v.transicao}" não existe nesta técnica`);
    for (const tr of t.data.transicoes) {
      const where = `${t.id} › ${tr.id}`;
      if (seen.has(tr.id)) problems.push(`${where}: id de transição repetido`);
      seen.add(tr.id);
      checkState(tr.de, where);
      if (tr.para) checkState(tr.para, where);
      if (tr.modalidade === 'sem-kimono')
        for (const r of tr.exige)
          if (ctl.get(r.id)?.data.modalidade === 'kimono')
            problems.push(`${where}: sem-kimono não pode exigir "${r.id}" (só existe com kimono)`);
    }
  }
  for (const p of positions) {
    for (const v of p.data.videos)
      if (v.transicao) problems.push(`${p.id} › vídeo ${v.youtube}@${v.inicio}: "transicao" só vale em vídeos de técnicas`);
    // walk up the parent chain: catches self-parenting and cycles
    const chain = new Set<string>();
    for (let cur: Position | undefined = p; cur?.data.pai; cur = pos.get(cur.data.pai.id)) {
      if (chain.has(cur.id)) { problems.push(`${p.id}: ciclo na hierarquia de posições`); break; }
      chain.add(cur.id);
    }
  }
  return problems;
}

export type Graph = Awaited<ReturnType<typeof build>>;

async function build() {
  const [positions, techniques, controls] = await Promise.all([
    getCollection('positions'),
    getCollection('techniques'),
    getCollection('controls'),
  ]);
  const problems = validate(positions, techniques, controls);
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
