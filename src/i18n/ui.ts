export const languages = { en: 'English', pt: 'Português' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
export const langs = Object.keys(languages) as Lang[];

// Shared interface strings (header, footer, common words). Feature-specific
// strings live next to their feature in src/i18n/<feature>.ts.
const ui = {
  en: {
    'site.title': 'BJJ Flow',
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
    'footer.note': 'Made by a practitioner. Content reviewed on the mats.',
    'footer.source': 'Source code',
    'skip': 'Skip to content',
  },
  pt: {
    'site.title': 'BJJ Flow',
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
    'footer.note': 'Feito por quem treina. Conteúdo revisado no tatame.',
    'footer.source': 'Código-fonte',
    'skip': 'Pular para o conteúdo',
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
};
