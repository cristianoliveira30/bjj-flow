import type { Video } from '../content.config';
import type { Lang } from './ui';

// Content of /fundamentos/: interface strings (fu) plus the editorial data, every text in { pt, en }.
// Belt rules follow the IBJJF graduation system (ibjjf.com/graduation-system); history entries only
// carry facts that were checked against at least one public source (see the commit message).
type T = { pt: string; en: string };

const strings = {
  en: {
    title: 'Fundamentals',
    eyebrow: 'Before the map · Fundamentals',
    intro:
      'The map shows where you can go. This page shows why it works: the principles behind every technique, what each belt means, how to behave on the mats, what never to do, and where it all came from.',
    toc: 'On this page',
    'toc.teoria': 'Theory',
    'toc.faixas': 'Belts',
    'toc.boas': 'Good practices',
    'toc.mas': "Don'ts",
    'toc.historia': 'History',
    'toc.assistir': 'Watch',
    'toc.pegadas': 'Grips',
    'pegadas.title': 'Grips',
    'pegadas.lead': 'Before any technique there is a hand holding something. How you hold changes how long your forearm lasts and how hard it is to break your grip.',
    'pegadas.vacaTitle': 'And the “mão de vaca”?',
    'pegadas.vacaBody': 'It sounds like a grip, but it is a submission: the wristlock. The grip is only the setup: you trap their hand against your body and bend the wrist.',
    'pegadas.vacaLink': 'See the wristlock',
    'assistir.title': 'Watch',
    'assistir.lead': 'Short lessons on principles, not techniques: how to train and why posture comes first.',

    'teoria.title': 'Theory',
    'teoria.lead': 'Jiu-jitsu is not a list of moves. It is a handful of principles, applied over and over.',
    'teoria.ladder': 'The positional hierarchy',
    'teoria.ladderHint': 'Each step only makes sense once the previous one is secure.',
    'teoria.state.title': 'The game as a state machine',
    'teoria.state.body':
      'Put the principles together and you get the idea behind this site: a position plus your role in it is a state; a technique is a transition from one state to another; grips and controls are the conditions for that transition to exist. You do not memorise moves, you learn the map.',
    'teoria.state.explore': 'Open the explorer',
    'teoria.state.positions': 'See every position',

    'faixas.title': 'Belts',
    'faixas.lead':
      'The belt tells you how long and how well someone has trained. It is given by the professor; the IBJJF sets minimum ages and minimum times so that belts mean the same thing in every academy that follows it.',
    'faixas.adult': 'Adult belts',
    'faixas.adultHint': 'From 16 years old. Coloured belts can get up to four stripes (degrees) before the next belt.',
    'faixas.minAge': 'Minimum age',
    'faixas.minTime': 'Minimum time before the next belt',
    'faixas.noMin': 'No minimum',
    'faixas.year': '{n} year',
    'faixas.years': '{n} years',
    'faixas.black': 'Black belt degrees',
    'faixas.blackHint':
      'The black belt is not the end: it gains degrees with years of practice and teaching. After the sixth degree come the coral and red belts, held by very few people.',
    'faixas.kids': 'Kids belts',
    'faixas.kidsHint':
      'From 4 to 15 years old, kids follow their own ladder. Each colour comes in three steps: with a white stripe, plain, and with a black stripe.',
    'faixas.from': 'from {n} years',
    'faixas.kidsTo16':
      'At 16 the student moves to the adult system. Depending on the kids belt they hold, the professor may promote them straight to blue (and, from green, to purple).',
    'faixas.source': 'Source: IBJJF graduation system.',
    'faixas.filterLink': 'Filter techniques by belt',

    'boas.title': 'Good practices',
    'boas.lead': 'What keeps you, and the people you train with, on the mats for years.',
    'mas.title': "What not to do",
    'mas.lead': 'Bad habits get people hurt and make academies worse. Most of them come from ego.',
    do: 'Do',
    dont: "Don't",

    'historia.title': 'History',
    'historia.lead': 'From Japanese judo to a Brazilian art that spread around the world.',
    'historia.today': 'Today',
  },
  pt: {
    title: 'Fundamentos',
    eyebrow: 'Antes do mapa · Fundamentos',
    intro:
      'O mapa mostra para onde você pode ir. Esta página mostra por que funciona: os princípios por trás de cada técnica, o que cada faixa significa, como se comportar no tatame, o que nunca fazer e de onde tudo isso veio.',
    toc: 'Nesta página',
    'toc.teoria': 'Teoria',
    'toc.faixas': 'Faixas',
    'toc.boas': 'Boas práticas',
    'toc.mas': 'O que não fazer',
    'toc.historia': 'História',
    'toc.assistir': 'Para assistir',
    'toc.pegadas': 'Pegadas',
    'pegadas.title': 'Pegadas',
    'pegadas.lead': 'Antes de qualquer técnica existe uma mão segurando alguma coisa. O jeito de segurar muda quanto tempo o antebraço aguenta e quão difícil é quebrar a sua pegada.',
    'pegadas.vacaTitle': 'E a mão de vaca?',
    'pegadas.vacaBody': 'Parece nome de pegada, mas é finalização: a chave de punho. A pegada é só a preparação: você prende a mão dele contra o seu corpo e dobra o punho.',
    'pegadas.vacaLink': 'Ver a mão de vaca',
    'assistir.title': 'Para assistir',
    'assistir.lead': 'Aulas curtas sobre princípios, não técnicas: como treinar e por que a postura vem primeiro.',

    'teoria.title': 'Teoria',
    'teoria.lead': 'Jiu-jitsu não é uma lista de golpes. É um punhado de princípios, aplicados o tempo todo.',
    'teoria.ladder': 'A hierarquia de posições',
    'teoria.ladderHint': 'Cada degrau só faz sentido quando o anterior está garantido.',
    'teoria.state.title': 'O jogo como máquina de estados',
    'teoria.state.body':
      'Junte os princípios e você chega à ideia deste site: uma posição mais o seu papel nela é um estado; uma técnica é a transição de um estado para outro; pegadas e controles são as condições para essa transição existir. Você não decora golpes, você aprende o mapa.',
    'teoria.state.explore': 'Abrir o explorador',
    'teoria.state.positions': 'Ver todas as posições',

    'faixas.title': 'Faixas',
    'faixas.lead':
      'A faixa diz há quanto tempo e quão bem alguém treina. Quem dá a faixa é o professor; a IBJJF define idades e tempos mínimos para que a faixa signifique o mesmo em toda academia que segue o sistema.',
    'faixas.adult': 'Faixas adultas',
    'faixas.adultHint': 'A partir dos 16 anos. As faixas coloridas podem receber até quatro graus (listras) antes da próxima.',
    'faixas.minAge': 'Idade mínima',
    'faixas.minTime': 'Tempo mínimo até a próxima',
    'faixas.noMin': 'Sem mínimo',
    'faixas.year': '{n} ano',
    'faixas.years': '{n} anos',
    'faixas.black': 'Graus da faixa preta',
    'faixas.blackHint':
      'A faixa preta não é o fim: ela ganha graus com anos de prática e ensino. Depois do sexto grau vêm as faixas coral e vermelha, de pouquíssimas pessoas.',
    'faixas.kids': 'Faixas infantis',
    'faixas.kidsHint':
      'Dos 4 aos 15 anos, as crianças seguem uma escada própria. Cada cor tem três etapas: com listra branca, lisa e com listra preta.',
    'faixas.from': 'a partir de {n} anos',
    'faixas.kidsTo16':
      'Aos 16 anos o aluno passa para o sistema adulto. Dependendo da faixa infantil, o professor pode graduá-lo direto para azul (e, a partir da verde, para roxa).',
    'faixas.source': 'Fonte: sistema de graduação da IBJJF.',
    'faixas.filterLink': 'Filtrar técnicas por faixa',

    'boas.title': 'Boas práticas',
    'boas.lead': 'O que mantém você, e quem treina com você, no tatame por muitos anos.',
    'mas.title': 'O que não fazer',
    'mas.lead': 'Maus hábitos machucam gente e pioram a academia. Quase todos vêm do ego.',
    do: 'Faça',
    dont: 'Não faça',

    'historia.title': 'História',
    'historia.lead': 'Do judô japonês a uma arte brasileira que se espalhou pelo mundo.',
    'historia.today': 'Hoje',
  },
} satisfies Record<Lang, Record<string, string>>;

