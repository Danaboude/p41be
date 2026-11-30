import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../core/services/auth.service';

/** Longest side we keep. Blog and course images are never shown wider than this. */
const MAX_WIDTH = 1600;
const QUALITY = 0.82;

/**
 * Resize to at most MAX_WIDTH px wide and convert to WebP in the browser, so every uploaded image
 * is small (usually 30-150 kB) whatever the editor picks. Returns the original file if the browser
 * cannot encode WebP or the result would be larger.
 */
export async function compressImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_WIDTH / bitmap.width);
  const w = Math.round(bitmap.width * scale), h = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff'; // transparent PNGs get a white background, like on the site
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  const blob: Blob | null = await new Promise(r => canvas.toBlob(r, 'image/webp', QUALITY));
  if (!blob || blob.type !== 'image/webp' || (blob.size >= file.size && scale === 1)) return file;
  return new File([blob], file.name.replace(/\.[a-z0-9]+$/i, '') + '.webp', { type: 'image/webp' });
}

@Component({
  selector: 'app-image-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="space-y-3">
    <span class="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">{{ label }}</span>

    <div class="relative aspect-video rounded-2xl overflow-hidden bg-surface-container-low border-2 border-dashed transition-colors"
         [class.border-primary]="dragOver()" [class.border-outline-variant]="!dragOver()"
         (dragover)="$event.preventDefault(); dragOver.set(true)" (dragleave)="dragOver.set(false)"
         (drop)="onDrop($event)">
      <img *ngIf="value" [src]="value" [alt]="alt || 'Preview'" class="w-full h-full object-cover">
      <label class="absolute inset-0 flex flex-col items-center justify-center gap-2 cursor-pointer text-center p-4 transition-opacity"
             [ngClass]="value ? ('bg-black/50 text-white ' + (busy() ? '' : 'opacity-0 hover:opacity-100 focus-within:opacity-100')) : ''">
        <span class="material-symbols-outlined text-3xl">{{ busy() ? 'hourglass_top' : 'upload' }}</span>
        <span class="text-sm font-bold">{{ busy() ? status() : (value ? 'Replace image' : 'Drop an image here or click to choose') }}</span>
        <span *ngIf="!busy()" class="text-[11px] opacity-70">JPG, PNG, WebP or AVIF. It is resized and compressed automatically.</span>
        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" class="sr-only" (change)="onPick($event)" [disabled]="busy()">
      </label>
    </div>
    <p *ngIf="result()" class="text-[11px] text-green-700 px-1">{{ result() }}</p>
    <p *ngIf="error()" role="alert" class="text-[11px] text-red-700 px-1">{{ error() }}</p>
    <button *ngIf="value && !busy()" type="button" (click)="valueChange.emit('')" class="text-[11px] text-on-surface-variant underline px-1">Remove image</button>
  </div>`
})
export class ImageUploadComponent {
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  @Input() label = 'Image';
  /** Blob folder: 'blog' or 'courses'. */
  @Input() folder: 'blog' | 'courses' = 'blog';
  @Input() value = '';
  @Input() alt = '';
  @Output() valueChange = new EventEmitter<string>();
  @Output() busyChange = new EventEmitter<boolean>();

  busy = signal(false);
  dragOver = signal(false);
  status = signal('');
  result = signal('');
  error = signal('');

  onPick(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file) this.upload(file);
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.dragOver.set(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) this.upload(file);
  }

  private setBusy(b: boolean) { this.busy.set(b); this.busyChange.emit(b); }

  async upload(file: File) {
    this.error.set(''); this.result.set('');
    if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type)) { this.error.set('Choose a JPG, PNG, WebP or AVIF image.'); return; }
    this.setBusy(true);
    try {
      this.status.set('Compressing...');
      const small = await compressImage(file);
      if (small.size > 4 * 1024 * 1024) throw new Error('The image is still larger than 4 MB after compression.');
      this.status.set('Uploading...');
      const res = await new Promise<any>((resolve, reject) => this.http.post<any>(`/api/upload?folder=${this.folder}`, small, {
        headers: { Authorization: `Bearer ${this.auth.token()}`, 'Content-Type': small.type, 'x-filename': small.name }
      }).subscribe({ next: resolve, error: reject }));
      this.valueChange.emit(res.url);
      this.result.set(`Uploaded: ${Math.round(file.size / 1024)} kB → ${Math.round(small.size / 1024)} kB (WebP).`);
    } catch (e: any) {
      this.error.set(e?.error?.message || e?.message || 'Upload failed. Please try again.');
    } finally {
      this.setBusy(false);
    }
  }
}
