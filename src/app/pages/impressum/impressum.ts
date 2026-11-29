import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';
import { COMPANY, COMPANY_VAT_ID, IMPRESSUM_CONTENT } from './impressum.content';
import { usePageSeo } from '../../core/page-seo';
import { IMPRESSUM_SEO } from './impressum.content';

@Component({
  selector: 'app-impressum',
  standalone: true,
  imports: [RouterLink, LocalizePipe],
  templateUrl: './impressum.html'
})
export class ImpressumComponent {
  private translationService = inject(TranslationService);
  private readonly seo = usePageSeo(lang => ({ ...IMPRESSUM_SEO[lang] }));

  c = computed(() => IMPRESSUM_CONTENT[this.translationService.lang()]);
  company = COMPANY;
  vatId = COMPANY_VAT_ID;
}