export type FuKey = keyof (typeof strings)['en'];
export const fu = (lang: Lang) => (key: FuKey, vars: Record<string, string | number> = {}) =>
  strings[lang][key].replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));

/* ---------------------------------------------------------------- theory */

export const principles: { title: T; text: T }[] = [
  {
    title: { pt: 'Posição antes da finalização', en: 'Position before submission' },
    text: {
      pt: 'Finalizar de uma posição instável é apostar. Primeiro estabilize o controle, depois ataque: se a finalização falhar, você continua por cima.',
      en: 'Submitting from an unstable position is a gamble. Secure control first, then attack: if the submission fails, you are still on top.',
    },
  },
  {
    title: { pt: 'Base', en: 'Base' },
    text: {
      pt: 'Apoios largos e quadril baixo. Base é o que impede você de ser raspado ou derrubado; quem tira a base do outro abre caminho para tudo.',
      en: 'Wide points of contact and low hips. Base is what keeps you from being swept or taken down; break the other person’s base and everything opens up.',
    },
  },
  {
    title: { pt: 'Postura', en: 'Posture' },
    text: {
      pt: 'Coluna alinhada e cabeça erguida. Dentro da guarda, quem perde a postura vira alvo de estrangulamentos, chaves e raspagens.',
      en: 'Spine aligned, head up. Inside the guard, whoever loses posture becomes a target for chokes, locks and sweeps.',
    },
  },
  {
    title: { pt: 'Alavanca', en: 'Leverage' },
    text: {
      pt: 'Use o corpo inteiro contra uma parte do corpo do outro: quadril contra braço, perna contra ombro. É assim que o menor vence o maior.',
      en: 'Use your whole body against one part of theirs: hips against an arm, a leg against a shoulder. That is how the smaller person beats the bigger one.',
    },
  },
  {
    title: { pt: 'Pegadas e controles', en: 'Grips and controls' },
    text: {
      pt: 'Toda técnica tem pré-condições: uma pegada na gola, um gancho, um underhook. Sem elas a técnica não existe; por isso a luta de pegadas vem antes de tudo.',
      en: 'Every technique has preconditions: a collar grip, a hook, an underhook. Without them the technique does not exist, which is why the grip fight comes first.',
    },
  },
  {
    title: { pt: 'Guarda e passagem', en: 'Guard and passing' },
    text: {
      pt: 'O centro do jiu-jitsu: quem está por baixo usa as pernas para controlar, raspar e finalizar; quem está por cima precisa vencer as pernas para chegar ao controle.',
      en: 'The heart of jiu-jitsu: the bottom player uses the legs to control, sweep and submit; the top player has to get past the legs to reach control.',
    },
  },
  {
    title: { pt: 'Fugas', en: 'Escapes' },
    text: {
      pt: 'Primeiro sobreviva, depois escape. Enquadramentos (frames), fuga de quadril e ponte criam o espaço que a força dos braços nunca cria.',
      en: 'Survive first, then escape. Frames, hip escapes (shrimping) and bridges create the space that arm strength never will.',
    },
  },
  {
    title: { pt: 'Economia de energia', en: 'Energy economy' },
    text: {
      pt: 'Respire, use a estrutura do esqueleto em vez de músculo e não brigue força contra força. Quem gasta menos decide o fim da luta.',
      en: 'Breathe, use your skeleton instead of your muscles, and never meet strength with strength. Whoever spends less decides how the fight ends.',
    },
  },
  {
    title: { pt: 'Ação e reação', en: 'Action and reaction' },
    text: {
      pt: 'Todo ataque provoca uma defesa, e toda defesa abre outra coisa. Ameaçar uma técnica para entrar na seguinte é o que torna o jogo encadeado.',
      en: 'Every attack triggers a defence, and every defence opens something else. Threatening one technique to set up the next is what makes the game flow.',
    },
  },
];

