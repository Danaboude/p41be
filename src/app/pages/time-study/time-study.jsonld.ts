import type { Lang } from '../../core/i18n/lang';
import { ORG_REF, faqPage, videoObjects, localizeJsonLd } from '../../core/jsonld';
import { TIME_STUDY_CONTENT } from './time-study.content';
import { FILM_TRANSCRIPTS } from './time-study.film-transcript';

const TRANSCRIPTS = {
  linebalance: FILM_TRANSCRIPTS.linebalance.en,
  price: FILM_TRANSCRIPTS.price.en,
  firstday: FILM_TRANSCRIPTS.firstday.en
};

export function timeStudyJsonLd(lang: Lang): object {
  const TS = TIME_STUDY_CONTENT[lang];
  return localizeJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.p41.be/time-study#software',
        name: 'Time Study',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Time study and line balancing software',
        operatingSystem: 'Web',
        description: TS.desc,
        url: 'https://www.p41.be/time-study',
        image: 'https://www.p41.be/time-study/station-balance-chart.webp',
        screenshot: TS.features.map(f => 'https://www.p41.be' + f.shot.src),
        featureList: TS.features.map(f => f.title),
        inLanguage: lang,
        brand: { '@type': 'Brand', name: 'P41 Industrial Intelligence' },
        provider: ORG_REF
      },
      ...videoObjects('/time-study', TRANSCRIPTS),
      faqPage('https://www.p41.be/time-study', TS.faq, lang)
    ]
  }, lang);
}
