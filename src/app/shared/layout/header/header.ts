import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { TranslationService } from '../../../core/services/translation.service';
import { LANGS, LANG_LABEL, isEnglishOnly, localizePath, stripLang, type Lang } from '../../../core/i18n/lang';
import { LocalizePipe } from '../../../shared/pipes/localize.pipe';

// Names for screen readers and AI agents, per language.
const LABELS: Record<Lang, { nav: string; menu: string }> = {
  en: { nav: 'Main navigation', menu: 'Menu' },
  nl: { nav: 'Hoofdnavigatie', menu: 'Menu' },
  fr: { nav: 'Navigation principale', menu: 'Menu' },
  de: { nav: 'Hauptnavigation', menu: 'Menü' }
};

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LocalizePipe, CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {
  public translationService = inject(TranslationService);
  private router = inject(Router);
  t = this.translationService.t;
  currentLang = this.translationService.lang;

  labels = computed(() => LABELS[this.currentLang()]);
  isMobileMenuOpen = signal(false);

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

  /** Track current URL to detect academy pages */
  private currentUrl = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => (e as NavigationEnd).urlAfterRedirects)
    ),
    { initialValue: this.router.url },
  );

  /** Current path without the language prefix, so '/nl/time-study' counts as '/time-study'. */
  private path = computed(() => stripLang(this.currentUrl()));

  /** True only on the homepage */
  isHome = computed(() => this.path() === '/');

  /** True when on any /academy route */
  isAcademy = computed(() => this.path().startsWith('/academy'));

  /** True when on /blog route */
  isBlog = computed(() => this.path().startsWith('/blog'));

  /** True when on /about route */
  isAbout = computed(() => this.path().startsWith('/about'));

  /** True when on /consultancy route */
  isConsultancy = computed(() => this.path().startsWith('/consultancy'));

  /** True when on /contact route */
  isContact = computed(() => this.path().startsWith('/contact'));

  /** True when on /time-study route */
  isTimeStudy = computed(() => this.path().startsWith('/time-study'));

  /** True when on /teamplanner route */
  isTeamPlanner = computed(() => this.path().startsWith('/teamplanner'));

  /** True when on /time-registration route */
  isTimeRegistration = computed(() => this.path().startsWith('/time-registration'));

  /** True when on any product page, used to highlight the "Products" nav item */
  isProducts = computed(() => this.isTimeStudy() || this.isTeamPlanner() || this.isTimeRegistration());

  /**
   * Language menu: links to the same page in each language. Blog posts and course pages
   * are English only, so from there the other languages go to the blog or academy overview.
   */
  langLinks = computed(() => {
    const path = this.path();
    const base = isEnglishOnly(path) ? '/' + path.split('/')[1] : path;
    return LANGS.map(l => ({ lang: l, code: l.toUpperCase(), label: LANG_LABEL[l], href: l === 'en' && isEnglishOnly(path) ? path : localizePath(base, l) }));
  });

  private scrollToTop() {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
    this.isMobileMenuOpen.set(false);
  }

  /** Runs after a menu link is clicked: close the mobile menu and go to the top. */
  afterNav() {
    this.scrollToTop();
  }

  navigateToConsultancy() {
    this.router.navigateByUrl(this.translationService.path('/consultancy')).then(() => this.scrollToTop());
  }

  navigateToAcademy() {
    this.router.navigateByUrl(this.translationService.path('/academy')).then(() => this.scrollToTop());
  }

  navigateToBlog() {
    this.router.navigateByUrl(this.translationService.path('/blog')).then(() => this.scrollToTop());
  }

  navigateToAbout() {
    this.router.navigateByUrl(this.translationService.path('/about')).then(() => this.scrollToTop());
  }

  navigateToContact() {
    this.router.navigateByUrl(this.translationService.path('/contact')).then(() => this.scrollToTop());
  }

  navigateToTimeStudy() {
    this.router.navigateByUrl(this.translationService.path('/time-study')).then(() => this.scrollToTop());
  }

  navigateToTeamPlanner() {
    this.router.navigateByUrl(this.translationService.path('/teamplanner')).then(() => this.scrollToTop());
  }

  navigateHome() {
    this.router.navigateByUrl(this.translationService.path('/')).then(() => this.scrollToTop());
  }
}