/** Positional hierarchy, bottom to top; the last step is the submission (red = fight ends). */
export const hierarchy: T[] = [
  { pt: 'Sobreviver', en: 'Survive' },
  { pt: 'Escapar', en: 'Escape' },
  { pt: 'Guarda', en: 'Guard' },
  { pt: 'Passar', en: 'Pass' },
  { pt: 'Controlar', en: 'Control' },
  { pt: 'Finalizar', en: 'Submit' },
];

/* ----------------------------------------------------------------- belts */

export type BeltPaint = { fill: string; stripe?: string; bar?: string; pattern?: [string, string] };

/** Adult ladder (IBJJF). Minimum ages live in terms.ts (faixaIdadeMin), shared with the technique filter. */
export const adultBelts: { id: string; minYears?: number; paint: BeltPaint; meaning: T }[] = [
  {
    id: 'branca',
    paint: { fill: 'var(--belt-white)', bar: 'var(--belt-black)' },
    meaning: {
      pt: 'Aprender a sobreviver: fuga de quadril, ponte, defesa, o nome das posições e a etiqueta do tatame.',
      en: 'Learning to survive: hip escapes, bridges, defence, the names of the positions and mat etiquette.',
    },
  },
  {
    id: 'azul',
    minYears: 2,
    paint: { fill: 'var(--belt-blue)', bar: 'var(--belt-black)' },
    meaning: {
      pt: 'Domina o básico e tem defesa e fugas sólidas. Começa a construir um jogo.',
      en: 'Owns the basics, with solid defence and escapes. Starts building a game.',
    },
  },
  {
    id: 'roxa',
    minYears: 1.5,
    paint: { fill: 'var(--belt-purple)', bar: 'var(--belt-black)' },
    meaning: {
      pt: 'Tem um jogo próprio e encadeia técnicas. Muitas vezes já ajuda a ensinar.',
      en: 'Has a game of their own and chains techniques together. Often helps teach.',
    },
  },
  {
    id: 'marrom',
    minYears: 1,
    paint: { fill: 'var(--belt-brown)', bar: 'var(--belt-black)' },
    meaning: {
      pt: 'Refinamento: fecha os buracos do jogo, ganha pressão e timing.',
      en: 'Refinement: closes the holes in the game, gains pressure and timing.',
    },
  },
  {
    id: 'preta',
    paint: { fill: 'var(--belt-black)', bar: 'var(--red)' },
    meaning: {
      pt: 'Domínio dos fundamentos e capacidade de ensinar. Para muitos, o começo de verdade.',
      en: 'Mastery of the fundamentals and the ability to teach. For many, the real beginning.',
    },
  },
];

