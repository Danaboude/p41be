// Language handling shared by the app, the SEO service, the sitemap API and the build.
// English lives at the root (/time-study); other languages under a prefix (/nl/time-study).

export type Lang = 'en' | 'nl' | 'fr' | 'de';

export const LANGS: Lang[] = ['en', 'nl', 'fr', 'de'];
export const PREFIXED_LANGS: Exclude<Lang, 'en'>[] = ['nl', 'fr', 'de'];

export const LANG_LABEL: Record<Lang, string> = { en: 'English', nl: 'Nederlands', fr: 'Français', de: 'Deutsch' };

/** hreflang values per language. Dutch and French also get a Belgian variant, German is for DE. */
export const HREFLANG: Record<Lang, string[]> = {
  en: ['en'],
  nl: ['nl', 'nl-BE'],
  fr: ['fr', 'fr-BE'],
  de: ['de', 'de-DE']
};

/** Open Graph locale per language. */
export const OG_LOCALE: Record<Lang, string> = { en: 'en_GB', nl: 'nl_BE', fr: 'fr_BE', de: 'de_DE' };

/** Path without query/hash and without the language prefix: '/nl/time-study?x' -> '/time-study'. */
export function stripLang(url: string): string {
  const path = (url || '/').split(/[?#]/)[0] || '/';
  const m = path.match(/^\/(nl|fr|de)(\/.*)?$/);
  const rest = m ? (m[2] || '/') : path;
  return rest.length > 1 ? rest.replace(/\/+$/, '') : '/';
}

export function langFromUrl(url: string): Lang {
  const m = (url || '').match(/^\/(nl|fr|de)(?=\/|$|\?|#)/);
  return (m ? m[1] : 'en') as Lang;
}

/** Build the URL path of `path` (an English, unprefixed path such as '/time-study') in `lang`. */
export function localizePath(path: string, lang: Lang): string {
  const clean = stripLang(path);
  if (lang === 'en') return clean;
  return clean === '/' ? `/${lang}` : `/${lang}${clean}`;
}

/**
 * Pages that exist in every language. Blog posts and course details are written in English only,
 * so they live at the root only (a Dutch copy with English text would be duplicate content).
 */
export const LOCALIZED_STATIC_PATHS = [
  '/', '/about', '/consultancy', '/time-study', '/teamplanner', '/teamplanner/installers', '/time-registration',
  '/academy', '/blog', '/contact', '/privacy', '/impressum',
  '/tools', '/tools/takt-time-calculator', '/tools/line-balancing-calculator', '/tools/cost-price-calculator',
  '/guides', '/guides/time-study', '/guides/line-balancing', '/guides/takt-cycle-lead-time'
] as const;

/** Unprefixed path patterns that are English only. */
export function isEnglishOnly(path: string): boolean {
  return /^\/(blog|academy)\/[^/]+$/.test(stripLang(path));
}
