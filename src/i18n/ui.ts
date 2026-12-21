export const languages = { en: 'English', pt: 'Português' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

// Interface strings only; content translations live in the YAML ({ pt, en }).
const ui = {
  en: { 'site.title': 'BJJ Flow', 'site.tagline': 'The logic behind Brazilian Jiu-Jitsu', 'lang.switch': 'Language' },
  pt: { 'site.title': 'BJJ Flow', 'site.tagline': 'A lógica por trás do jiu-jitsu brasileiro', 'lang.switch': 'Idioma' },
} satisfies Record<Lang, Record<string, string>>;

export const t = (lang: Lang) => (key: keyof (typeof ui)['en']) => ui[lang][key];

/** Same path in the other language: /en/x -> /pt/x */
export const switchLang = (path: string, to: Lang) => path.replace(/^\/(en|pt)(?=\/|$)/, `/${to}`);
