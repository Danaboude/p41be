// Shared schema.org helpers. Page-specific JSON-LD lives next to each page (lazy chunks),
// so the large page copy is not part of the initial bundle.
import { SITE_FILMS, SITE_ORIGIN, isoDuration } from './films';
import type { Lang } from './i18n/lang';

export const ORG_REF = { '@type': 'Organization', '@id': 'https://www.p41.be/#organization', name: 'P41 Industrial Intelligence', url: 'https://www.p41.be' };

export const faqPage = (url: string, items: { q: string; a: string }[], lang?: Lang) => ({
  '@type': 'FAQPage',
  '@id': url + '#faq',
  ...(lang ? { inLanguage: lang } : {}),
  mainEntity: items.map(i => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } }))
});

/** VideoObjects for the self-hosted films on an (English) page. The films have an English voice-over. */
export const videoObjects = (page: string, transcripts: Record<string, string>) => SITE_FILMS.filter(f => f.page === page).map(f => ({
  '@type': 'VideoObject',
  '@id': `${SITE_ORIGIN}${f.page}#${f.anchor}`,
  name: f.name,
  description: f.description,
  thumbnailUrl: SITE_ORIGIN + f.poster,
  contentUrl: SITE_ORIGIN + f.file,
  uploadDate: f.uploadDate,
  duration: isoDuration(f.durationSec),
  inLanguage: 'en',
  isFamilyFriendly: true,
  transcript: transcripts[f.id],
  publisher: ORG_REF
}));

/**
 * The product schema uses the English URLs. On a translated page, point its own URLs
 * (@id, url) at that language version, so each page describes itself.
 */
export function localizeJsonLd(data: any, lang: Lang): any {
  if (!data || lang === 'en') return data;
  const json = JSON.stringify(data).replace(/"(https:\/\/www\.p41\.be)(\/(?:time-study|teamplanner))(#[a-z-]+)?"/g,
    (_m, origin, path, hash) => `"${origin}/${lang}${path}${hash || ''}"`);
  return JSON.parse(json);
}
