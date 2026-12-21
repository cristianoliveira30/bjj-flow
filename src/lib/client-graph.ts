// Build-time: turns the content graph into a small, already-localized JSON for the browser.
// The client never sees { pt, en } pairs or ids it can't resolve; everything is ready to print.
import { allStates, loadGraph, outgoing, parseState, type Graph, type Papel } from './graph';
import { href, tx, type Lang } from '../i18n/ui';
import { alvoLabel, categoriaLabel, categoriaOrder, finalizacaoTipoLabel, label, modalidadeLabel, papelLabel, tipoPlural } from '../i18n/terms';
import { explorerStrings } from '../i18n/explorer';

export type Mod = 'kimono' | 'sem-kimono' | 'ambos';

export interface ClientState {
  id: string; // "guarda-fechada/baixo"
  pos: string;
  role: Papel;
  name: string;
  roleLabel: string;
  cat: string;
  catLabel: string;
  dom: number; // 0-10
  mod: Mod; // position-level: "kimono" = only exists with the gi
  controls: string[];
  href: string;
}

export interface ClientExit {
  id: string;
  tech: string;
  name: string;
  tipo: string;
  to: string | null; // null = submission
  pts: number;
  mod: Mod;
  req: string[];
  href: string;
  sub?: string; // "Chave · Cotovelo"
  vid?: string; // technique page anchor of the first video showing this transition
}

export interface ClientGraph {
  start: string;
  states: Record<string, ClientState>;
  exits: Record<string, ClientExit[]>; // by origin state
  tipos: { id: string; label: string }[]; // group order
  cats: { id: string; label: string }[];
  mods: Record<Mod, string>;
  t: ReturnType<typeof explorerStrings>;
}

export const DEFAULT_START = 'em-pe/neutro';

export function toClientGraph(g: Graph, lang: Lang): ClientGraph {
  const ctlName = (id: string) => tx(g.control.get(id)?.data.nome, lang) || id;

  const states: Record<string, ClientState> = {};
  for (const id of allStates(g.positions)) {
    const { posicao, papel } = parseState(id);
    const p = g.position.get(posicao)!;
    states[id] = {
      id,
      pos: posicao,
      role: papel,
      name: tx(p.data.nome, lang),
      roleLabel: label(papelLabel, papel, lang),
      cat: p.data.categoria,
      catLabel: label(categoriaLabel, p.data.categoria, lang),
      dom: p.data.papeis[papel]!.dominancia,
      mod: p.data.modalidade,
      controls: p.data.controles_definidores.map((r) => ctlName(r.id)),
      href: href.position(lang, posicao),
    };
  }

  const exits: Record<string, ClientExit[]> = {};
  for (const tr of g.transitions) {
    const tech = g.technique.get(tr.tecnica)!.data;
    const sub = tech.finalizacao;
    const vi = tech.midia.videos.findIndex((v) => v.transicao === tr.id);
    (exits[tr.de] ??= []).push({
      id: tr.id,
      tech: tr.tecnica,
      name: tx(tech.nome, lang),
      tipo: tech.tipo,
      to: tr.para,
      pts: tr.pontos,
      mod: tr.modalidade,
      req: tr.exige.map((r) => ctlName(r.id)),
      href: href.technique(lang, tr.tecnica),
      ...(vi >= 0 && { vid: `${href.technique(lang, tr.tecnica)}#video-${vi}` }),
      ...(sub && { sub: `${label(finalizacaoTipoLabel, sub.tipo, lang)} · ${label(alvoLabel, sub.alvo, lang)}` }),
    });
  }
  for (const list of Object.values(exits)) list.sort((a, b) => b.pts - a.pts || a.name.localeCompare(b.name, lang));

  // Standing is the natural start; until standing techniques exist, start where the most paths leave.
  const busiest = Object.keys(exits).sort((a, b) => exits[b].length - exits[a].length)[0];
  const start = outgoing(g.transitions, DEFAULT_START).length || !busiest ? DEFAULT_START : busiest;

  return {
    start,
    states,
    exits,
    tipos: Object.keys(tipoPlural).map((id) => ({ id, label: label(tipoPlural, id, lang) })),
    cats: categoriaOrder.map((id) => ({ id, label: label(categoriaLabel, id, lang) })),
    mods: { kimono: label(modalidadeLabel, 'kimono', lang), 'sem-kimono': label(modalidadeLabel, 'sem-kimono', lang), ambos: label(modalidadeLabel, 'ambos', lang) },
    t: explorerStrings(lang),
  };
}

export const loadClientGraph = async (lang: Lang) => toClientGraph(await loadGraph(), lang);
