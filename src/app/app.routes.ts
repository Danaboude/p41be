import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { BlogDetailComponent } from './pages/blog-detail/blog-detail';
import { BlogComponent } from './pages/blog/blog';
import { AboutComponent } from './pages/about/about';
import { AcademyComponent } from './pages/academy/academy';
import { CourseDetailComponent } from './pages/academy/course-detail/course-detail';
import { CourseAccessComponent } from './pages/academy/access/access';
import { ConsultancyComponent } from './pages/consultancy/consultancy';
import { ContactComponent } from './pages/contact/contact';
import { PREFIXED_LANGS } from './core/i18n/lang';

// Admin Imports
import { AdminLoginComponent } from './pages/admin/login/login';
import { AdminLayoutComponent } from './pages/admin/layout/layout';
import { AdminDashboardHomeComponent } from './pages/admin/dashboard-home/dashboard-home';
import { AdminAcademyComponent } from './pages/admin/academy/academy';
import { AdminBlogComponent } from './pages/admin/blog/blog';
import { adminGuard } from './core/guards/admin.guard';

/**
 * Pages that exist in every language. English is served at the root, the other languages
 * under /nl, /fr and /de (see core/i18n/lang.ts). Keep this list in sync with
 * LOCALIZED_STATIC_PATHS, which the sitemap and hreflang tags use.
 */
const localizedPages: Routes = [
  { path: '', pathMatch: 'full', component: HomeComponent, data: { seoKey: 'home' } },
  { path: 'about', component: AboutComponent, data: { seoKey: 'about' } },
  { path: 'consultancy', component: ConsultancyComponent, data: { seoKey: 'consultancy' } },
  { path: 'contact', component: ContactComponent, data: { seoKey: 'contact' } },
  { path: 'academy', component: AcademyComponent, data: { seoKey: 'academy' } },
  { path: 'blog', component: BlogComponent, data: { seoKey: 'blog' } },
  { path: 'privacy', loadComponent: () => import('./pages/privacy/privacy').then(m => m.PrivacyComponent), data: { seoKey: 'privacy' } },
  { path: 'impressum', loadComponent: () => import('./pages/impressum/impressum').then(m => m.ImpressumComponent), data: { seoKey: 'impressum', selfSeo: true } },
  { path: 'time-study', loadComponent: () => import('./pages/time-study/time-study').then(m => m.TimeStudyComponent), data: { seoKey: 'timeStudy', selfSeo: true } },
  { path: 'teamplanner', loadComponent: () => import('./pages/teamplanner/teamplanner').then(m => m.TeamPlannerComponent), data: { seoKey: 'teamPlanner', selfSeo: true } },
  { path: 'teamplanner/installers', loadComponent: () => import('./pages/teamplanner/installers/installers').then(m => m.TeamPlannerInstallersComponent), data: { seoKey: 'installers', selfSeo: true } },
  { path: 'time-registration', loadComponent: () => import('./pages/time-registration/time-registration').then(m => m.TimeRegistrationComponent), data: { seoKey: 'timeRegistration', selfSeo: true } },
  { path: 'tools', loadComponent: () => import('./pages/tools/tools-hub').then(m => m.ToolsHubComponent), data: { seoKey: 'tools', selfSeo: true } },
  { path: 'tools/takt-time-calculator', loadComponent: () => import('./pages/tools/calculator').then(m => m.CalculatorComponent), data: { seoKey: 'tool:takt', selfSeo: true } },
  { path: 'tools/line-balancing-calculator', loadComponent: () => import('./pages/tools/calculator').then(m => m.CalculatorComponent), data: { seoKey: 'tool:balance', selfSeo: true } },
  { path: 'tools/cost-price-calculator', loadComponent: () => import('./pages/tools/calculator').then(m => m.CalculatorComponent), data: { seoKey: 'tool:cost', selfSeo: true } },
  { path: 'guides', loadComponent: () => import('./pages/guides/guides-hub').then(m => m.GuidesHubComponent), data: { seoKey: 'guides', selfSeo: true } },
  { path: 'guides/:slug', loadComponent: () => import('./pages/guides/guide-detail').then(m => m.GuideDetailComponent), data: { seoKey: 'guide', selfSeo: true } },
];

export const routes: Routes = [
  ...localizedPages,

  // English only: the posts and courses are written in English.
  { path: 'academy/access/:purchaseId', component: CourseAccessComponent, data: { noindex: true } },
  { path: 'academy/:courseId', component: CourseDetailComponent, data: { seoKey: 'academy' } },
  { path: 'blog/:slug', component: BlogDetailComponent, data: { seoKey: 'blog' } },

  ...PREFIXED_LANGS.map(lang => ({ path: lang, data: { lang }, children: localizedPages })),

  // Admin Routes
  { path: 'admin/login', component: AdminLoginComponent },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardHomeComponent },
      { path: 'academy', component: AdminAcademyComponent },
      { path: 'academy/new', loadComponent: () => import('./pages/admin/academy/editor/editor').then(m => m.AdminCourseEditorComponent) },
      { path: 'academy/edit/:id', loadComponent: () => import('./pages/admin/academy/editor/editor').then(m => m.AdminCourseEditorComponent) },
      { path: 'blog', component: AdminBlogComponent },
      { path: 'settings', component: AdminDashboardHomeComponent }, // Placeholder
    ]
  },

  { path: '404', loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFoundComponent), data: { noindex: true } },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFoundComponent), data: { noindex: true } }
];
