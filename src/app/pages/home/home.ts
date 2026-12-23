import { Component, computed, inject, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../core/services/translation.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { LEAD_ERROR, useLeadForm } from '../../core/lead-form';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';
import { BooksComponent } from './sections/books/books';
import { BlogSectionComponent } from './sections/blog/blog';
import { AboutP41Component } from './sections/about-p41/about-p41';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, LocalizePipe, BooksComponent, BlogSectionComponent, AboutP41Component],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnDestroy {
  private translationService = inject(TranslationService);
  private sanitizer = inject(DomSanitizer);
  private router = inject(Router);

  t = this.translationService.t;
  lang = this.translationService.lang;
  lead = useLeadForm(v => ({ firstName: v('name'), email: v('email'), subject: 'Inquiry from the home page', message: v('message') }));
  leadError = computed(() => LEAD_ERROR[this.lang()]);
  activeVideo = signal<string | null>(null);

  /** Controls CSS animation-play-state on the carousel track */
  carouselPaused = signal(false);

  clients = [
    { name: 'CNH', logo: '/client-logos/cnh.webp', w: 311, h: 191 },
    { name: 'Petersime', logo: '/client-logos/petersime.webp', w: 197, h: 182 },
    { name: 'RAL', logo: '/client-logos/ral.webp', w: 151, h: 92 },
    { name: 'Smart Logistics', logo: '/client-logos/smart-logistics.webp', w: 200, h: 201 },
    { name: 'TML', logo: '/client-logos/tml.webp', w: 282, h: 278 },
    { name: 'Volvo', logo: '/client-logos/volvo.webp', w: 300, h: 282 }
  ];

  videos = [
    { id: 'prKQoH93dSM', title: 'Industrial Strategy in Practice',      thumbnail: 'https://img.youtube.com/vi/prKQoH93dSM/hqdefault.jpg' },
    { id: '4igyrDqrCDo', title: 'Operational Excellence Keynote',        thumbnail: 'https://img.youtube.com/vi/4igyrDqrCDo/hqdefault.jpg' },
    { id: '2Nls5kkqYeo', title: 'Lean Manufacturing Insights',           thumbnail: 'https://img.youtube.com/vi/2Nls5kkqYeo/hqdefault.jpg' },
    { id: 'WBnHxlVSr1I', title: 'Future of Industrial Engineering',      thumbnail: 'https://img.youtube.com/vi/WBnHxlVSr1I/hqdefault.jpg' },
    { id: 'igsNEOm6Xcc', title: 'Process Optimization Workshop',         thumbnail: 'https://img.youtube.com/vi/igsNEOm6Xcc/hqdefault.jpg' },
    { id: '7eUloohokjc', title: 'Leadership in Engineering',             thumbnail: 'https://img.youtube.com/vi/7eUloohokjc/hqdefault.jpg' },
    { id: '2PJzXcsdCtw', title: 'The Goal Theory of Constraints',      thumbnail: 'https://img.youtube.com/vi/2PJzXcsdCtw/hqdefault.jpg' },
    { id: '4KFfxETqfnU', title: 'Innovation & Structured Thinking',      thumbnail: 'https://img.youtube.com/vi/4KFfxETqfnU/hqdefault.jpg' }
  ];

  scrollToTools() {
    document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  navigateToAbout() {
    this.router.navigateByUrl(this.translationService.path('/about')).then(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  navigateToConsultancy() {
    this.router.navigateByUrl(this.translationService.path('/consultancy')).then(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  navigateToAcademy() {
    this.router.navigateByUrl(this.translationService.path('/academy')).then(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  navigateToTimeStudy() {
    this.router.navigateByUrl(this.translationService.path('/time-study')).then(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  navigateToTeamPlanner() {
    this.router.navigateByUrl(this.translationService.path('/teamplanner')).then(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  pauseCarousel()  { this.carouselPaused.set(true);  }
  resumeCarousel() { this.carouselPaused.set(false); }

  playVideo(id: string) {
    this.activeVideo.set(id);
    this.pauseCarousel();
  }

  closeVideo() {
    this.activeVideo.set(null);
    this.resumeCarousel();
  }

  getSafeUrl(id: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`
    );
  }

  onImgError(event: Event) {
    const img = event.target as HTMLImageElement;
    if (img.src.includes('hqdefault')) {
      img.src = img.src.replace('hqdefault', 'mqdefault');
    }
  }

  ngOnDestroy() {}
}
