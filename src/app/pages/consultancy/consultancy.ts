import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../core/services/translation.service';
import { WhyChooseComponent } from '../home/sections/why-choose/why-choose';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';

@Component({
  selector: 'app-consultancy',
  standalone: true,
  imports: [LocalizePipe, CommonModule, RouterLink, WhyChooseComponent],
  templateUrl: './consultancy.html'
})
export class ConsultancyComponent {
  private translationService = inject(TranslationService);
  t = this.translationService.t;
}
