export const languages = { en: 'English', pt: 'Português' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
export const langs = Object.keys(languages) as Lang[];

// Shared interface strings (header, footer, common words). Feature-specific
// strings live next to their feature in src/i18n/<feature>.ts.
const ui = {
  en: {
    'site.title': 'The BJJ Flow',
    'site.tagline': 'The logic behind Brazilian Jiu-Jitsu',
    'site.description': 'Brazilian Jiu-Jitsu as a map: positions are states, techniques are the paths between them.',
    'nav.home': 'Home',
    'nav.positions': 'Positions',
    'nav.techniques': 'Techniques',
    'nav.fundamentals': 'Fundamentals',
    'nav.main': 'Main',
    'lang.switch': 'Language',
    'theme.toggle': 'Toggle theme',
    'theme.dark': 'Black belt (dark)',
    'theme.light': 'Gi (light)',
    'footer.note': 'Content reviewed on the mats.',
    'footer.by': 'Made by',
    'footer.source': 'Source code',
    'skip': 'Skip to content',
    'contrib.title': 'Something missing or wrong?',
    'contrib.body': 'A technique, a detail, a better video. This map is open source and grows with the people who train.',
    'contrib.cta': 'Click here to contribute',
    'contrib.close': 'Close',
    'donate.eyebrow': 'Keep the map alive',
    'donate.q1': 'Nobody gets better alone on the mat.',
    'donate.a1': 'Every black belt is a white belt that somebody kept helping up. If this map helped you understand the game a little better, help keep it free for the next one.',
    'donate.q2': 'A black belt is a white belt who never quit.',
    'donate.a2': 'This project won’t quit either: hours of video mapped minute by minute, free, no ads. If it helped you, consider chipping in.',
    'donate.q3': 'Oss is respect, effort and gratitude.',
    'donate.a3': 'If any of this saved you a few rounds of being smashed, a small contribution keeps the videos, the hosting and the next techniques coming.',
    'donate.cta': 'Support the project',
    'donate.star': 'Give it a star on GitHub',
    'footer.donate': 'Support the project',
    'sup.title': 'Support the project',
    'sup.lead': 'The BJJ Flow is free, ad-free and made by someone who trains. Donations pay for hosting, the domain and the hours spent mapping every video minute by minute.',
    'sup.github': 'Monthly or one-time, by card. GitHub takes no fee.',
    'sup.kofi': 'One-time, by card or PayPal. Good for anywhere in the world.',
    'sup.pix': 'Instant, no fee, from any Brazilian bank app. Scan the QR code or copy the code and pay any amount.',
    'sup.pixTo': 'Receiver',
    'sup.copy': 'Copy Pix code',
    'sup.key': 'Key',
    'sup.qr': 'Pix QR code',
    'sup.copied': 'Copied',
    'sup.free': 'No money? Starring the repository and sharing the site with your academy helps just as much.',
  },
  pt: {
    'site.title': 'The BJJ Flow',
    'site.tagline': 'A lógica por trás do jiu-jitsu brasileiro',
    'site.description': 'O jiu-jitsu brasileiro como um mapa: posições são estados, técnicas são os caminhos entre eles.',
    'nav.home': 'Início',
    'nav.positions': 'Posições',
    'nav.techniques': 'Técnicas',
    'nav.fundamentals': 'Fundamentos',
    'nav.main': 'Principal',
    'lang.switch': 'Idioma',
    'theme.toggle': 'Alternar tema',
    'theme.dark': 'Faixa preta (escuro)',
    'theme.light': 'Kimono (claro)',
    'footer.note': 'Conteúdo revisado no tatame.',
    'footer.by': 'Feito por',
    'footer.source': 'Código-fonte',
    'skip': 'Pular para o conteúdo',
    'contrib.title': 'Falta alguma coisa ou tem algo errado?',
    'contrib.body': 'Uma técnica, um detalhe, um vídeo melhor. Este mapa é aberto e cresce com quem treina.',
    'contrib.cta': 'Clique aqui para contribuir',
    'contrib.close': 'Fechar',
    'donate.eyebrow': 'Ajude o mapa a seguir de pé',
    'donate.q1': 'No tatame, ninguém evolui sozinho.',
    'donate.a1': 'Todo faixa preta é um faixa branca que alguém ajudou a levantar. Se este mapa te ajudou a entender um pouco mais do jogo, ajude a mantê-lo gratuito para o próximo.',
    'donate.q2': 'Faixa preta é um faixa branca que nunca desistiu.',
    'donate.a2': 'Este projeto também não desiste: horas de vídeo mapeadas minuto a minuto, de graça e sem anúncios. Se te ajudou, cogite apoiar com qualquer valor.',
    'donate.q3': 'Oss é respeito, esforço e gratidão.',
    'donate.a3': 'Se algo aqui te poupou de alguns rolas sendo amassado, uma pequena contribuição mantém os vídeos, a hospedagem e as próximas técnicas chegando.',
    'donate.cta': 'Apoiar o projeto',
    'donate.star': 'Deixe uma estrela no GitHub',
    'footer.donate': 'Apoie o projeto',
    'sup.title': 'Apoie o projeto',
    'sup.lead': 'O The BJJ Flow é gratuito, sem anúncios e feito por quem treina. As doações pagam a hospedagem, o domínio e as horas mapeando cada vídeo minuto a minuto.',
    'sup.github': 'Mensal ou única, no cartão. O GitHub não cobra taxa.',
    'sup.kofi': 'Doação única, no cartão ou PayPal. Bom para quem está fora do Brasil.',
    'sup.pix': 'Na hora, sem taxa, de qualquer banco. Leia o QR code ou copie o código e mande qualquer valor.',
    'sup.pixTo': 'Recebedor',
    'sup.copy': 'Copiar Pix copia e cola',
    'sup.key': 'Chave',
    'sup.qr': 'QR code do Pix',
    'sup.copied': 'Copiada',
    'sup.free': 'Sem grana agora? Deixar uma estrela no repositório e mostrar o site para a sua academia ajuda do mesmo jeito.',
  },
} satisfies Record<Lang, Record<string, string>>;

export const t = (lang: Lang) => (key: keyof (typeof ui)['en']) => ui[lang][key];

/** Same path in the other language: /en/x -> /pt/x */
export const switchLang = (path: string, to: Lang) => path.replace(/^\/(en|pt)(?=\/|$)/, `/${to}`);

/** Content text field ({ pt, en }) in the given language. */
export const tx = (text: { pt: string; en: string } | undefined, lang: Lang) => text?.[lang] ?? '';

/** Route helpers: URL segments stay in Portuguese in both languages (decision). */
export const href = {
  home: (lang: Lang) => `/${lang}/`,
  positions: (lang: Lang) => `/${lang}/posicoes/`,
  position: (lang: Lang, id: string) => `/${lang}/posicoes/${id}/`,
  techniques: (lang: Lang) => `/${lang}/tecnicas/`,
  technique: (lang: Lang, id: string) => `/${lang}/tecnicas/${id}/`,
  fundamentals: (lang: Lang) => `/${lang}/fundamentos/`,
  support: (lang: Lang) => `/${lang}/apoie/`,
};
