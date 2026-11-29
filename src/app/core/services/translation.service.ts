import { Injectable, signal, computed } from '@angular/core';
import { en, Ui } from '../i18n/en';
import { nl } from '../i18n/nl';
import { fr } from '../i18n/fr';
import { de } from '../i18n/de';
import { Lang, langFromUrl, localizePath, isEnglishOnly } from '../i18n/lang';

export type { Lang } from '../i18n/lang';

/**
 * The language comes from the URL: /nl/..., /fr/..., /de/... and English at the root.
 * The App component sets it on every NavigationStart (also during prerender), so every
 * language version is its own crawlable page. There is no stored or browser-detected
 * language: one URL always shows the same language, which Google needs for hreflang.
 */
@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLang = signal<Lang>(
    typeof window !== 'undefined' ? langFromUrl(window.location.pathname) : 'en'
  );

  lang = this.currentLang.asReadonly();

  private translations: Record<Lang, Ui> = { en, nl, fr, de };

  t = computed(() => this.translations[this.currentLang()]);

  /** English site path -> path in the current language ('/contact' -> '/nl/contact'). */
  path(p: string): string {
    if (!p.startsWith('/') || isEnglishOnly(p)) return p;
    const [base, hash] = p.split('#');
    return localizePath(base, this.currentLang()) + (hash !== undefined ? '#' + hash : '');
  }

  setLang(lang: Lang) {
    if (lang !== this.currentLang()) this.currentLang.set(lang);
  }
}
