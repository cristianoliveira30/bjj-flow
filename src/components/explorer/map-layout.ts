// Build-time layout for the Flow Map. Nodes are POSITIONS (not position/role states): the map is an
// overview, roles would double the nodes and the Explorer already plays the roles out.
// Columns follow categoriaOrder (standing -> guard -> ... -> back), one extra column holds "Finalização".
import { parseState, type Graph } from '../../lib/graph';
import { categoriaOrder } from '../../i18n/terms';

export type Family = 'advance' | 'reversal' | 'recover' | 'pull' | 'sub';
export const families: Family[] = ['advance', 'reversal', 'recover', 'pull', 'sub'];
const familyOf: Record<string, Family> = {
  passagem: 'advance', queda: 'advance', transicao: 'advance', 'pegada-costas': 'advance',
  raspagem: 'reversal', inversao: 'reversal',
  fuga: 'recover', reposicao: 'recover',
  puxada: 'pull',
  finalizacao: 'sub',
};

export const END = '__fim';
export const W = 1240;
const ROW = 42;
const PAD_Y = 36;
const ARC_ROOM = 72; // space under the lowest rows for backward arcs
export const INDENT = 10;

export interface MapNode { id: string; col: number; x: number; y: number; depth: number; out: number; in: number; subs: number }
export interface MapEdge { from: string; to: string; family: Family; col: number; d: string; techs: string[] }

/** labelWidth: rendered width of a node's label, so forward lines leave from the label's end, not across it. */
export function layoutMap(g: Graph, labelWidth: (id: string, depth: number) => number) {
  const cols = [...categoriaOrder];
  const colW = W / (cols.length + 1);

  // aggregate transitions into position -> position edges, one per family
  const agg = new Map<string, { from: string; to: string; family: Family; techs: Set<string> }>();
  for (const tr of g.transitions) {
    const from = parseState(tr.de).posicao;
    const to = tr.para ? parseState(tr.para).posicao : END;
    if (from === to) continue; // shortcut: role swaps inside one position aren't drawn; draw loops if they matter
    const family = familyOf[g.technique.get(tr.tecnica)!.data.tipo] ?? 'advance';
    const key = `${from}>${to}>${family}`;
    (agg.get(key) ?? agg.set(key, { from, to, family, techs: new Set() }).get(key)!).techs.add(tr.tecnica);
  }
  const degree = new Map<string, number>();
  for (const e of agg.values()) for (const id of [e.from, e.to]) degree.set(id, (degree.get(id) ?? 0) + 1);

  // rows inside a column: parent then children (depth-first), busiest families first
  const byCat = cols.map((c) => g.positions.filter((p) => p.data.categoria === c));
  const ordered = byCat.map((list) => {
    const ids = new Set(list.map((p) => p.id));
    const rank = (a: (typeof list)[number], b: (typeof list)[number]) =>
      (degree.get(b.id) ?? 0) - (degree.get(a.id) ?? 0) || a.id.localeCompare(b.id);
    const kids = (id: string) => list.filter((p) => p.data.pai?.id === id).sort(rank);
    const out: { id: string; depth: number }[] = [];
    const walk = (p: (typeof list)[number], depth: number) => {
      out.push({ id: p.id, depth });
      kids(p.id).forEach((k) => walk(k, depth + 1));
    };
    list.filter((p) => !p.data.pai || !ids.has(p.data.pai.id)).sort(rank).forEach((p) => walk(p, 0));
    return out;
  });
  const rows = Math.max(...ordered.map((o) => o.length));
  const H = rows * ROW + PAD_Y * 2 + ARC_ROOM;

  const nodes = new Map<string, MapNode>();
  ordered.forEach((list, col) => {
    const top = PAD_Y + ((rows - list.length) * ROW) / 2 + ROW / 2;
    list.forEach((r, i) =>
      nodes.set(r.id, { id: r.id, col, depth: r.depth, x: col * colW + 18 + r.depth * INDENT, y: top + i * ROW, out: 0, in: 0, subs: 0 }),
    );
  });
  const end: MapNode = { id: END, col: cols.length, depth: 0, x: cols.length * colW + 18, y: PAD_Y + (rows * ROW) / 2, out: 0, in: 0, subs: 0 };

  const edges: MapEdge[] = [];
  for (const e of agg.values()) {
    const a = nodes.get(e.from)!;
    const b = e.to === END ? end : nodes.get(e.to)!;
    a.out += e.techs.size;
    b.in += e.techs.size;
    if (e.to === END) a.subs += e.techs.size;
    const off = (families.indexOf(e.family) - 2) * 3; // parallel families between the same pair don't overlap
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    let d: string;
    if (Math.abs(dx) < colW / 2) {
      // same column: bow out to the left
      const bow = 24 + Math.abs(dy) * 0.28;
      d = `M${a.x} ${a.y}C${a.x - bow + off} ${a.y} ${b.x - bow + off} ${b.y} ${b.x} ${b.y}`;
    } else if (dx > 0) {
      // forward: horizontal tangents, the flow reads left to right
      const sx = a.x + 16 + labelWidth(a.id, a.depth);
      const k = Math.max(20, (b.x - sx) * 0.5);
      // edges that skip columns arc upward, so they never run flat through nodes on a shared row
      const lift = Math.max(0, b.col - a.col - 1) * 18;
      d = `M${sx} ${a.y}C${sx + k} ${a.y + off - lift} ${b.x - k} ${b.y + off - lift} ${b.x} ${b.y}`;
    } else {
      // backward (escapes, reversals): an arc under the nodes
      const bow = Math.min(H - Math.max(a.y, b.y) - 6, 30 + Math.abs(dx) * 0.22) / 0.75;
      d = `M${a.x} ${a.y}C${a.x} ${a.y + bow + off} ${b.x} ${b.y + bow + off} ${b.x} ${b.y}`;
    }
    edges.push({ from: e.from, to: e.to, family: e.family, col: a.col, d, techs: [...e.techs] });
  }
  // draw order: subtle families first, submissions on top
  edges.sort((x, y) => families.indexOf(x.family) - families.indexOf(y.family));

  return { cols, colW, H, nodes: [...nodes.values()], end, edges };
}