// Not belt tokens: coral/red belts and kids colours appear only on this page, always meaning a belt.
const RED_BELT = '#b3202a';
const WHITE = 'var(--belt-white)';
const BLACK = 'var(--belt-black)';

export const blackDegrees: { label: T; detail: T; paint: BeltPaint; degrees?: number }[] = [
  { label: { pt: '1º a 3º grau', en: '1st to 3rd degree' }, detail: { pt: '3 anos em cada grau', en: '3 years at each degree' }, paint: { fill: BLACK, bar: 'var(--red)' }, degrees: 3 },
  { label: { pt: '4º a 6º grau', en: '4th to 6th degree' }, detail: { pt: '5 anos em cada grau', en: '5 years at each degree' }, paint: { fill: BLACK, bar: 'var(--red)' }, degrees: 6 },
  { label: { pt: 'Coral · 7º grau', en: 'Coral · 7th degree' }, detail: { pt: 'Vermelha e preta', en: 'Red and black' }, paint: { fill: BLACK, pattern: [RED_BELT, BLACK] } },
  { label: { pt: 'Coral · 8º grau', en: 'Coral · 8th degree' }, detail: { pt: 'Vermelha e branca', en: 'Red and white' }, paint: { fill: WHITE, pattern: [RED_BELT, WHITE] } },
  { label: { pt: 'Vermelha · 9º e 10º', en: 'Red · 9th and 10th' }, detail: { pt: 'A graduação mais alta', en: 'The highest rank' }, paint: { fill: RED_BELT } },
];

/** Kids ladder: each colour comes white-striped, plain and black-striped; all go up to 15. */
export const kidsBelts: { name: T; from: number; color: string }[] = [
  { name: { pt: 'Cinza', en: 'Grey' }, from: 4, color: '#8c8c8c' },
  { name: { pt: 'Amarela', en: 'Yellow' }, from: 7, color: '#e3b51f' },
  { name: { pt: 'Laranja', en: 'Orange' }, from: 10, color: '#e0691c' },
  { name: { pt: 'Verde', en: 'Green' }, from: 13, color: '#2d8a4e' },
];
export const kidsVariants: { stripe?: string; name: T }[] = [
  { stripe: WHITE, name: { pt: 'e branca', en: '& white' } },
  { name: { pt: '', en: '' } },
  { stripe: BLACK, name: { pt: 'e preta', en: '& black' } },
];

