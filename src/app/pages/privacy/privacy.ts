import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [LocalizePipe, CommonModule, RouterLink],
  templateUrl: './privacy.html',
  styleUrls: ['./privacy.css']
})
export class PrivacyComponent {
  private translationService = inject(TranslationService);
  t = this.translationService.t;
}
