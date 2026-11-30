// Pages that set their own title, description and structured data (route data `selfSeo: true`).
// Each lazy page calls usePageSeo() with a builder from its own content file, so that copy stays
// in the page's chunk instead of the initial bundle. App.updateSeo() skips these routes.
import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SeoService } from './services/seo.service';
import { TranslationService } from './services/translation.service';
import type { Lang } from './i18n/lang';

export interface PageSeo { title: string; description: string; jsonLd?: object; image?: string; }

/** Call from a component field initializer or constructor (needs an injection context). */
export function usePageSeo(build: (lang: Lang, url: string) => PageSeo | null): void {
  const seo = inject(SeoService);
  const lang = inject(TranslationService).lang();
  const route = inject(ActivatedRoute);
  const path = '/' + route.snapshot.pathFromRoot.flatMap(r => r.url.map(s => s.path)).filter(Boolean).join('/');
  const url = 'https://www.p41.be' + (path === '/' ? '/' : path);
  const data = build(lang, url);
  if (data) seo.updateSeoTags({ title: data.title, description: data.description, url, jsonLd: data.jsonLd, image: data.image });
}