/* ------------------------------------------------------------- practices */

export type Practice = { title: T; text: T; link?: 'filter' };

export const goodPractices: Practice[] = [
  {
    title: { pt: 'Higiene em dia', en: 'Keep it clean' },
    text: {
      pt: 'Unhas das mãos e dos pés cortadas, kimono lavado depois de cada treino, banho antes e depois. Cubra cortes.',
      en: 'Short finger and toe nails, a gi washed after every session, a shower before and after. Cover any cuts.',
    },
  },
  {
    title: { pt: 'Chinelo fora do tatame', en: 'Footwear off the mat' },
    text: {
      pt: 'Nunca pise no tatame calçado, e nunca ande descalço fora dele: os pés trazem sujeira e fungos para onde rostos encostam.',
      en: 'Never step on the mat with shoes on, and never walk barefoot off it: feet carry dirt and fungus to where faces touch.',
    },
  },
  {
    title: { pt: 'Bata cedo', en: 'Tap early' },
    text: {
      pt: 'Bata com a mão (no parceiro ou no chão) ou fale, de forma clara, assim que a posição estiver perdida. Bater é aprender, não perder.',
      en: 'Tap with your hand (on your partner or the mat) or say it clearly as soon as the position is lost. Tapping is learning, not losing.',
    },
  },
  {
    title: { pt: 'Controle antes da velocidade', en: 'Control over speed' },
    text: {
      pt: 'Aplique finalizações devagar e com controle, dando tempo para o parceiro bater. Técnica limpa vale mais que pressa.',
      en: 'Apply submissions slowly and with control, giving your partner time to tap. Clean technique beats rushing.',
    },
  },
  {
    title: { pt: 'Cuide do parceiro', en: 'Look after your partner' },
    text: {
      pt: 'Ajuste a intensidade a quem está na sua frente: mais leve com iniciantes, com quem é menor e com quem está voltando de lesão.',
      en: 'Match the intensity to the person in front of you: lighter with beginners, smaller people and anyone coming back from injury.',
    },
  },
  {
    title: { pt: 'Avise sobre lesões', en: 'Speak up about injuries' },
    text: {
      pt: 'Diga ao professor e ao parceiro, antes do treino, se algo está machucado. Todo mundo treina melhor sabendo.',
      en: 'Tell your professor and your partner before training if something is hurt. Everyone trains better knowing.',
    },
  },
  {
    title: { pt: 'Treine posicional e drill', en: 'Positional rounds and drilling' },
    text: {
      pt: 'Repita a técnica sem resistência até ficar automática; depois teste em rolas que começam numa posição específica.',
      en: 'Repeat a technique without resistance until it is automatic, then test it in rounds that start from a specific position.',
    },
  },
  {
    title: { pt: 'Constância', en: 'Consistency' },
    text: {
      pt: 'Treinar duas ou três vezes por semana por anos vale mais que uma semana intensa e um mês parado.',
      en: 'Training two or three times a week for years beats one intense week followed by a month off.',
    },
  },
  {
    title: { pt: 'Aqueça e pergunte', en: 'Warm up and ask' },
    text: {
      pt: 'Chegue a tempo do aquecimento. Ficou em dúvida? Pergunte ao professor ou a uma faixa mais graduada.',
      en: 'Arrive in time for the warm-up. Unsure about something? Ask the professor or a higher belt.',
    },
  },
  {
    title: { pt: 'Etiqueta', en: 'Etiquette' },
    text: {
      pt: 'Cumprimente o professor e os colegas ao chegar, cumprimente o parceiro antes e depois de cada rola e peça licença para entrar ou sair do tatame durante a aula. O “OSS” é o cumprimento de respeito.',
      en: 'Greet the professor and teammates when you arrive, slap hands before and after every round, and ask before stepping on or off the mat during class. “OSS” is the greeting of respect.',
    },
  },
];

