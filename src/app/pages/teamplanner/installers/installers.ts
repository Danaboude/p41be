import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../../core/services/translation.service';
import { LocalizePipe } from '../../../shared/pipes/localize.pipe';
import { INSTALLERS_CONTENT } from './installers.content';
import { usePageSeo } from '../../../core/page-seo';
import { INSTALLERS_SEO, installersJsonLd } from './installers.content';

@Component({
  selector: 'app-teamplanner-installers',
  standalone: true,
  imports: [RouterLink, LocalizePipe],
  templateUrl: './installers.html'
})
export class TeamPlannerInstallersComponent {
  private translationService = inject(TranslationService);
  private readonly seo = usePageSeo((lang, url) => ({ ...INSTALLERS_SEO[lang], jsonLd: installersJsonLd(lang, url) }));

  c = computed(() => INSTALLERS_CONTENT[this.translationService.lang()]);
  /** Demo request goes to the contact page in the current language. */
  contactPath = computed(() => this.translationService.path('/contact'));
  openFaq = 0;
}
