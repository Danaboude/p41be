import { localizePath, type Lang } from '../../core/i18n/lang';
import { ORG_REF, faqPage } from '../../core/jsonld';
import { TIME_REGISTRATION_CONTENT, TIME_REGISTRATION_SHOTS } from './time-registration.content';

const SITE = 'https://www.p41.be';
const HOME_NAME: Record<Lang, string> = { en: 'Home', nl: 'Home', fr: 'Accueil', de: 'Startseite' };

/** SoftwareApplication (no price or offers) + FAQPage + BreadcrumbList for /time-registration in `lang`. */
export function timeRegistrationJsonLd(lang: Lang, description: string): object {
  const c = TIME_REGISTRATION_CONTENT[lang];
  const url = SITE + localizePath('/time-registration', lang);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': url + '#software',
        name: 'P41 Time Registration',
        alternateName: c.breadcrumb,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: c.tag,
        operatingSystem: 'Web, Android, iOS',
        description,
        url,
        image: SITE + TIME_REGISTRATION_SHOTS.board.src,
        screenshot: c.features.map(f => SITE + f.shot.src),
        featureList: c.features.map(f => f.title),
        inLanguage: lang,
        brand: { '@type': 'Brand', name: 'P41 Industrial Intelligence' },
        provider: ORG_REF
      },
      faqPage(url, c.faq, lang),
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: HOME_NAME[lang], item: SITE + localizePath('/', lang) },
          { '@type': 'ListItem', position: 2, name: c.breadcrumb, item: url }
        ]
      }
    ]
  };
}
