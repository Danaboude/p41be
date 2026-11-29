import { RenderMode, ServerRoute } from '@angular/ssr';
import { PREFIXED_LANGS } from './core/i18n/lang';
import { slugify } from './core/slug';

const API_ORIGIN = 'https://www.p41.be';
const GUIDE_SLUGS = ['time-study', 'line-balancing', 'takt-cycle-lead-time'];

async function fetchList(path: string): Promise<any[]> {
  try {
    const res = await fetch(API_ORIGIN + path);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    // Build must not fail when the API is unreachable; these pages then fall back to client rendering.
    return [];
  }
}

const guideRoute = (prefix: string): ServerRoute => ({
  path: `${prefix}guides/:slug`,
  renderMode: RenderMode.Prerender,
  async getPrerenderParams() { return GUIDE_SLUGS.map(slug => ({ slug })); }
});

export const serverRoutes: ServerRoute[] = [
  // Private: never prerendered, client-only, noindex (see vercel.json headers).
  { path: 'admin/**', renderMode: RenderMode.Client },
  { path: 'academy/access/:purchaseId', renderMode: RenderMode.Client },

  {
    path: 'blog/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const posts = await fetchList('/api/blog');
      return posts.map(p => ({ slug: String(p.slug || p.id) }));
    }
  },
  {
    // Readable course URLs (/academy/time-study). Old id URLs are 301-redirected in vercel.json.
    path: 'academy/:courseId',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const courses = await fetchList('/api/academy');
      return courses.map(c => ({ courseId: slugify(String(c.title)) || String(c.id) }));
    }
  },

  guideRoute(''),
  ...PREFIXED_LANGS.map(l => guideRoute(`${l}/`)),

  { path: '**', renderMode: RenderMode.Prerender }
];
