import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';
import { GUIDES, GUIDES_HUB, GUIDE_SLUGS, GUIDE_UI } from './guides.content';
import { usePageSeo } from '../../core/page-seo';
import { GUIDES_SEO, hubJsonLd } from './guides.content';

/** /guides: the three pillar guides plus the calculators. Titles, meta and JSON-LD are set centrally. */
@Component({
  selector: 'app-guides-hub',
  standalone: true,
  imports: [RouterLink, LocalizePipe],
  templateUrl: './guides-hub.html'
})
export class GuidesHubComponent {
  private translation = inject(TranslationService);
  private readonly seo = usePageSeo((lang, url) => ({ ...GUIDES_SEO.hub[lang], jsonLd: hubJsonLd(lang, url) }));

  c = computed(() => GUIDES_HUB[this.translation.lang()]);
  ui = computed(() => GUIDE_UI[this.translation.lang()]);
  guides = computed(() => GUIDE_SLUGS.map(s => GUIDES[s][this.translation.lang()]));
}
