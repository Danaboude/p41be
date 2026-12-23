import { Component, computed, inject, effect } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd, NavigationStart, ActivatedRoute } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { DOCUMENT, CommonModule } from '@angular/common';
import { filter, map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

import { HeaderComponent } from './shared/layout/header/header';
import { FooterComponent } from './shared/layout/footer/footer';
import { NotificationComponent } from './shared/components/notification/notification';
import { SeoService } from './core/services/seo.service';
import { TranslationService } from './core/services/translation.service';
import { SITE_ORIGIN } from './core/films';
import { langFromUrl, localizePath, stripLang, type Lang } from './core/i18n/lang';

const SKIP_LABEL: Record<Lang, string> = {
  en: 'Skip to content', nl: 'Naar de inhoud', fr: 'Aller au contenu', de: 'Zum Inhalt springen'
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent, NotificationComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private document = inject(DOCUMENT);
  private meta = inject(Meta);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private seoService = inject(SeoService);
  private translationService = inject(TranslationService);

  // Track if current route is an admin route
  isAdminView = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => (e as NavigationEnd).urlAfterRedirects.startsWith('/admin'))
    ),
    { initialValue: this.router.url.startsWith('/admin') }
  );

  private currentUrl = toSignal(
    this.router.events.pipe(filter(e => e instanceof NavigationEnd), map(e => (e as NavigationEnd).urlAfterRedirects)),
    { initialValue: this.router.url }
  );
  skipLabel = computed(() => SKIP_LABEL[this.translationService.lang()]);
  // The full path is needed: with <base href="/"> a plain "#main" would open the home page.
  skipHref = computed(() => this.currentUrl().split('#')[0] + '#main');

  skipToContent(event: Event) {
    const main = this.document.getElementById('main');
    if (!main) return;
    event.preventDefault();
    main.tabIndex = -1;
    main.focus({ preventScroll: true });
    main.scrollIntoView();
  }

  constructor() {
    // The URL decides the language. NavigationStart runs before the page renders,
    // in the browser and during prerender, so /nl/... is rendered in Dutch from the start.
    this.translationService.setLang(langFromUrl(this.router.url));
    this.router.events.pipe(filter(e => e instanceof NavigationStart)).subscribe(e => {
      this.translationService.setLang(langFromUrl((e as NavigationStart).url));
    });

    // Update SEO tags when the route or the language changes.
    effect((onCleanup) => {
      const t = this.translationService.t();
      const subscription = this.router.events.pipe(
        filter(event => event instanceof NavigationEnd)
      ).subscribe(() => this.updateSeo(t));
      onCleanup(() => subscription.unsubscribe());
      this.updateSeo(t);
    });
  }

  private updateSeo(t: any) {
    let route = this.activatedRoute.firstChild;
    while (route?.firstChild) {
      route = route.firstChild;
    }

    const lang = this.translationService.lang();
    this.document.documentElement.lang = lang;
    const url = this.router.url;
    const data = route?.snapshot.data ?? {};
    const isPrivate = url.startsWith('/admin') || url.startsWith('/academy/access') || !!data['noindex'];
    this.meta.updateTag({ name: 'robots', content: isPrivate ? 'noindex, nofollow' : 'index, follow' });
    if (isPrivate) return;

    // Pages that set their own tags: product pages, tools, guides and sector pages (usePageSeo),
    // and blog posts and course details (once their data has loaded).
    const params = route?.snapshot.paramMap;
    if (data['selfSeo'] || params?.has('courseId') || params?.has('slug')) return;

    const seoKey: string | undefined = data['seoKey'];
    if (seoKey && t.seo && t.seo[seoKey]) {
      this.seoService.updateSeoTags({
        title: t.seo[seoKey].title,
        description: t.seo[seoKey].description,
        url: SITE_ORIGIN + localizePath(stripLang(url), lang)
      });
    }
  }
}
