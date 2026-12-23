// The company, website and founder as schema.org entities. SeoService adds them to every page,
// so an @id such as #organization always points to a full description on the same page.
import { SITE_ORIGIN } from './films';
import { langFromUrl, localizePath, stripLang, type Lang } from './i18n/lang';
import { SITE_LINKS } from './i18n/site-links';
import type { Ui } from './i18n/en';

export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const FOUNDER_ID = `${SITE_ORIGIN}/#ives-de-saeger`;

/** Short reference to the founder, for author and instructor fields. */
export const FOUNDER_REF = { '@type': 'Person', '@id': FOUNDER_ID, name: 'Ives De Saeger', url: `${SITE_ORIGIN}/about` };

const ORGANIZATION = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'P41 Industrial Intelligence',
  legalName: 'Principe 41',
  alternateName: ['P41', 'Principe 41'],
  vatID: 'BE0773583710',
  identifier: { '@type': 'PropertyValue', propertyID: 'KBO/BCE', value: '0773.583.710' },
  url: SITE_ORIGIN,
  logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/logo.jpg`, width: 210, height: 375 },
  founder: { '@id': FOUNDER_ID },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Frans Blocklaan 14',
    postalCode: '2620',
    addressLocality: 'Hemiksem',
    addressCountry: 'BE'
  },
  areaServed: [
    { '@type': 'Country', name: 'Belgium' },
    { '@type': 'Country', name: 'Netherlands' },
    { '@type': 'Country', name: 'Germany' }
  ],
  // Principe 41 was founded on 7 September 2021; Ives De Saeger has worked in this field since 1995.
  foundingDate: '2021-09-07',
  sameAs: ['https://www.linkedin.com/company/p41-partners-in-process-innovation/'],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'ives@p41.be',
    telephone: '+32 496 16 65 54',
    contactType: 'sales',
    areaServed: ['BE', 'NL', 'DE'],
    availableLanguage: ['en', 'nl']
  }
};

const WEBSITE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_ORIGIN}/`,
  name: 'P41 Industrial Intelligence',
  alternateName: 'P41',
  inLanguage: ['en', 'nl', 'fr', 'de'],
  publisher: { '@id': ORG_ID }
};

const FOUNDER = {
  ...FOUNDER_REF,
  jobTitle: 'Founder of P41, industrial engineer',
  worksFor: { '@id': ORG_ID },
  knowsAbout: ['Time study', 'Line balancing', 'Error analysis', 'Lean manufacturing', 'TRIZ'],
  image: `${SITE_ORIGIN}/ives-de-saeger.webp`,
  sameAs: ['https://www.linkedin.com/in/ivesdesaeger/']
};

const HOME_NAME: Record<Lang, string> = { en: 'Home', nl: 'Home', fr: 'Accueil', de: 'Startseite' };

function pageName(path: string, lang: Lang, t: Ui): string | undefined {
  const links = SITE_LINKS[lang];
  const names: Record<string, string> = {
    '/about': t.nav.about,
    '/consultancy': t.nav.consultancy,
    '/time-study': t.nav.timeStudy,
    '/teamplanner': t.nav.teamPlanner,
    '/academy': t.nav.academy,
    '/blog': t.nav.blog,
    '/contact': t.nav.contact,
    '/tools': links.tools,
    '/privacy': links.privacy,
    '/impressum': links.legal
  };
  return names[path];
}

/** Home > page, for the top-level pages. Deeper pages bring their own breadcrumb. */
function breadcrumb(url: string, t: Ui): object | null {
  const { pathname } = new URL(url);
  const lang = langFromUrl(pathname);
  const name = pageName(stripLang(pathname), lang, t);
  if (!name) return null;
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: HOME_NAME[lang], item: SITE_ORIGIN + localizePath('/', lang) },
      { '@type': 'ListItem', position: 2, name, item: url }
    ]
  };
}

/** Combine a page's own structured data with the shared entities into one @graph. */
export function buildGraph(pageData: any, url: string, t: Ui): object {
  const { '@context': _context, ...single } = pageData ?? {};
  const nodes: any[] = pageData ? (Array.isArray(pageData['@graph']) ? pageData['@graph'] : [single]) : [];
  const hasBreadcrumb = nodes.some(n => n['@type'] === 'BreadcrumbList' || n.breadcrumb?.['@type'] === 'BreadcrumbList');
  const crumbs = hasBreadcrumb ? null : breadcrumb(url, t);
  return {
    '@context': 'https://schema.org',
    '@graph': [...nodes, ...(crumbs ? [crumbs] : []), ORGANIZATION, WEBSITE, FOUNDER]
  };
}
