import { Component, computed, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TranslationService } from '../../core/services/translation.service';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';
import { usePageSeo } from '../../core/page-seo';
import {
  GUIDES, GUIDE_SLUGS, GUIDE_UI, GUIDE_DATE, GuideBoxKind, GuideLink, Inline, Rich, isGuideSlug,
  GUIDES_SEO, guideJsonLd, GUIDE_IMAGE
} from './guides.content';

/** One template for every guide. Title, meta and JSON-LD come from GUIDES_SEO and guideJsonLd via usePageSeo. */
@Component({
  selector: 'app-guide-detail',
  standalone: true,
  imports: [RouterLink, LocalizePipe, NgTemplateOutlet],
  templateUrl: './guide-detail.html'
})
export class GuideDetailComponent {
  private route = inject(ActivatedRoute);
  private translation = inject(TranslationService);
  private readonly seo = usePageSeo((lang, url) => {
    const slug = this.route.snapshot.paramMap.get('slug') ?? this.route.snapshot.data['slug'];
    return isGuideSlug(slug) ? { ...GUIDES_SEO[slug][lang], jsonLd: guideJsonLd(slug, lang, url), image: GUIDE_IMAGE[slug] } : null;
  });

  private slug = toSignal(
    this.route.paramMap.pipe(map(p => p.get('slug') ?? this.route.snapshot.data['slug'] ?? null)),
    { initialValue: this.route.snapshot.paramMap.get('slug') ?? this.route.snapshot.data['slug'] ?? null }
  );

  readonly date = GUIDE_DATE;

  /** Look of the formula / example / tip boxes. */
  readonly boxStyle: Record<GuideBoxKind, { box: string; title: string; line: string; icon: string }> = {
    formula: { box: 'bg-zinc-900 text-white', title: 'text-zinc-300', line: 'font-mono text-base md:text-lg text-white', icon: 'function' },
    example: { box: 'bg-primary/5 border border-primary/20', title: 'text-primary', line: 'text-zinc-700', icon: 'calculate' },
    tip: { box: 'bg-zinc-50 border border-zinc-200', title: 'text-primary', line: 'text-zinc-700', icon: 'lightbulb' }
  };
  ui = computed(() => GUIDE_UI[this.translation.lang()]);

  guide = computed(() => {
    const s = this.slug();
    return isGuideSlug(s) ? GUIDES[s][this.translation.lang()] : null;
  });

  /** Path of this page in the current language, used for in-page (table of contents) links. */
  pagePath = computed(() => this.translation.path('/guides/' + (this.guide()?.slug ?? '')));

  others = computed(() => {
    const g = this.guide();
    const lang = this.translation.lang();
    return GUIDE_SLUGS.filter(s => s !== g?.slug).map(s => GUIDES[s][lang]);
  });

  parts(r: Rich): Inline[] {
    return typeof r === 'string' ? [r] : r;
  }

  asLink(i: Inline): GuideLink | null {
    return typeof i === 'string' ? null : i;
  }

  /** Smooth in-page jump without leaving the route; the href stays a real, crawlable anchor. */
  jump(event: MouseEvent, id: string) {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(history.state, '', `${this.pagePath()}#${id}`);
  }
}
