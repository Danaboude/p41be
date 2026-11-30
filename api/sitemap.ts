import { VercelRequest, VercelResponse } from '@vercel/node';
import prisma from './lib/prisma';
import { SITE_FILMS } from '../src/app/core/films';
import { LANGS, HREFLANG, LOCALIZED_STATIC_PATHS, localizePath } from '../src/app/core/i18n/lang';
import { slugify } from '../src/app/core/slug';

const base = 'https://www.p41.be';

const day = (d: Date) => d.toISOString().slice(0, 10);
// Last content change of the static (code-built) pages. Bump this when a release changes their copy.
const STATIC_LASTMOD = '2026-11-30';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Google video sitemap entries for the self-hosted films shown on a page (all language versions show the films).
const videoTags = (path: string) => SITE_FILMS.filter(f => f.page === path).map(f =>
  '<video:video>'
  + `<video:thumbnail_loc>${esc(base + f.poster)}</video:thumbnail_loc>`
  + `<video:title>${esc(f.name)}</video:title>`
  + `<video:description>${esc(f.description)}</video:description>`
  + `<video:content_loc>${esc(base + f.file)}</video:content_loc>`
  + `<video:duration>${f.durationSec}</video:duration>`
  + `<video:publication_date>${f.uploadDate}</video:publication_date>`
  + '<video:family_friendly>yes</video:family_friendly>'
  + '</video:video>'
).join('');

// Every language version lists all versions (including itself) plus x-default, as Google asks.
const alternates = (path: string) =>
  LANGS.flatMap(l => HREFLANG[l].map(code => `<xhtml:link rel="alternate" hreflang="${code}" href="${esc(base + localizePath(path, l))}"/>`)).join('')
  + `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(base + localizePath(path, 'en'))}"/>`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.setHeader('Allow', 'GET, HEAD'); return res.status(405).end(); }
  try {
    const [posts, courses] = await Promise.all([
      prisma.blogPost.findMany({ select: { id: true, slug: true, updatedAt: true } }),
      prisma.course.findMany({ select: { id: true, title: true, updatedAt: true } })
    ]);
    const entries: string[] = [];
    for (const path of LOCALIZED_STATIC_PATHS) {
      for (const lang of LANGS) {
        const loc = base + localizePath(path, lang);
        entries.push(`  <url><loc>${esc(loc)}</loc><lastmod>${STATIC_LASTMOD}</lastmod>${alternates(path)}${videoTags(path)}</url>`);
      }
    }
    for (const p of posts) {
      entries.push(`  <url><loc>${esc(`${base}/blog/${encodeURIComponent(p.slug || p.id)}`)}</loc><lastmod>${day(p.updatedAt)}</lastmod></url>`);
    }
    for (const c of courses) {
      entries.push(`  <url><loc>${esc(`${base}/academy/${encodeURIComponent(slugify(c.title) || c.id)}`)}</loc><lastmod>${day(c.updatedAt)}</lastmod></url>`);
    }
    const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
      + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n'
      + entries.join('\n')
      + '\n</urlset>\n';
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).send(xml);
  } catch {
    return res.status(503).end('Sitemap temporarily unavailable');
  }
}