export const badPractices: Practice[] = [
  {
    title: { pt: 'Forçar a finalização', en: 'Cranking submissions' },
    text: {
      pt: 'Arrancar uma chave de uma vez não dá tempo de bater. É assim que cotovelos, joelhos e pescoços se machucam.',
      en: 'Snapping a lock on in one go leaves no time to tap. That is how elbows, knees and necks get hurt.',
    },
  },
  {
    title: { pt: 'Ignorar o tapinha', en: 'Ignoring the tap' },
    text: {
      pt: 'Bateu, soltou. Na hora. Na dúvida, solte também.',
      en: 'They tap, you let go. Immediately. When in doubt, let go too.',
    },
  },
  {
    title: { pt: 'Bater no chão (slam)', en: 'Slamming' },
    text: {
      pt: 'Levantar quem está na guarda e jogar contra o chão é proibido nas regras da IBJJF e pode causar lesão grave.',
      en: 'Lifting someone out of the guard and slamming them is illegal under IBJJF rules and can cause serious injury.',
    },
  },
  {
    title: { pt: 'Movimentos descontrolados', en: 'Spazzing' },
    text: {
      pt: 'Explosões sem direção, cotoveladas e joelhadas acidentais machucam mais do que qualquer técnica.',
      en: 'Aimless explosions, accidental elbows and knees hurt more people than any technique does.',
    },
  },
  {
    title: { pt: 'Treinar no ego', en: 'Training on ego' },
    text: {
      pt: 'Rolar a 100% em todo treino, não aceitar bater, querer ganhar o treino. O tatame é laboratório, não campeonato.',
      en: 'Going 100% every round, refusing to tap, trying to win practice. The mat is a lab, not a tournament.',
    },
  },
  {
    title: { pt: 'Chaves perigosas com iniciantes', en: 'Dangerous locks on beginners' },
    text: {
      pt: 'Pela IBJJF, várias finalizações só são permitidas a partir de certas faixas (a chave de calcanhar, por exemplo, só para marrom e preta no sem kimono). Respeite isso também no treino.',
      en: 'Under IBJJF rules, several submissions are only allowed from certain belts (heel hooks, for example, only for brown and black in no-gi). Respect that in training too.',
    },
    link: 'filter',
  },
  {
    title: { pt: 'Treinar doente ou com micose', en: 'Training sick or with skin infections' },
    text: {
      pt: 'Gripe, herpes, micose e impetigo passam de pele em pele. Fique em casa e trate antes de voltar.',
      en: 'Flu, herpes, ringworm and impetigo spread skin to skin. Stay home and get treated before coming back.',
    },
  },
  {
    title: { pt: 'Kimono sujo e acessórios', en: 'Dirty gi and accessories' },
    text: {
      pt: 'Nada de kimono usado duas vezes sem lavar, nem anéis, brincos, relógios ou piercings: arranham e prendem dedos.',
      en: 'No gi worn twice without washing, and no rings, earrings, watches or piercings: they scratch and catch fingers.',
    },
  },
  {
    title: { pt: 'Treinar machucado em silêncio', en: 'Training through injuries quietly' },
    text: {
      pt: 'Esconder uma lesão vira lesão maior. Adapte o treino ou descanse.',
      en: 'Hiding an injury turns it into a bigger one. Adapt your training or rest.',
    },
  },
  {
    title: { pt: 'Competir sem preparo', en: 'Competing unprepared' },
    text: {
      pt: 'Campeonato pede condicionamento, conhecer as regras da sua faixa e a liberação do professor. Não pule etapas.',
      en: 'Competing takes conditioning, knowing the rules for your belt and your professor’s go-ahead. Don’t skip steps.',
    },
  },
];

/* --------------------------------------------------------------- history */

