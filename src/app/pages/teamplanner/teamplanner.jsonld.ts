import type { Lang } from '../../core/i18n/lang';
import { ORG_REF, faqPage, videoObjects, localizeJsonLd } from '../../core/jsonld';
import { TEAMPLANNER_CONTENT } from './teamplanner.content';
import { TEAMPLANNER_FILM_TRANSCRIPT } from './teamplanner.film-transcript';

export function teamPlannerJsonLd(lang: Lang): object {
  const TP = TEAMPLANNER_CONTENT[lang];
  return localizeJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.p41.be/teamplanner#software',
        name: 'TeamPlanner',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Field crew and workforce scheduling software',
        operatingSystem: 'Web',
        description: TP.desc,
        url: 'https://www.p41.be/teamplanner',
        image: 'https://www.p41.be' + TP.hero_shot.src,
        screenshot: [TP.hero_shot, TP.card_shot, ...TP.warn.map(w => w.shot)].map(x => 'https://www.p41.be' + x.src),
        featureList: [...TP.drag, ...TP.warn, ...TP.invoice].map(x => x.title),
        inLanguage: lang,
        brand: { '@type': 'Brand', name: 'P41 Industrial Intelligence' },
        provider: ORG_REF
      },
      ...videoObjects('/teamplanner', { teamplanner: TEAMPLANNER_FILM_TRANSCRIPT }),
      faqPage('https://www.p41.be/teamplanner', TP.faq, lang)
    ]
  }, lang);
}
