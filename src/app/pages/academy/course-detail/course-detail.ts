import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { DataService } from '../../../core/services/data.service';
import { NotificationService } from '../../../core/services/notification.service';
import { SeoService } from '../../../core/services/seo.service';
import { FOUNDER_REF } from '../../../core/site-graph';
import { slugify, coursePath } from '../../../core/slug';
import { LocalizePipe } from '../../../shared/pipes/localize.pipe';

interface RelatedLink { path: string; icon: string; title: string; text: string; }
const GUIDE_TIME_STUDY: RelatedLink = { path: '/guides/time-study', icon: 'menu_book', title: 'Guide: how to do a time study', text: 'Elements, cycles, performance rating and allowances, with a worked example.' };
const GUIDE_LINE_BALANCING: RelatedLink = { path: '/guides/line-balancing', icon: 'menu_book', title: 'Guide: line balancing with a Yamazumi chart', text: 'Takt, bottleneck and balance loss, step by step.' };
const GUIDE_TAKT: RelatedLink = { path: '/guides/takt-cycle-lead-time', icon: 'menu_book', title: 'Guide: takt time vs cycle time vs lead time', text: 'What each one measures and how they fit together.' };
const TOOL_TAKT: RelatedLink = { path: '/tools/takt-time-calculator', icon: 'calculate', title: 'Takt time calculator', text: 'Free: takt time from available time and customer demand.' };
const TOOL_BALANCE: RelatedLink = { path: '/tools/line-balancing-calculator', icon: 'calculate', title: 'Line balancing calculator', text: 'Free: Yamazumi chart, bottleneck and balance loss.' };
const TOOL_COST: RelatedLink = { path: '/tools/cost-price-calculator', icon: 'calculate', title: 'Cost price per unit calculator', text: 'Free: labour, waiting time, machines and overhead per unit.' };
const RELATED: Record<string, RelatedLink[]> = {
  'time-study': [GUIDE_TIME_STUDY, GUIDE_LINE_BALANCING, TOOL_BALANCE, TOOL_COST],
  'yamazumi-reducing-balance-losses': [GUIDE_LINE_BALANCING, GUIDE_TAKT, TOOL_BALANCE, TOOL_TAKT],
  'lean-thinking-intro-value-stream-mapping': [GUIDE_TAKT, GUIDE_LINE_BALANCING, TOOL_TAKT],
  'improve-flow-with-smarter-layout': [GUIDE_TAKT, GUIDE_LINE_BALANCING, TOOL_TAKT],
  'quick-changeover-smed': [GUIDE_TAKT, TOOL_TAKT],
  'performance-improvement-for-smes': [TOOL_COST, GUIDE_TAKT],
  'makigami-from-paper-to-digitalization': [GUIDE_TAKT],
  'building-a-continuous-improvement-culture': [GUIDE_TIME_STUDY, GUIDE_LINE_BALANCING]
};

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [LocalizePipe, CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './course-detail.html',
  styleUrls: ['./course-detail.css']
})
export class CourseDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private dataService = inject(DataService);
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private notificationService = inject(NotificationService);
  private seoService = inject(SeoService);
  private location = inject(Location);
  coursePath = coursePath;

  checkoutForm: FormGroup;
  showCheckout = signal(false);
  isCheckingOut = signal(false);

  constructor() {
    this.checkoutForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s\-]{7,15}$/)]],
      address: [''],
      vatCompany: [''],
      vatAddress: ['']
    });
  }

  course = signal<any | null>(null);
  allCourses = signal<any[]>([]);
  isLoading = signal(true);
  expandedModule = signal<number | null>(null);

  otherCourses = computed(() => {
    return this.allCourses().filter(c => c.id !== this.course()?.id).slice(0, 3);
  });

  isFree = computed(() => {
    const c = this.course();
    if (!c) return false;
    // Check both the isPaid flag and the price string
    if (c.isPaid === false) return true;
    const rawPrice = String(c.price).replace(/[^\d.,]/g, '').replace(',', '.');
    return rawPrice === '' || parseFloat(rawPrice) === 0;
  });

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const courseId = params.get('courseId');
      this.loadData(courseId);
    });

    this.route.queryParamMap.subscribe(queryParams => {
      const paymentStatus = queryParams.get('payment');
      const paymentId = queryParams.get('id');

      if (paymentStatus === 'success' && paymentId) {
        // Verify payment and trigger email fallback on server
        this.http.get<any>(`/api/payments/mollie?id=${paymentId}`).subscribe({
          next: (res) => {
            if (res.status === 'paid') {
              this.notificationService.success('Payment succeeded! Welcome to the course.', 10000);
            } else {
              this.notificationService.show('Payment status: ' + res.status, 'info');
            }
            // Clear query parameters from URL
            window.history.replaceState({}, '', window.location.pathname);
          },
          error: (err) => {
            console.error('Confirmation error:', err);
            this.notificationService.error('Could not verify payment status.');
          }
        });
      } else if (paymentStatus === 'success') {
        // Legacy fallback if no ID is present
        this.notificationService.success('Payment succeeded! Welcome to the course.', 10000);
        window.history.replaceState({}, '', window.location.pathname);
      }
    });
  }

  loadData(courseId: string | null) {
    this.isLoading.set(true);
    // Fetch all courses to find the current one and populate suggestions
    this.dataService.getCourses().subscribe({
      next: (courses) => {
        this.allCourses.set(courses);
        // Courses are addressed by a slug made from the title; old id links still resolve.
        const found = courses.find(c => slugify(c.title) === courseId) || courses.find(c => c.id === courseId);
        this.course.set(found || null);

        if (found) {
          const path = coursePath(found);
          const url = 'https://www.p41.be' + path;
          // Old /academy/<id> link opened in the browser: show the readable URL.
          if (courseId !== path.split('/').pop() && typeof window !== 'undefined') {
            this.location.replaceState(path);
          }
          const description = found.seoDescription?.trim() || found.description || found.shortDescription;
          const longTitle = `${found.title}: Free Course | P41 Academy`;
          const free = this.isFree();
          this.seoService.updateSeoTags({
            title: found.seoTitle?.trim() || (this.isFree() && longTitle.length <= 60 ? longTitle : `${found.title} | P41 Academy`),
            description,
            url,
            image: found.image ? new URL(found.image, 'https://www.p41.be/').href : undefined,
            jsonLd: {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Course',
                  '@id': url + '#course',
                  name: found.title,
                  description,
                  url,
                  inLanguage: 'en',
                  ...(found.level ? { educationalLevel: found.level } : {}),
                  ...(Array.isArray(found.whatYouLearn) && found.whatYouLearn.length ? { teaches: found.whatYouLearn } : {}),
                  ...(found.image ? { image: new URL(found.image, 'https://www.p41.be/').href } : {}),
                  provider: { '@type': 'Organization', '@id': 'https://www.p41.be/#organization', name: 'P41 Industrial Intelligence', url: 'https://www.p41.be' },
                  instructor: !found.instructor || found.instructor === 'Ives De Saeger' ? FOUNDER_REF : { '@type': 'Person', name: found.instructor },
                  offers: {
                    '@type': 'Offer',
                    category: free ? 'Free' : 'Paid',
                    price: free ? 0 : (parseFloat(String(found.price).replace(/[^0-9.,]/g, '').replace(',', '.')) || undefined),
                    priceCurrency: 'EUR',
                    availability: 'https://schema.org/InStock',
                    url
                  },
                  hasCourseInstance: {
                    '@type': 'CourseInstance',
                    courseMode: 'Online',
                    inLanguage: 'en'
                  }
                },
                {
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'P41', item: 'https://www.p41.be/' },
                    { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://www.p41.be/academy' },
                    { '@type': 'ListItem', position: 3, name: found.title, item: url }
                  ]
                }
              ]
            }
          });
        }

        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  /** Free guides and calculators on the same topic as this course (by course slug). */
  relatedLinks = computed(() => {
    const c = this.course();
    return c ? RELATED[slugify(String(c.title))] ?? [] : [];
  });

  onImgLoad(event: Event) {
    (event.target as HTMLImageElement).classList.remove('opacity-0');
  }

  toggleModule(index: number) {
    this.expandedModule.set(this.expandedModule() === index ? null : index);
  }

  getStars(rating: number): number[] {
    return Array(Math.floor(rating || 0)).fill(0);
  }

  getTotalDuration(): string {
    const course = this.course();
    if (!course || !course.modules || !Array.isArray(course.modules)) return '';
    let totalMinutes = 0;
    for (const m of course.modules) {
      const match = m.duration.match(/(\d+)/);
      if (match) totalMinutes += parseInt(match[1], 10);
    }
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  }

  startCheckout() {
    this.showCheckout.set(true);
  }

  submitCheckout() {
    if (this.checkoutForm.invalid || !this.course()) {
       this.checkoutForm.markAllAsTouched();
       return;
    }
    
    this.isCheckingOut.set(true);
    const payload = {
       courseId: this.course().id,
       ...this.checkoutForm.value
    };
    
    this.http.post<any>('/api/payments/mollie', payload).subscribe({
       next: (res) => {
          if (res.checkoutUrl) {
             window.location.href = res.checkoutUrl;
          } else if (res.status === 'free_success') {
             this.isCheckingOut.set(false);
             this.showCheckout.set(false);
             this.notificationService.success('Enrollment successful! Check your email for course access.', 10000);
          } else if (res.status === 'free_success_no_content') {
             this.isCheckingOut.set(false);
             this.showCheckout.set(false);
             this.notificationService.show('Thank you for your interest! This course currently has no downloadable materials available yet.', 'info');
          } else {
             this.isCheckingOut.set(false);
             alert('Enrollment failed');
          }
       },
       error: (err) => {
          this.isCheckingOut.set(false);
          alert('Error: ' + (err.error?.error || err.message));
       }
    });
  }
}
