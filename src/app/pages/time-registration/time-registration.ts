import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { WhyChooseComponent } from '../home/sections/why-choose/why-choose';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';
import { usePageSeo } from '../../core/page-seo';
import { TIME_REGISTRATION_CONTENT, TIME_REGISTRATION_CUSTOMERS, TIME_REGISTRATION_OG, TIME_REGISTRATION_SHOTS } from './time-registration.content';
import { timeRegistrationJsonLd } from './time-registration.jsonld';

@Component({
  selector: 'app-time-registration',
  standalone: true,
  imports: [RouterLink, LocalizePipe, WhyChooseComponent],
  templateUrl: './time-registration.html'
})
export class TimeRegistrationComponent {
  private translationService = inject(TranslationService);
  private readonly seo = usePageSeo(lang => {
    const s = this.translationService.t().seo.timeRegistration;
    return { ...s, image: TIME_REGISTRATION_OG, jsonLd: timeRegistrationJsonLd(lang, s.description) };
  });

  c = computed(() => TIME_REGISTRATION_CONTENT[this.translationService.lang()]);
  shots = TIME_REGISTRATION_SHOTS;
  customers = TIME_REGISTRATION_CUSTOMERS;
  openFaq = 0;

  /** Used by the routerLink CTAs: new pages start at the top. */
  afterNav() {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