export const timeline: { year: string; title: T; text: T }[] = [
  {
    year: '1882',
    title: { pt: 'Jigoro Kano funda o Kodokan', en: 'Jigoro Kano founds the Kodokan' },
    text: {
      pt: 'Em Tóquio, Kano reúne escolas de jujutsu num método com treino ao vivo e princípios claros: nasce o judô Kodokan.',
      en: 'In Tokyo, Kano combines jujutsu schools into a method built on live training and clear principles: Kodokan judo is born.',
    },
  },
  {
    year: '1914',
    title: { pt: 'Conde Koma chega ao Brasil', en: 'Count Koma arrives in Brazil' },
    text: {
      pt: 'Mitsuyo Maeda, judoca do Kodokan que lutava pelo mundo como “Conde Koma”, chega ao Brasil e, no ano seguinte, se fixa em Belém do Pará.',
      en: 'Mitsuyo Maeda, a Kodokan judoka who fought around the world as “Conde Koma”, arrives in Brazil and settles in Belém, Pará, the following year.',
    },
  },
  {
    year: '1917',
    title: { pt: 'Carlos Gracie aprende com Maeda', en: 'Carlos Gracie learns from Maeda' },
    text: {
      pt: 'Em Belém, o jovem Carlos Gracie começa a treinar com Maeda. Mais tarde ensina os irmãos Oswaldo, Gastão, George e Hélio.',
      en: 'In Belém, the young Carlos Gracie starts training with Maeda. He later teaches his brothers Oswaldo, Gastão, George and Hélio.',
    },
  },
  {
    year: '1925',
    title: { pt: 'Os Gracie no Rio de Janeiro', en: 'The Gracies in Rio de Janeiro' },
    text: {
      pt: 'Por volta de 1925, a família já ensina no Rio. Hélio, mais leve, adapta as técnicas priorizando a alavanca e o jogo no chão, e os desafios de vale-tudo tornam o estilo conhecido.',
      en: 'By around 1925 the family is teaching in Rio. Hélio, the lightest, adapts the techniques around leverage and groundwork, and open vale tudo challenges make the style famous.',
    },
  },
  {
    year: '1950',
    title: { pt: 'Oswaldo Fadda: a outra linhagem', en: 'Oswaldo Fadda: the other lineage' },
    text: {
      pt: 'Aluno de Luiz França, que aprendeu com Maeda, Fadda abre sua academia no subúrbio do Rio e ensina de graça em praças e praias. Sua escola fica famosa pelas chaves de pé.',
      en: 'A student of Luiz França, who learned from Maeda, Fadda opens his academy in Rio’s suburbs and teaches for free in parks and on beaches. His school becomes known for footlocks.',
    },
  },
  {
    year: '1951',
    title: { pt: 'Hélio Gracie x Kimura', en: 'Hélio Gracie vs Kimura' },
    text: {
      pt: 'No Maracanã, o judoca japonês Masahiko Kimura vence Hélio com um ude-garami. A chave passa a ser chamada de “kimura”.',
      en: 'At the Maracanã, Japanese judoka Masahiko Kimura beats Hélio with an ude-garami. The lock becomes known as the “kimura”.',
    },
  },
  {
    year: '1993',
    title: { pt: 'Royce vence o UFC 1', en: 'Royce wins UFC 1' },
    text: {
      pt: 'Em Denver, no evento cofundado por Rorion Gracie, Royce Gracie vence lutadores maiores de vários estilos. O mundo descobre o jiu-jitsu brasileiro.',
      en: 'In Denver, at the event co-founded by Rorion Gracie, Royce Gracie beats bigger fighters from several styles. The world discovers Brazilian Jiu-Jitsu.',
    },
  },
  {
    year: '1994',
    title: { pt: 'Nasce a CBJJ', en: 'The CBJJ is founded' },
    text: {
      pt: 'Carlos Gracie Jr. cria a Confederação Brasileira de Jiu-Jitsu, origem da IBJJF, que unifica regras, faixas e campeonatos.',
      en: 'Carlos Gracie Jr. creates the Brazilian Jiu-Jitsu Confederation, the origin of the IBJJF, which unifies rules, belts and tournaments.',
    },
  },
  {
    year: '1996',
    title: { pt: 'O primeiro Mundial', en: 'The first World Championship' },
    text: {
      pt: 'O Campeonato Mundial de Jiu-Jitsu estreia no Tijuca Tênis Clube, no Rio, e vira a principal competição de kimono.',
      en: 'The World Jiu-Jitsu Championship debuts at Tijuca Tênis Clube in Rio and becomes the main gi competition.',
    },
  },
  {
    year: '1998',
    title: { pt: 'ADCC e o sem kimono', en: 'ADCC and no-gi' },
    text: {
      pt: 'Em Abu Dhabi, o xeique Tahnoun bin Zayed Al Nahyan cria o ADCC, o grande torneio de grappling sem kimono.',
      en: 'In Abu Dhabi, Sheikh Tahnoun bin Zayed Al Nahyan creates ADCC, the major no-gi grappling tournament.',
    },
  },
];

export const today: T = {
  pt: 'Um esporte global, com e sem kimono, presente em academias do mundo inteiro, base de quase todo lutador de MMA e praticado por crianças, adultos e veteranos.',
  en: 'A global sport, gi and no-gi, taught in academies all over the world, a base for nearly every MMA fighter and practised by kids, adults and masters alike.',
};

