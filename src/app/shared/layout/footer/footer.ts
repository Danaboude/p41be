import { Component, inject, computed } from '@angular/core';
import { SocialIconComponent } from '../../components/social-icon/social-icon';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { TranslationService } from '../../../core/services/translation.service';
import { stripLang } from '../../../core/i18n/lang';

// Footer links to the tools, guides and legal pages, per language.
const LINKS = {
  en: { tools: 'Free calculators', guides: 'Guides', installers: 'TeamPlanner for installers', privacy: 'Privacy policy', legal: 'Legal notice' },
  nl: { tools: 'Gratis calculators', guides: 'Gidsen', installers: 'TeamPlanner voor installateurs', privacy: 'Privacybeleid', legal: 'Wettelijke vermeldingen' },
  fr: { tools: 'Calculateurs gratuits', guides: 'Guides', installers: 'TeamPlanner pour installateurs', privacy: 'Politique de confidentialité', legal: 'Mentions légales' },
  de: { tools: 'Kostenlose Rechner', guides: 'Leitfäden', installers: 'TeamPlanner für Monteure', privacy: 'Datenschutz', legal: 'Impressum' }
};
import { LocalizePipe } from '../../../shared/pipes/localize.pipe';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [LocalizePipe, CommonModule, RouterLink, SocialIconComponent],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class FooterComponent {
  private translationService = inject(TranslationService);
  private router = inject(Router);
  readonly year = new Date().getFullYear();
  t = this.translationService.t;

  private currentUrl = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => (e as NavigationEnd).urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );

  links = computed(() => LINKS[this.translationService.lang()]);
  isAcademy = computed(() => stripLang(this.currentUrl()).startsWith('/academy'));
  isBlog = computed(() => stripLang(this.currentUrl()).startsWith('/blog'));
  isAbout = computed(() => stripLang(this.currentUrl()).startsWith('/about'));
  isConsultancy = computed(() => stripLang(this.currentUrl()).startsWith('/consultancy'));
  isContact = computed(() => stripLang(this.currentUrl()).startsWith('/contact'));

  private scrollToTop() {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }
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

  navigateToPrivacy() {
    this.router.navigateByUrl(this.translationService.path('/privacy')).then(() => this.scrollToTop());
  }

  navigateHome() {
    this.router.navigateByUrl(this.translationService.path('/')).then(() => this.scrollToTop());
  }
}

