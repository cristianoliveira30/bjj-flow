import { getCollection, type CollectionEntry } from 'astro:content';

export type Position = CollectionEntry<'positions'>;
export type Technique = CollectionEntry<'techniques'>;
export type Control = CollectionEntry<'controls'>;
export type Transition = Technique['data']['transicoes'][number] & { tecnica: string };

/** Checks what Zod can't: rules that cross collections. Returns the problems found. */
export function validate(positions: Position[], techniques: Technique[], controls: Control[]): string[] {
  const pos = new Map(positions.map((p) => [p.id, p]));
  const ctl = new Map(controls.map((c) => [c.id, c]));
  const problems: string[] = [];
  const seen = new Set<string>();

  const checkState = (state: string, where: string) => {
    const [p, role] = state.split('/');
    const position = pos.get(p);
    if (!position) problems.push(`${where}: posição "${p}" não existe`);
    else if (!(role in position.data.papeis)) problems.push(`${where}: "${p}" não tem o papel "${role}"`);
  };

  for (const t of techniques) {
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
  for (const p of positions)
    if (p.data.pai?.id === p.id) problems.push(`${p.id}: posição não pode ser pai de si mesma`);
  return problems;
}

let cache: Promise<{ positions: Position[]; techniques: Technique[]; controls: Control[]; transitions: Transition[] }>;

/** Loads all content once per build; throws (failing the build) on any broken rule. */
export function loadGraph() {
  return (cache ??= (async () => {
    const [positions, techniques, controls] = await Promise.all([
      getCollection('positions'),
      getCollection('techniques'),
      getCollection('controls'),
    ]);
    const problems = validate(positions, techniques, controls);
    if (problems.length) throw new Error(`Conteúdo inválido:\n- ${problems.join('\n- ')}`);
    const transitions = techniques.flatMap((t) => t.data.transicoes.map((tr) => ({ ...tr, tecnica: t.id })));
    return { positions, techniques, controls, transitions };
  })());
}

/** Edges leaving a state, e.g. outgoing("guarda-fechada/baixo"). */
export const outgoing = (transitions: Transition[], state: string) => transitions.filter((t) => t.de === state);
