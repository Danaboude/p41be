import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/**
 * SEO fields for a blog post or course, with live length counters, a Google-style preview and
 * short instructions. All three fields are optional: when empty the page uses the normal title,
 * excerpt/description and title as alt text.
 */
@Component({
  selector: 'app-seo-fields',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <details class="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest" [open]="open">
    <summary class="cursor-pointer select-none px-5 py-4 font-bold text-sm flex items-center gap-2">
      <span class="material-symbols-outlined text-lg">travel_explore</span>
      SEO: how this page appears in Google
      <span class="ml-auto text-[11px] font-medium" [class.text-green-700]="score() === 3" [class.text-amber-700]="score() < 3">{{ score() }}/3 filled in well</span>
    </summary>

    <div class="px-5 pb-6 space-y-6">
      <!-- Google preview -->
      <div class="rounded-xl bg-white border border-zinc-200 p-4 font-sans">
        <p class="text-[12px] text-zinc-600 truncate">www.p41.be › {{ pathLabel }}</p>
        <p class="text-[18px] leading-snug text-[#1a0dab] truncate">{{ effectiveTitle() }}</p>
        <p class="text-[13px] text-zinc-700 line-clamp-2">{{ effectiveDescription() }}</p>
      </div>

      <!-- SEO title -->
      <label class="block space-y-2">
        <span class="flex justify-between text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">
          <span>SEO title (optional)</span>
          <span [class]="countClass(effectiveTitle().length, 30, 60)">{{ effectiveTitle().length }} / 60</span>
        </span>
        <input type="text" [ngModel]="seoTitle" (ngModelChange)="seoTitleChange.emit($event)" maxlength="80"
               class="w-full px-5 py-3 bg-surface-container-low rounded-xl outline-none focus:ring-2 focus:ring-primary/20 text-sm"
               [placeholder]="defaultTitle()">
        <span class="block text-[11px] text-on-surface-variant/70 leading-relaxed px-1">
          The blue headline in Google and the browser tab. Keep it under 60 characters. Put the words people search
          for first (for example "Takt time explained"), then the brand. Leave empty to use: <em>{{ defaultTitle() }}</em>
        </span>
      </label>

      <!-- Meta description -->
      <label class="block space-y-2">
        <span class="flex justify-between text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">
          <span>Meta description (optional)</span>
          <span [class]="countClass(effectiveDescription().length, 120, 155)">{{ effectiveDescription().length }} / 155</span>
        </span>
        <textarea rows="3" [ngModel]="seoDescription" (ngModelChange)="seoDescriptionChange.emit($event)" maxlength="200"
                  class="w-full px-5 py-3 bg-surface-container-low rounded-xl outline-none focus:ring-2 focus:ring-primary/20 text-sm resize-none"
                  [placeholder]="fallbackDescription || 'One or two sentences that make people click.'"></textarea>
        <span class="block text-[11px] text-on-surface-variant/70 leading-relaxed px-1">
          The grey text under the headline in Google. Aim for 120 to 155 characters: say what the reader gets
          (a method, an example, a free course) and who it is for. Write a full sentence, no keyword lists.
          Leave empty to use the {{ fallbackLabel }}.
        </span>
      </label>

      <!-- Image alt text -->
      <label class="block space-y-2">
        <span class="flex justify-between text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">
          <span>Image description / alt text (optional)</span>
          <span [class]="countClass((imageAlt || '').length, 15, 125)">{{ (imageAlt || '').length }} / 125</span>
        </span>
        <input type="text" [ngModel]="imageAlt" (ngModelChange)="imageAltChange.emit($event)" maxlength="160"
               class="w-full px-5 py-3 bg-surface-container-low rounded-xl outline-none focus:ring-2 focus:ring-primary/20 text-sm"
               placeholder="e.g. Operator assembling a gearbox at station 3 of a balanced line">
        <span class="block text-[11px] text-on-surface-variant/70 leading-relaxed px-1">
          Describe what is in the picture in one short sentence, as you would to someone who cannot see it.
          Used by Google Images and screen readers. Do not start with "image of". Leave empty to use the title.
        </span>
      </label>

      <p class="text-[11px] text-on-surface-variant/70 leading-relaxed px-1">
        Never mention licensed time standards or code tables, or TeamPlanner prices, in any of these fields.
      </p>
    </div>
  </details>`
})
export class SeoFieldsComponent {
  /** Visible title of the post or course (fallback for the SEO title). */
  @Input() title = '';
  /** Excerpt or short description (fallback for the meta description). */
  @Input() fallbackDescription = '';
  @Input() fallbackLabel = 'excerpt';
  /** Appended to the default title, e.g. ' | P41 Blog'. */
  @Input() titleSuffix = '';
  @Input() pathLabel = '';
  @Input() open = false;

  @Input() seoTitle: string | null = '';
  @Input() seoDescription: string | null = '';
  @Input() imageAlt: string | null = '';
  @Output() seoTitleChange = new EventEmitter<string>();
  @Output() seoDescriptionChange = new EventEmitter<string>();
  @Output() imageAltChange = new EventEmitter<string>();

  defaultTitle() {
    const t = (this.title || 'Your title').trim();
    return t.length + this.titleSuffix.length <= 60 ? t + this.titleSuffix : t;
  }
  effectiveTitle() { return (this.seoTitle || '').trim() || this.defaultTitle(); }
  effectiveDescription() { return (this.seoDescription || '').trim() || (this.fallbackDescription || '').trim(); }

  countClass(n: number, min: number, max: number) {
    return n === 0 ? 'text-on-surface-variant/50' : n >= min && n <= max ? 'text-green-700' : 'text-amber-700';
  }

  score() {
    const t = this.effectiveTitle().length, d = this.effectiveDescription().length, a = (this.imageAlt || '').trim().length;
    return (t >= 30 && t <= 60 ? 1 : 0) + (d >= 120 && d <= 155 ? 1 : 0) + (a >= 15 && a <= 125 ? 1 : 0);
  }
}
