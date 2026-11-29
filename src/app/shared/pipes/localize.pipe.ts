import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { localizePath, isEnglishOnly } from '../../core/i18n/lang';

/**
 * Turns an English site path into the path for the current language:
 * `'/time-study' | localize` gives '/nl/time-study' on Dutch pages.
 * Blog posts and course details are English only and keep their root path.
 * Impure because the language is a signal; the work is a string operation.
 */
@Pipe({ name: 'localize', standalone: true, pure: false })
export class LocalizePipe implements PipeTransform {
  private translation = inject(TranslationService);
  transform(path: string | null | undefined): string {
    if (!path) return path ?? '';
    if (!path.startsWith('/') || isEnglishOnly(path)) return path;
    const [p, hash] = path.split('#');
    return localizePath(p, this.translation.lang()) + (hash !== undefined ? '#' + hash : '');
  }
}
