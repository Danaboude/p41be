import { Injectable, inject, RendererFactory2 } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { Router } from '@angular/router';
import { LANGS, HREFLANG, OG_LOCALE, LOCALIZED_STATIC_PATHS, langFromUrl, localizePath, stripLang } from '../i18n/lang';

export interface SeoOptions {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  author?: string;
  publishedDate?: string;
  section?: string;
  jsonLd?: any;
}

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private document = inject(DOCUMENT);
  private rendererFactory = inject(RendererFactory2);
  private renderer = this.rendererFactory.createRenderer(null, null);
  private router = inject(Router);

  private readonly baseUrl = 'https://www.p41.be';

  updateSeoTags(options: SeoOptions) {
    const {
      title,
      description,
      keywords,
      image = 'https://www.p41.be/og-image.jpg',
      url = new URL(stripQuery(this.router.url || this.document.location.pathname), this.baseUrl).href,
      type = 'website',
      author = 'P41 Industrial Intelligence',
      publishedDate,
      section,
      jsonLd
    } = options;

    if (title) {
      this.title.setTitle(title);
      this.meta.updateTag({ name: 'title', content: title });
      this.meta.updateTag({ property: 'og:title', content: title });
      this.meta.updateTag({ name: 'twitter:title', content: title });
    }

    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ name: 'twitter:description', content: description });
    }

    if (keywords) {
      this.meta.updateTag({ name: 'keywords', content: keywords });
    }

    if (image) {
      this.meta.updateTag({ property: 'og:image', content: image });
      this.meta.updateTag({ name: 'twitter:image', content: image });
      this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    }

    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:url', content: url });
    this.meta.updateTag({ property: 'og:type', content: type });
    this.meta.updateTag({ property: 'og:site_name', content: 'P41 Industrial Intelligence' });

    this.meta.removeTag("name='article:published_time'");
    this.meta.removeTag("property='article:published_time'");
    this.meta.removeTag("name='article:section'");
    this.meta.removeTag("property='article:section'");
    if (publishedDate) {
      this.meta.updateTag({ property: 'article:published_time', content: publishedDate });
    }

    if (section) {
      this.meta.updateTag({ property: 'article:section', content: section });
    }

    this.updateCanonicalUrl(url);
    this.updateAlternates(new URL(url).pathname);

    if (jsonLd) {
      this.setJsonLd(jsonLd);
    } else {
      // Default schema: Organization + WebSite
      this.setJsonLd({
        '@context': 'https://schema.org',
        '@graph': [{
        '@type': 'Organization',
        '@id': 'https://www.p41.be/#organization',
        'name': 'P41 Industrial Intelligence',
        'legalName': 'Principe 41',
        'alternateName': ['P41', 'Principe 41'],
        'vatID': 'BE0773583710',
        'identifier': { '@type': 'PropertyValue', 'propertyID': 'KBO/BCE', 'value': '0773.583.710' },
        'url': 'https://www.p41.be',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.p41.be/logo.jpg',
          'width': 210,
          'height': 375
        },
        'founder': { '@type': 'Person', 'name': 'Ives De Saeger', 'url': 'https://www.p41.be/about', 'sameAs': ['https://www.linkedin.com/in/ivesdesaeger/'] },
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'Frans Blocklaan 14',
          'postalCode': '2620',
          'addressLocality': 'Hemiksem',
          'addressCountry': 'BE'
        },
        'areaServed': [
          { '@type': 'Country', 'name': 'Belgium' },
          { '@type': 'Country', 'name': 'Netherlands' },
          { '@type': 'Country', 'name': 'Germany' }
        ],
        // Principe 41 was founded on 7 September 2021; Ives De Saeger has worked in this field since 1995.
        'foundingDate': '2021-09-07',
        'sameAs': [
          'https://www.linkedin.com/company/p41-partners-in-process-innovation/'
        ],
        'contactPoint': {
          '@type': 'ContactPoint',
          'email': 'ives@p41.be',
          'telephone': '+32 496 16 65 54',
          'contactType': 'sales',
          'areaServed': ['BE', 'NL', 'DE'],
          'availableLanguage': ['en', 'nl']
        }
      }, {
        '@type': 'WebSite',
        '@id': 'https://www.p41.be/#website',
        'url': 'https://www.p41.be/',
        'name': 'P41 Industrial Intelligence',
        'alternateName': 'P41',
        'inLanguage': ['en', 'nl', 'fr', 'de'],
        'publisher': { '@id': 'https://www.p41.be/#organization' }
      }]
      });
    }
  }

  /**
   * hreflang links for pages that exist in every language, plus og:locale.
   * English-only pages (blog posts, course details) get no alternates.
   */
  private updateAlternates(pathname: string) {
    const head = this.document.head;
    head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => this.renderer.removeChild(head, el));
    this.meta.removeTag("property='og:locale'");
    while (this.meta.getTag("property='og:locale:alternate'")) this.meta.removeTag("property='og:locale:alternate'");

    const lang = langFromUrl(pathname);
    const base = stripLang(pathname);
    this.meta.updateTag({ property: 'og:locale', content: OG_LOCALE[lang] });
    if (!isLocalized(base)) return;

    const add = (hreflang: string, href: string) => {
      const link = this.renderer.createElement('link');
      this.renderer.setAttribute(link, 'rel', 'alternate');
      this.renderer.setAttribute(link, 'hreflang', hreflang);
      this.renderer.setAttribute(link, 'href', href);
      this.renderer.appendChild(head, link);
    };
    for (const l of LANGS) {
      const href = this.baseUrl + localizePath(base, l);
      for (const code of HREFLANG[l]) add(code, href);
      if (l !== lang) this.meta.addTag({ property: 'og:locale:alternate', content: OG_LOCALE[l] });
    }
    add('x-default', this.baseUrl + localizePath(base, 'en'));
  }

  private updateCanonicalUrl(url: string) {
    let head = this.document.getElementsByTagName('head')[0];
    let element: HTMLLinkElement | null = this.document.querySelector(`link[rel='canonical']`) || null;
    if (element === null) {
      element = this.renderer.createElement('link');
      this.renderer.setAttribute(element, 'rel', 'canonical');
      this.renderer.appendChild(head, element);
    }
    this.renderer.setAttribute(element, 'href', url);
  }

  private setJsonLd(data: any) {
    let script = this.document.getElementById('json-ld');
    if (script) {
      this.renderer.setProperty(script, 'text', JSON.stringify(data));
    } else {
      script = this.renderer.createElement('script');
      this.renderer.setAttribute(script, 'id', 'json-ld');
      this.renderer.setAttribute(script, 'type', 'application/ld+json');
      this.renderer.setProperty(script, 'text', JSON.stringify(data));
      this.renderer.appendChild(this.document.head, script);
    }
  }
}

function stripQuery(u: string): string {
  return (u || '/').split(/[?#]/)[0] || '/';
}

const GUIDE_PATH = /^\/guides\/[a-z0-9-]+$/;
function isLocalized(base: string): boolean {
  return LOCALIZED_STATIC_PATHS.includes(base) || GUIDE_PATH.test(base);
}
