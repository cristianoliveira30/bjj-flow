import type { CollectionEntry } from 'astro:content';
import type { Lang } from './ui';

// Display labels for the enum values used in the content YAML.
// Keys are the data values (Portuguese); labels per language.
// Typed by the schema enums: a new enum value without a label fails `pnpm check`.
type Labels<K extends string = string> = Record<K, Record<Lang, string>>;
type Tech = CollectionEntry<'techniques'>['data'];
type Sub = NonNullable<Tech['finalizacao']>;
type Pos = CollectionEntry<'positions'>['data'];

export const papelLabel: Labels<keyof Pos['papeis']> = {
  cima: { pt: 'Por cima', en: 'Top' },
  baixo: { pt: 'Por baixo', en: 'Bottom' },
  atacante: { pt: 'Atacante', en: 'Attacker' },
  defensor: { pt: 'Defensor', en: 'Defender' },
  neutro: { pt: 'Neutro', en: 'Neutral' },
};

export const tipoLabel: Labels<Tech['tipo']> = {
  raspagem: { pt: 'Raspagem', en: 'Sweep' },
  passagem: { pt: 'Passagem', en: 'Guard pass' },
  finalizacao: { pt: 'Finalização', en: 'Submission' },
  fuga: { pt: 'Fuga', en: 'Escape' },
  queda: { pt: 'Queda', en: 'Takedown' },
  puxada: { pt: 'Puxada de guarda', en: 'Guard pull' },
  transicao: { pt: 'Transição', en: 'Transition' },
  'pegada-costas': { pt: 'Pegada de costas', en: 'Back take' },
  reposicao: { pt: 'Reposição de guarda', en: 'Guard recovery' },
  inversao: { pt: 'Inversão', en: 'Reversal' },
};

export const tipoPlural: Labels<Tech['tipo']> = {
  raspagem: { pt: 'Raspagens', en: 'Sweeps' },
  passagem: { pt: 'Passagens', en: 'Guard passes' },
  finalizacao: { pt: 'Finalizações', en: 'Submissions' },
  fuga: { pt: 'Fugas', en: 'Escapes' },
  queda: { pt: 'Quedas', en: 'Takedowns' },
  puxada: { pt: 'Puxadas de guarda', en: 'Guard pulls' },
  transicao: { pt: 'Transições', en: 'Transitions' },
  'pegada-costas': { pt: 'Pegadas de costas', en: 'Back takes' },
  reposicao: { pt: 'Reposições de guarda', en: 'Guard recoveries' },
  inversao: { pt: 'Inversões', en: 'Reversals' },
};

export const modalidadeLabel: Labels<Tech['transicoes'][number]['modalidade']> = {
  kimono: { pt: 'Kimono', en: 'Gi' },
  'sem-kimono': { pt: 'Sem kimono', en: 'No-gi' },
  ambos: { pt: 'Kimono e sem kimono', en: 'Gi & no-gi' },
};

export const faixaLabel: Labels<Tech['faixa_minima']> = {
  branca: { pt: 'Faixa branca', en: 'White belt' },
  azul: { pt: 'Faixa azul', en: 'Blue belt' },
  roxa: { pt: 'Faixa roxa', en: 'Purple belt' },
  marrom: { pt: 'Faixa marrom', en: 'Brown belt' },
  preta: { pt: 'Faixa preta', en: 'Black belt' },
};

export const categoriaLabel: Labels<Pos['categoria']> = {
  'em-pe': { pt: 'Em pé', en: 'Standing' },
  guarda: { pt: 'Guardas', en: 'Guards' },
  'meia-guarda': { pt: 'Meia-guarda', en: 'Half guard' },
  entrelacamento: { pt: 'Entrelaçamentos de perna', en: 'Leg entanglements' },
  tartaruga: { pt: 'Tartaruga', en: 'Turtle' },
  controle: { pt: 'Controles por cima', en: 'Top control' },
  costas: { pt: 'Costas', en: 'Back' },
};

export const controleTipoLabel: Labels<CollectionEntry<'controls'>['data']['tipo']> = {
  pegada: { pt: 'Pegada', en: 'Grip' },
  gancho: { pt: 'Gancho', en: 'Hook' },
  trava: { pt: 'Trava', en: 'Lock / frame' },
  underhook: { pt: 'Underhook', en: 'Underhook' },
  overhook: { pt: 'Overhook', en: 'Overhook' },
  pressao: { pt: 'Pressão', en: 'Pressure' },
  amarracao: { pt: 'Amarração', en: 'Tie-up' },
};

export const finalizacaoTipoLabel: Labels<Sub['tipo']> = {
  estrangulamento: { pt: 'Estrangulamento', en: 'Choke' },
  chave: { pt: 'Chave', en: 'Joint lock' },
  compressao: { pt: 'Compressão', en: 'Compression lock' },
};

export const alvoLabel: Labels<Sub['alvo']> = {
  pescoco: { pt: 'Pescoço', en: 'Neck' },
  ombro: { pt: 'Ombro', en: 'Shoulder' },
  cotovelo: { pt: 'Cotovelo', en: 'Elbow' },
  punho: { pt: 'Punho', en: 'Wrist' },
  joelho: { pt: 'Joelho', en: 'Knee' },
  tornozelo: { pt: 'Tornozelo', en: 'Ankle' },
  calcanhar: { pt: 'Calcanhar', en: 'Heel' },
  panturrilha: { pt: 'Panturrilha', en: 'Calf' },
};

/** Order used anywhere categories are listed (ladder bottom→top roughly). */
export const categoriaOrder = ['em-pe', 'guarda', 'meia-guarda', 'entrelacamento', 'tartaruga', 'controle', 'costas'] as const;
export const faixaOrder = ['branca', 'azul', 'roxa', 'marrom', 'preta'] as const;

/** IBJJF minimum age for each adult belt (white has none: kids start at 4). */
export const faixaIdadeMin: Record<string, number | undefined> = { azul: 16, roxa: 16, marrom: 18, preta: 19 };

export const label = (map: Labels, key: string, lang: Lang) => map[key]?.[lang] ?? key;
