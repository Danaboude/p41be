import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';
import { TOOLS_CONTENT, TOOL_KEY_BY_SEO, TOOL_GUIDE, TOOL_PATHS, ToolKey } from './tools.content';
import { usePageSeo } from '../../core/page-seo';
import { toolJsonLd } from './tools.content';

// Example values follow the P41 films (48,000 bicycle lights, 20 days, 7 people).
// 8 h minus 2 h of breaks, start-up, cleaning and meetings = 6 productive hours a day (as in the films
// and the guides): customer takt 9.0 s; the line ran at 11.3 s (25 days) before balancing, 7.2 s (16 days) after.
const TAKT_EXAMPLE = { demand: 48000, days: 20, shifts: 1, hours: 8, breaks: 120 };
const BALANCE_EXAMPLE = { takt: 9.0, stations: [5.8, 6.2, 4.9, 5.5, 3.9, 2.4, 11.3] };
const COST_EXAMPLE = { work: 44, operators: 7, cycle: 8, rate: 33, machine: 0.05, material: 0.3, overhead: 25, margin: 10 };

const num = (v: unknown) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : 0; };

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, LocalizePipe],
  templateUrl: './calculator.html'
})
export class CalculatorComponent {
  private translation = inject(TranslationService);
  private route = inject(ActivatedRoute);
  private readonly seo = usePageSeo((lang, url) => {
    const k = TOOL_KEY_BY_SEO[this.route.snapshot.data['seoKey']] ?? 'takt';
    const t = TOOLS_CONTENT[lang].tools[k];
    return { title: t.seoTitle, description: t.seoDesc, jsonLd: toolJsonLd(k, lang, url) };
  });

  key: ToolKey = TOOL_KEY_BY_SEO[this.route.snapshot.data['seoKey']] ?? 'takt';
  lang = this.translation.lang;
  c = computed(() => TOOLS_CONTENT[this.lang()].common);
  t = computed(() => TOOLS_CONTENT[this.lang()].tools[this.key]);
  guide = TOOL_GUIDE[this.key];
  others = (Object.keys(TOOL_PATHS) as ToolKey[]).filter(k => k !== this.key);
  paths = TOOL_PATHS;
  openFaq = signal(0);

  private locale = computed(() => ({ en: 'en-GB', nl: 'nl-BE', fr: 'fr-BE', de: 'de-DE' }[this.lang()]));
  fmt(n: number, digits = 1): string {
    return new Intl.NumberFormat(this.locale(), { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);
  }
  eur(n: number): string {
    return new Intl.NumberFormat(this.locale(), { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 3 }).format(n);
  }
  pct(n: number): string {
    return new Intl.NumberFormat(this.locale(), { style: 'percent', maximumFractionDigits: 0 }).format(n);
  }
  toolName(k: ToolKey) { return TOOLS_CONTENT[this.lang()].tools[k].name; }

  // ---- Takt time ----
  takt = signal({ ...TAKT_EXAMPLE });
  taktResult = computed(() => {
    const v = this.takt();
    const perShift = Math.max(0, num(v.hours) * 60 - num(v.breaks)) * 60;
    const available = num(v.days) * num(v.shifts) * perShift;
    const demand = num(v.demand);
    return {
      available,
      takt: demand > 0 ? available / demand : 0,
      perHour: available > 0 ? demand / (available / 3600) : 0,
      perDay: num(v.days) > 0 ? demand / num(v.days) : 0
    };
  });
  setTakt(field: keyof typeof TAKT_EXAMPLE, value: unknown) { this.takt.update(v => ({ ...v, [field]: num(value) })); }

  // ---- Line balancing ----
  balanceTakt = signal(BALANCE_EXAMPLE.takt);
  stations = signal<number[]>([...BALANCE_EXAMPLE.stations]);
  balanceResult = computed(() => {
    const st = this.stations().map(num);
    const takt = num(this.balanceTakt());
    const work = st.reduce((a, b) => a + b, 0);
    const max = st.length ? Math.max(...st) : 0;
    const eff = st.length && max > 0 ? work / (st.length * max) : 0;
    return {
      work, max, eff, loss: st.length ? 1 - eff : 0,
      minStations: takt > 0 ? Math.ceil(work / takt - 1e-9) : 0,
      perHour: max > 0 ? 3600 / max : 0,
      scale: Math.max(max, takt, 1) * 1.1
    };
  });
  setStation(i: number, value: unknown) { this.stations.update(s => s.map((x, j) => (j === i ? num(value) : x))); }
  addStation() { this.stations.update(s => (s.length < 20 ? [...s, 5] : s)); }
  removeStation(i: number) { this.stations.update(s => (s.length > 1 ? s.filter((_, j) => j !== i) : s)); }
  barHeight(v: number) { return (num(v) / this.balanceResult().scale) * 100; }
  taktLine() { return (num(this.balanceTakt()) / this.balanceResult().scale) * 100; }

  // ---- Cost price ----
  cost = signal({ ...COST_EXAMPLE });
  costResult = computed(() => {
    const v = this.cost();
    const paid = num(v.operators) * num(v.cycle);
    const rate = num(v.rate) / 3600;
    const workCost = Math.min(num(v.work), paid || num(v.work)) * rate;
    const labour = Math.max(paid, num(v.work)) * rate;
    const waitCost = Math.max(0, labour - workCost);
    const overhead = (labour + num(v.machine)) * num(v.overhead) / 100;
    const costPrice = labour + num(v.machine) + overhead + num(v.material);
    return { paid, workCost, waitCost, labour, overhead, cost: costPrice, price: costPrice * (1 + num(v.margin) / 100) };
  });
  setCost(field: keyof typeof COST_EXAMPLE, value: unknown) { this.cost.update(v => ({ ...v, [field]: num(value) })); }

  reset() {
    this.takt.set({ ...TAKT_EXAMPLE });
    this.balanceTakt.set(BALANCE_EXAMPLE.takt);
    this.stations.set([...BALANCE_EXAMPLE.stations]);
    this.cost.set({ ...COST_EXAMPLE });
  }

  taktFields = Object.keys(TAKT_EXAMPLE) as (keyof typeof TAKT_EXAMPLE)[];
  costFields = Object.keys(COST_EXAMPLE) as (keyof typeof COST_EXAMPLE)[];
  step(field: string) { return ['rate', 'operators', 'demand', 'days', 'shifts', 'breaks', 'overhead', 'margin'].includes(field) ? 1 : (['machine', 'material'].includes(field) ? 0.01 : 0.1); }
}
