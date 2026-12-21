import type { Lang } from './ui';

// Strings for the home narrative (Hero, Concept, DominanceLadder).
// {name} placeholders are filled by hs(lang)(key, { name: value }).
const home = {
  en: {
    'hero.eyebrow': 'Brazilian Jiu-Jitsu, mapped',
    'hero.title.1': 'Jiu-jitsu',
    'hero.title.2': 'is logic.',
    'hero.lead':
      'Every position is a state. Every technique is a path from one state to the next. Learn the map, and the chaos on the mat turns into choices.',
    'hero.cta.explore': 'Explore the flow',
    'hero.cta.techniques': 'Browse techniques',
    'hero.scroll': 'Scroll',
    'hero.caption': 'Fig. 1 — The belt unties into the map',
    'hero.map.label': 'A black belt that unties into a map of positions: {list}.',

    'concept.eyebrow': '01 — The model',
    'concept.title': 'Three ideas explain the whole game.',
    'concept.lead':
      'From the outside, jiu-jitsu looks like two people wrestling at random. On the mat it is closer to chess. Every position gives each player a role. Every technique starts somewhere and leads somewhere. And nothing works without the right grips. Once you see the rules, you can read the fight.',
    'concept.beat1.kicker': 'State',
    'concept.beat1.title': 'Position + role',
    'concept.beat1.body':
      'A position alone says little. {pos} is a weapon from the bottom and a puzzle from the top. So every state names both: where you are, and which side you are on.',
    'concept.beat2.kicker': 'Transition',
    'concept.beat2.title': 'Technique',
    'concept.beat2.body':
      'A technique is a path between two states. The {tech} starts in {from} ({fromRole}) and ends in {to} ({toRole}): {pts} points. Grips are its preconditions: without them, the path does not exist.',
    'concept.beat2.requires': 'Requires',
    'concept.beat3.kicker': 'End',
    'concept.beat3.body':
      'Some paths do not lead to another position: they end the fight. From {from}, the {tech} is one of them. Every path on the map is, in the end, a way to get here.',
    'concept.end': 'Fight over',
    'concept.points': '+{n} pts',
    'concept.dominance': 'Dominance {n}/10',
    'concept.diagram.label': 'Diagram: {a} → {t1} → {b} → {t2} → fight over.',
    'stats.title': 'The map today',
    'stats.positions': 'Positions',
    'stats.techniques': 'Techniques',
    'stats.transitions': 'Transitions',
    'stats.controls': 'Grips & controls',
    'stats.note': '…and counting. Every node and every line on this site comes from the same data.',

    'ladder.eyebrow': '02 — The climb',
    'ladder.title': 'The dominance ladder',
    'ladder.lead':
      'A fight is a climb. Every rung gives you more control, and the scoreboard pays for each one. At the top, there is only one thing left to do.',
    'ladder.score': 'Score',
    'ladder.pts': 'pts',
    'ladder.total': 'Score {n}',
    'ladder.dominance': 'Dominance {n}/10',
    'ladder.over': 'Fight over',
    'ladder.start': 'Start',
    'ladder.zero': 'No points',
    'ladder.more': '+{n}',
    'ladder.guard': 'Guard',
    'ladder.live': '{rung}. Score: {score}.',
    'ladder.liveOver': '{rung}. Fight over.',
    'ladder.note.em-pe': 'Everyone starts here. Neutral ground: nobody controls anybody yet.',
    'ladder.note.guarda': 'Take them down for 2, or pull guard for nothing. Either way, their legs are now the wall between you.',
    'ladder.note.meia-guarda': 'Half the wall is down. One leg is still trapped: no points yet, but you are winning ground.',
    'ladder.note.passagem': 'Past the legs, chest to chest. 3 points for the pass; knee on belly scores 2 more.',
    'ladder.note.montada': 'Sitting on top. Gravity works for you and every escape costs them energy. 4 points.',
    'ladder.note.costas': 'Hooks in, seat belt on. They cannot see you and cannot attack you. 4 points.',
    'ladder.note.finalizacao': 'The tap. Points stop mattering: the fight is over.',
  },
  pt: {
    'hero.eyebrow': 'O jiu-jitsu brasileiro, mapeado',
    'hero.title.1': 'Jiu-jitsu',
    'hero.title.2': 'é lógica.',
    'hero.lead':
      'Cada posição é um estado. Cada técnica é um caminho de um estado para o próximo. Aprenda o mapa, e o caos do tatame vira escolha.',
    'hero.cta.explore': 'Explorar o fluxo',
    'hero.cta.techniques': 'Ver técnicas',
    'hero.scroll': 'Role',
    'hero.caption': 'Fig. 1 — A faixa se desfaz no mapa',
    'hero.map.label': 'Uma faixa preta que se desfaz em um mapa de posições: {list}.',

    'concept.eyebrow': '01 — O modelo',
    'concept.title': 'Três ideias explicam o jogo inteiro.',
    'concept.lead':
      'De fora, o jiu-jitsu parece duas pessoas se agarrando ao acaso. No tatame, ele está mais perto do xadrez. Cada posição dá um papel para cada lutador. Cada técnica começa em algum lugar e leva a algum lugar. E nada funciona sem as pegadas certas. Quando você enxerga as regras, consegue ler a luta.',
    'concept.beat1.kicker': 'Estado',
    'concept.beat1.title': 'Posição + papel',
    'concept.beat1.body':
      'Uma posição sozinha diz pouco. {pos} é arma para quem está por baixo e problema para quem está por cima. Por isso todo estado diz as duas coisas: onde você está e de que lado está.',
    'concept.beat2.kicker': 'Transição',
    'concept.beat2.title': 'Técnica',
    'concept.beat2.body':
      'Uma técnica é um caminho entre dois estados. A {tech} começa na {from} ({fromRole}) e termina na {to} ({toRole}): {pts} pontos. As pegadas são as pré-condições: sem elas, o caminho não existe.',
    'concept.beat2.requires': 'Exige',
    'concept.beat3.kicker': 'Fim',
    'concept.beat3.body':
      'Alguns caminhos não levam a outra posição: eles acabam com a luta. Da {from}, o {tech} é um deles. Todo caminho do mapa é, no fim, um jeito de chegar aqui.',
    'concept.end': 'Fim da luta',
    'concept.points': '+{n} pts',
    'concept.dominance': 'Dominância {n}/10',
    'concept.diagram.label': 'Diagrama: {a} → {t1} → {b} → {t2} → fim da luta.',
    'stats.title': 'O mapa hoje',
    'stats.positions': 'Posições',
    'stats.techniques': 'Técnicas',
    'stats.transitions': 'Transições',
    'stats.controls': 'Pegadas e controles',
    'stats.note': '…e contando. Cada ponto e cada linha deste site vêm dos mesmos dados.',

    'ladder.eyebrow': '02 — A escalada',
    'ladder.title': 'A escada da dominância',
    'ladder.lead':
      'A luta é uma escalada. Cada degrau dá mais controle, e o placar paga por cada um. No topo, só resta uma coisa a fazer.',
    'ladder.score': 'Placar',
    'ladder.pts': 'pts',
    'ladder.total': 'Placar {n}',
    'ladder.dominance': 'Dominância {n}/10',
    'ladder.over': 'Fim da luta',
    'ladder.start': 'Início',
    'ladder.zero': 'Sem pontos',
    'ladder.more': '+{n}',
    'ladder.guard': 'Guarda',
    'ladder.live': '{rung}. Placar: {score}.',
    'ladder.liveOver': '{rung}. Fim da luta.',
    'ladder.note.em-pe': 'Todo mundo começa aqui. Terreno neutro: ninguém controla ninguém ainda.',
    'ladder.note.guarda': 'Derrube e ganhe 2, ou puxe para a guarda sem pontuar. De qualquer jeito, as pernas dele agora são o muro entre vocês.',
    'ladder.note.meia-guarda': 'Metade do muro caiu. Uma perna ainda está presa: sem pontos, mas você está ganhando terreno.',
    'ladder.note.passagem': 'Passou as pernas, peito com peito. 3 pontos pela passagem; joelho na barriga vale mais 2.',
    'ladder.note.montada': 'Sentado por cima. A gravidade trabalha a seu favor e cada fuga custa energia a ele. 4 pontos.',
    'ladder.note.costas': 'Ganchos dentro, cinto de segurança. Ele não te vê e não consegue te atacar. 4 pontos.',
    'ladder.note.finalizacao': 'Bateu. Os pontos deixam de importar: a luta acabou.',
  },
} satisfies Record<Lang, Record<string, string>>;

export type HomeKey = keyof (typeof home)['en'];
// compile-time check: every English key also exists in Portuguese
home.pt satisfies Record<HomeKey, string>;

export const hs =
  (lang: Lang) =>
  (key: HomeKey, vars: Record<string, string | number> = {}) =>
    home[lang][key].replace(/\{(\w+)\}/g, (m, k: string) => String(vars[k] ?? m));

/** "Guarda fechada" -> "guarda fechada", for names used mid-sentence. */
export const lcFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