// Theory clips for the "Watch" block. Same shape as the YAML videos (validated by the same schema in src/lib/graph.ts).
export const fundamentalsVideos: Video[] = [
  { youtube: 'O_C0YX_IYeQ', inicio: '36:24', fim: '37:25', canal: 'BJJconceitual', modalidade: 'kimono', idioma: 'pt',
    titulo: { pt: 'Treine uma posição por vez, do simples ao elaborado', en: 'Drill one position at a time, simple to complex' } },
  { youtube: 'pMpeSLi-q80', inicio: '3:27', fim: '4:50', canal: 'Felipe Siqueira Jiu Jitsu', modalidade: 'sem-kimono', idioma: 'pt',
    titulo: { pt: 'Quebrar a postura e pesar no oponente, mesmo por baixo', en: 'Break posture and put your weight on the opponent, even from the bottom' } },
  { youtube: 'pMpeSLi-q80', inicio: '5:51', fim: '7:44', canal: 'Felipe Siqueira Jiu Jitsu', modalidade: 'sem-kimono', idioma: 'pt',
    titulo: { pt: 'Não abra a guarda sem quebrar a postura: pendure-se no oponente', en: "Don't open your guard without breaking posture: hang on your opponent" } },
];

// Grip types for the Grips section. `figura` names the drawing in components/fundamentals/Grips.astro.
export type Grip = { id: string; figura: 'macaco' | 'alicate' | 'pistola' | 'c'; nome: T; modalidade: 'kimono' | 'ambos'; texto: T; uso: T };
export const grips: Grip[] = [
  {
    id: 'pegada-de-macaco', figura: 'macaco', modalidade: 'ambos',
    nome: { pt: 'Pegada de macaco', en: 'Monkey grip' },
    texto: { pt: 'Os quatro dedos fazem um gancho e o polegar fica do mesmo lado, sem fechar a mão.', en: 'The four fingers make a hook and the thumb stays on the same side, the hand never closes.' },
    uso: { pt: 'Pegadas rápidas e para poupar o antebraço: gola, faixa, atrás do joelho, nuca no sem kimono.', en: 'Quick grips that spare your forearm: collar, belt, behind the knee, the back of the neck in no-gi.' },
  },
  {
    id: 'pegada-de-alicate', figura: 'alicate', modalidade: 'kimono',
    nome: { pt: 'Pegada de alicate', en: 'Pinch grip' },
    texto: { pt: 'O polegar de um lado do pano e os dedos do outro, beliscando o tecido como um alicate.', en: 'Thumb on one side of the cloth and fingers on the other, pinching the fabric like pliers.' },
    uso: { pt: 'Na borda da manga e na calça, quando não dá tempo ou espaço de fechar a mão.', en: 'On the edge of the sleeve and the pants, when there is no time or room to close the hand.' },
  },
  {
    id: 'pegada-pistola', figura: 'pistola', modalidade: 'kimono',
    nome: { pt: 'Pegada pistola', en: 'Pistol grip' },
    texto: { pt: 'Junte a ponta da manga ou da calça e feche a mão em volta, como no cabo de uma pistola.', en: 'Bunch up the end of the sleeve or pants and close your fist around it, like the handle of a pistol.' },
    uso: { pt: 'Forte e difícil de quebrar: aranha, laço, De La Riva. Nunca coloque os dedos por dentro da manga ou da calça: é proibido pela IBJJF e quebra dedos.', en: 'Strong and hard to break: spider, lasso, De La Riva. Never put your fingers inside the sleeve or pants: it is illegal under IBJJF rules and breaks fingers.' },
  },
  {
    id: 'pegada-em-c', figura: 'c', modalidade: 'ambos',
    nome: { pt: 'Pegada em C', en: 'C-grip' },
    texto: { pt: 'Polegar de um lado e dedos do outro, a mão aberta em forma de C em volta do punho ou do tornozelo.', en: 'Thumb on one side and fingers on the other, the hand open in a C shape around the wrist or ankle.' },
    uso: { pt: 'A base do sem kimono: controle de punho, de tornozelo e de bíceps.', en: 'The foundation of no-gi: wrist, ankle and biceps control.' },
  },
];

