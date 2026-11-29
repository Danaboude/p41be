import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';
import { TOOLS_CONTENT, TOOL_PATHS, ToolKey } from './tools.content';
import { usePageSeo } from '../../core/page-seo';
import { toolsHubJsonLd } from './tools.content';

const ICONS: Record<ToolKey, string> = { takt: 'timer', balance: 'bar_chart', cost: 'euro' };

@Component({
  selector: 'app-tools-hub',
  standalone: true,
  imports: [RouterLink, LocalizePipe],
  template: `
  <main class="animate-fade-in bg-white">
    <section class="relative overflow-hidden pt-28 pb-14 px-6 md:px-8">
      <div class="absolute inset-0 bg-gradient-to-br from-white via-white/95 to-primary/5 pointer-events-none"></div>
      <div class="max-w-5xl mx-auto relative z-10">
        <div class="inline-flex items-center gap-2 bg-primary/5 px-4 py-1.5 rounded-sm mb-6">
          <span class="material-symbols-outlined text-primary text-sm" aria-hidden="true">calculate</span>
          <span class="text-primary font-label text-xs font-bold tracking-widest uppercase">{{ c().common.hubTag }}</span>
        </div>
        <h1 class="text-4xl md:text-6xl font-black text-zinc-900 leading-[1.05] tracking-tighter mb-6">{{ c().common.hubH1 }}</h1>
        <p class="text-lg md:text-xl text-zinc-600 max-w-3xl leading-relaxed font-label">{{ c().common.hubIntro }}</p>
      </div>
    </section>
    <section class="px-6 md:px-8 pb-20">
      <ul class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        @for (k of keys; track k) {
          <li>
            <a [routerLink]="paths[k] | localize" class="group block h-full rounded-3xl border border-zinc-100 p-7 hover:border-primary hover:shadow-xl hover:shadow-primary/10 transition-all">
              <span class="material-symbols-outlined text-primary text-4xl mb-4" aria-hidden="true">{{ icons[k] }}</span>
              <h2 class="text-xl font-black text-zinc-900 mb-3">{{ c().tools[k].h1 }}</h2>
              <p class="text-sm text-zinc-600 leading-relaxed mb-5">{{ c().tools[k].answer }}</p>
              <span class="inline-flex items-center gap-1 text-primary font-bold font-label text-sm">{{ c().common.open }}
                <span class="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform" aria-hidden="true">arrow_forward</span></span>
            </a>
          </li>
        }
      </ul>
    </section>
  </main>`
})
export class ToolsHubComponent {
  private translation = inject(TranslationService);
  private readonly seo = usePageSeo((lang, url) => ({ title: TOOLS_CONTENT[lang].common.hubSeoTitle, description: TOOLS_CONTENT[lang].common.hubSeoDesc, jsonLd: toolsHubJsonLd(lang, url) }));
  c = computed(() => TOOLS_CONTENT[this.translation.lang()]);
  keys = Object.keys(TOOL_PATHS) as ToolKey[];
  paths = TOOL_PATHS;
  icons = ICONS;
}
