#!/usr/bin/env node
// SEO and AI-search check for any website. Node 22+, no dependencies, read-only.
//
//   node seo-check.mjs https://www.example.com
//   node seo-check.mjs http://localhost:4300 --origin https://www.example.com --forbid forbidden.txt --out report.json
//
// --origin <url>   The real site address, when you test a local copy (canonicals point there).
// --max <n>        Most pages to check (default 500).
// --concurrency <n> Requests at the same time (default 6). Use 3 on a slow server.
// --forbid <file>  Words that may not appear on the site: one regular expression per line, # is a comment.
// --out <file>     Save all findings as JSON.
// Exit code: 0 no errors, 1 errors found, 2 the check could not run.
//
// It reads the HTML as sent by the server, without JavaScript: that is what most AI crawlers see.
import { readFileSync, writeFileSync } from 'node:fs';

const argv = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = argv.indexOf('--' + name);
  return i >= 0 ? argv[i + 1] : fallback;
};
const start = argv[0];
if (!start || start.startsWith('--')) {
  console.error('Usage: node seo-check.mjs <url> [--origin <url>] [--max 500] [--concurrency 6] [--forbid file] [--out file]');
  process.exit(2);
}
const TEST = new URL(start).origin;
const REAL = new URL(opt('origin', start)).origin;
const MAX = Number(opt('max', 500));
const CONCURRENCY = Number(opt('concurrency', 6));
const FORBID = opt('forbid') ? readFileSync(opt('forbid'), 'utf8').split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#')).map(l => new RegExp(l, 'i')) : [];

const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'];
const LIMITS = { title: [25, 65], description: [70, 160], minWords: 100 };

const findings = [];
const add = (level, rule, page, detail) => findings.push({ level, rule, page, detail });

// ---------------------------------------------------------------- fetching
const toTest = url => url.startsWith(REAL + '/') || url === REAL ? TEST + url.slice(REAL.length) : url;
const toReal = url => url.startsWith(TEST) ? REAL + url.slice(TEST.length) : url;
const clean = url => { const u = new URL(url); u.hash = ''; return u.href; };

async function get(url, { method = 'GET', headers = {}, redirect = 'manual' } = {}) {
  let error;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { method, redirect, headers: { 'User-Agent': 'seo-check/1.0', ...headers }, signal: AbortSignal.timeout(20_000) });
      const body = method === 'HEAD' ? '' : await res.text();
      if (res.status !== 429 && res.status < 500) return { status: res.status, headers: res.headers, body };
      error = new Error('HTTP ' + res.status);
      if (attempt === 2) return { status: res.status, headers: res.headers, body };
    } catch (e) { error = e; }
    await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
  }
  return { status: 0, headers: new Headers(), body: '', error: String(error?.message || error) };
}

async function pool(items, worker) {
  const queue = [...items];
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => { while (queue.length) await worker(queue.shift()); }));
}

// ---------------------------------------------------------------- small HTML reader
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = s => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(parseInt(e.slice(e[1].toLowerCase() === 'x' ? 2 : 1), e[1].toLowerCase() === 'x' ? 16 : 10)) : ENT[e.toLowerCase()] ?? m);
const attrs = tag => {
  const out = {};
  for (const m of tag.replace(/^<[\w-]+/, '').matchAll(/([^\s=>"'/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) out[m[1].toLowerCase()] ??= decode(m[2] ?? m[3] ?? m[4] ?? '');
  return out;
};
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}(?=[\\s>/])(?:"[^"]*"|'[^']*'|[^>"'])*>`, 'gi'))].map(m => attrs(m[0]));
const text = html => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

function parse(html, url) {
  const noScript = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, '');
  const head = noScript.split(/<body\b/i)[0];
  const body = noScript.slice(head.length);
  const metas = tags(head, 'meta');
  const meta = n => metas.find(m => (m.name || m.property || '').toLowerCase() === n)?.content;
  const links = tags(head, 'link');
  const base = tags(head, 'base')[0]?.href;
  const baseUrl = base ? new URL(base, url).href : url;
  const abs = h => { try { return new URL(h, baseUrl).href; } catch { return null; } };
  const labelled = new Set(tags(body, 'label').map(l => l.for).filter(Boolean));
  const insideLabel = [...body.matchAll(/<label\b[\s\S]*?<\/label>/gi)].map(m => m[0]).join('');
  const fields = [...tags(body, 'input'), ...tags(body, 'select'), ...tags(body, 'textarea')].filter(f => !['hidden', 'submit', 'button', 'image', 'reset'].includes(f.type));
  const wrapped = new Set([...tags(insideLabel, 'input'), ...tags(insideLabel, 'select'), ...tags(insideLabel, 'textarea')].map(f => JSON.stringify(f)));
  return {
    url, meta, abs,
    lang: tags(html, 'html')[0]?.lang,
    title: text(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ''),
    canonical: links.find(l => l.rel === 'canonical')?.href,
    alternates: links.filter(l => l.rel === 'alternate' && l.hreflang).map(l => ({ lang: l.hreflang.toLowerCase(), href: abs(l.href) })),
    headings: [...body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(m => ({ level: +m[1], text: text(m[2]) })),
    jsonLd: [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]),
    images: tags(body, 'img'),
    anchors: tags(body, 'a').filter(a => a.href !== undefined),
    unlabelled: fields.filter(f => !(f.id && labelled.has(f.id)) && !f['aria-label'] && !f['aria-labelledby'] && !f.title && !wrapped.has(JSON.stringify(f))),
    deadForms: [...body.matchAll(/<form\b[\s\S]*?<\/form>/gi)].map(m => m[0]).filter(f => { const inner = [...tags(f, 'input'), ...tags(f, 'textarea'), ...tags(f, 'select')]; return inner.length && /<button(?![^>]*type="(?:button|reset)")|<input[^>]*type="submit"/i.test(f) && !inner.some(i => i.name) && !tags(f, 'form')[0].action; }).length,
    text: text(body), html
  };
}

// ---------------------------------------------------------------- site-level files
const t0 = Date.now();
const home = await get(TEST + '/');
if (home.status !== 200) { console.error(`Home page answered ${home.status} ${home.error || ''} ${home.headers.get('location') || ''}`); process.exit(2); }

const [robots, sitemap, llms, missing] = await Promise.all([
  get(TEST + '/robots.txt'), get(TEST + '/sitemap.xml'), get(TEST + '/llms.txt'), get(TEST + '/seo-check-missing-page-' + Date.now())]);

if (missing.status !== 404 && missing.status !== 410) add('error', 'not-found-status', '/', `An unknown page answers ${missing.status}, it should be 404`);
if (robots.status !== 200) add('error', 'robots', '/robots.txt', `Answers ${robots.status}`);
else {
  if (!/^sitemap:/im.test(robots.body)) add('warn', 'robots', '/robots.txt', 'No Sitemap line');
  const groups = [];
  let current = null, lastWasAgent = false;
  for (const line of robots.body.split(/\r?\n/)) {
    const m = line.replace(/#.*/, '').match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/);
    if (!m) continue;
    const key = m[1].toLowerCase();
    if (key === 'user-agent') { if (!lastWasAgent) groups.push(current = { agents: [], rules: [] }); current.agents.push(m[2].toLowerCase()); lastWasAgent = true; }
    else { lastWasAgent = false; if (current && (key === 'allow' || key === 'disallow')) current.rules.push([key, m[2]]); }
  }
  const blocked = AI_BOTS.concat('Googlebot', 'Bingbot').filter(bot => {
    const own = groups.filter(g => g.agents.includes(bot.toLowerCase()));
    const rules = (own.length ? own : groups.filter(g => g.agents.includes('*'))).flatMap(g => g.rules);
    return rules.some(r => r[0] === 'disallow' && r[1] === '/') && !rules.some(r => r[0] === 'allow' && r[1] === '/');
  });
  if (blocked.length) add(blocked.some(b => /googlebot|bingbot|search|user|perplexity/i.test(b)) ? 'error' : 'info', 'robots-blocked-bots', '/robots.txt', blocked.join(', '));
}

let sitemapUrls = [];
const lastmods = [];
async function readSitemap(res, name, depth = 0) {
  if (res.status !== 200 || !/<(urlset|sitemapindex)/.test(res.body)) { add(TEST === REAL ? 'error' : 'info', 'sitemap', name, `Not available (${res.status})`); return; }
  const locs = [...res.body.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => decode(m[1]));
  if (/<sitemapindex/.test(res.body) && depth < 2) { for (const l of locs) await readSitemap(await get(toTest(l)), l, depth + 1); return; }
  sitemapUrls.push(...locs);
  lastmods.push(...[...res.body.matchAll(/<lastmod>([^<]+)/g)].map(m => m[1].slice(0, 10)));
}
await readSitemap(sitemap, '/sitemap.xml');
if (lastmods.length > 10 && new Set(lastmods).size === 1) add('warn', 'sitemap-lastmod', '/sitemap.xml', `All ${lastmods.length} pages have the same date, search engines will ignore it`);

if (llms.status !== 200 || /<html/i.test(llms.body)) add('info', 'llms-txt', '/llms.txt', 'Not present (optional; Google ignores it, some AI tools read it)');
else if (!/^#\s+\S/m.test(llms.body)) add('warn', 'llms-txt', '/llms.txt', 'Has no "# Name" heading');

// ---------------------------------------------------------------- crawl
const pages = new Map();
const statusOf = new Map();
const seen = new Set();
let frontier = [TEST + '/', ...sitemapUrls.map(toTest)].map(clean);
const skipPage = u => /\.(png|jpe?g|webp|avif|gif|svg|ico|pdf|zip|mp4|webm|mp3|xml|txt|md|json|css|js|vtt|woff2?)$/i.test(new URL(u).pathname);
const linkSources = new Map();
while (frontier.length && seen.size < MAX) {
  const batch = [...new Set(frontier)].filter(u => !seen.has(u)).slice(0, MAX - seen.size);
  batch.forEach(u => seen.add(u));
  const next = [];
  await pool(batch, async url => {
    const res = await get(url);
    statusOf.set(url, { status: res.status, location: res.headers.get('location'), error: res.error });
    if (res.status !== 200 || !/html/.test(res.headers.get('content-type') || '')) return;
    const page = parse(res.body, url);
    page.xRobots = res.headers.get('x-robots-tag') || '';
    pages.set(url, page);
    for (const a of page.anchors) {
      const href = a.href && !/^(mailto|tel|javascript|data):/i.test(a.href) ? page.abs(a.href) : null;
      if (!href) continue;
      const target = clean(toTest(href));
      if (!target.startsWith(TEST + '/') || skipPage(target)) continue;
      if (!linkSources.has(target)) linkSources.set(target, new Set());
      linkSources.get(target).add(url);
      next.push(target);
    }
  });
  frontier = next.filter(u => !seen.has(u));
}
const path = u => toReal(u).slice(REAL.length) || '/';
const inSitemap = new Set(sitemapUrls.map(u => clean(toTest(u))));

for (const [url, s] of statusOf) {
  const from = linkSources.get(url);
  if (s.status === 0) add('warn', 'not-reachable', path(url), `No answer after 3 tries (${s.error}). Test again before you call it broken`);
  else if (s.status >= 400) add('error', 'broken-page', path(url), `${s.status}, linked from ${from ? [...from].slice(0, 3).map(path).join(', ') : 'the sitemap'}`);
  else if (s.status >= 300) add('warn', 'redirect', path(url), `${s.status} to ${s.location}, linked from ${from ? [...from].slice(0, 2).map(path).join(', ') : 'the sitemap'}`);
}

// ---------------------------------------------------------------- page checks
const titles = new Map(), descriptions = new Map();
const imageUse = new Map();
const ids = new Set(), refs = new Map();
const indexable = new Set();

for (const [url, p] of pages) {
  const at = path(url);
  const noindex = /noindex/i.test(p.meta('robots') || '') || /noindex/i.test(p.xRobots);
  if (noindex) { if (inSitemap.has(url)) add('error', 'noindex-in-sitemap', at, 'The page is in the sitemap but says noindex'); continue; }
  const canonical = p.canonical && p.abs(p.canonical);
  if (!canonical) add('error', 'canonical', at, 'No canonical link');
  else if (clean(toTest(canonical)).replace(/\/$/, '') !== url.split('?')[0].replace(/\/$/, '')) { add('info', 'canonical', at, `Points to another page: ${canonical}`); continue; }
  indexable.add(url);

  if (!p.lang) add('error', 'html-lang', at, 'No lang on <html>');
  if (!p.title) add('error', 'title', at, 'No title');
  else {
    if (p.title.length < LIMITS.title[0] || p.title.length > LIMITS.title[1]) add('warn', 'title-length', at, `${p.title.length} characters: ${p.title}`);
    titles.set(p.title, [...(titles.get(p.title) || []), at]);
  }
  const d = p.meta('description');
  if (!d) add('error', 'description', at, 'No meta description');
  else {
    if (d.length < LIMITS.description[0] || d.length > LIMITS.description[1]) add('warn', 'description-length', at, `${d.length} characters`);
    descriptions.set(d, [...(descriptions.get(d) || []), at]);
  }
  for (const tag of ['og:title', 'og:description', 'og:image', 'og:url']) if (!p.meta(tag)) add('warn', 'open-graph', at, `No ${tag}`);
  if (!p.meta('viewport')) add('error', 'viewport', at, 'No viewport meta tag');

  const h1 = p.headings.filter(h => h.level === 1);
  if (h1.length !== 1) add('error', 'h1', at, `${h1.length} H1 headings`);
  p.headings.forEach((h, i) => { if (i && h.level > p.headings[i - 1].level + 1) add('warn', 'heading-order', at, `H${p.headings[i - 1].level} to H${h.level}: ${h.text.slice(0, 60)}`); });

  const words = p.text.split(' ').length;
  if (words < LIMITS.minWords) add('warn', 'little-text-without-js', at, `${words} words in the HTML. AI crawlers mostly do not run JavaScript`);
  if (inSitemap.size && !inSitemap.has(url)) add('warn', 'not-in-sitemap', at, 'Can be indexed, but is not in the sitemap');
  if (!linkSources.has(url) && at !== '/') add('warn', 'orphan', at, 'No other page links here');

  for (const img of p.images) {
    if (img.alt === undefined) add('error', 'image-alt', at, img.src || img['data-src'] || 'image without src');
    if (!img.width || !img.height) add('warn', 'image-size', at, `${img.src}: no width and height (page can jump)`);
    if (img.src && !img.src.startsWith('data:')) { const src = p.abs(img.src); if (src) imageUse.set(toTest(src), (imageUse.get(toTest(src)) || new Set()).add(at)); }
    if (img.src && !/^(\/|https?:|data:)/.test(img.src)) add('warn', 'relative-image-path', at, `${img.src}: some crawlers ignore <base>, start the path with /`);
  }
  const og = p.meta('og:image');
  if (og) { const src = toTest(p.abs(og)); imageUse.set(src, (imageUse.get(src) || new Set()).add(at)); }
  for (const f of p.unlabelled) add('error', 'form-label', at, `Field without label: ${f.name || f.id || f.placeholder || f.type}`);
  if (p.deadForms) add('error', 'dead-form', at, `${p.deadForms} form(s) whose fields have no name and no action: check that it really sends`);

  // Structured data
  if (!p.jsonLd.length) add('warn', 'structured-data', at, 'No JSON-LD');
  const types = new Set();
  for (const block of p.jsonLd) {
    let data;
    try { data = JSON.parse(block); } catch (e) { add('error', 'json-ld-invalid', at, e.message); continue; }
    (function walk(n) {
      if (Array.isArray(n)) return n.forEach(walk);
      if (!n || typeof n !== 'object') return;
      const type = [].concat(n['@type'] || []);
      type.forEach(t => types.add(t));
      if (n['@id']) { if (type.length) ids.add(n['@id']); else refs.set(n['@id'], at); }
      const need = { Article: ['headline', 'author', 'image'], BlogPosting: ['headline', 'author', 'image'], Organization: ['name'], BreadcrumbList: ['itemListElement'], FAQPage: ['mainEntity'], VideoObject: ['name', 'thumbnailUrl', 'uploadDate'], Course: ['name', 'description', 'provider'], Product: ['name'], LocalBusiness: ['name', 'address'] };
      for (const t of type) for (const k of need[t] || []) if (!n[k]) add('error', 'schema-required', at, `${t} has no ${k}`);
      Object.values(n).forEach(walk);
    })(data);
  }
  if (p.jsonLd.length && at.split('/').filter(Boolean).filter(s => !/^[a-z]{2}(-[a-z]{2})?$/i.test(s)).length && !types.has('BreadcrumbList')) add('warn', 'breadcrumb', at, 'No BreadcrumbList');

  for (const re of FORBID) { const m = p.html.match(re); if (m) add('error', 'forbidden-words', at, `"${m[0]}" (rule ${re.source})`); }
}
for (const re of FORBID) { const m = llms.status === 200 && llms.body.match(re); if (m) add('error', 'forbidden-words', '/llms.txt', `"${m[0]}"`); }
for (const [value, where] of titles) if (where.length > 1) add('error', 'duplicate-title', where[0], `${where.length} pages: ${value}`);
for (const [value, where] of descriptions) if (where.length > 1) add('error', 'duplicate-description', where[0], `${where.length} pages: ${value.slice(0, 80)}`);
for (const [id, at] of refs) if (!ids.has(id)) add('warn', 'schema-dangling-id', at, `${id} is used, but not described on any page`);

// hreflang: every language version must link back
for (const url of indexable) {
  const p = pages.get(url);
  if (!p.alternates.length) continue;
  if (!p.alternates.some(a => clean(toTest(a.href)) === url)) add('error', 'hreflang', path(url), 'Does not list itself');
  if (!p.alternates.some(a => a.lang === 'x-default')) add('warn', 'hreflang', path(url), 'No x-default');
  for (const a of p.alternates) {
    const other = pages.get(clean(toTest(a.href)));
    if (!other) add('error', 'hreflang', path(url), `${a.lang} points to a page that was not found: ${a.href}`);
    else if (!other.alternates.some(b => clean(toTest(b.href)) === url)) add('error', 'hreflang', path(url), `${a.lang} does not link back`);
  }
}

// Images, and links in llms.txt
await pool([...imageUse].filter(([u]) => /^https?:/.test(u)), async ([url, where]) => {
  let r = await get(url, { method: 'HEAD', redirect: 'follow' });
  if (r.status === 405 || r.status === 403) r = await get(url, { redirect: 'follow' });
  if (r.status === 0) add('warn', 'image-not-reachable', [...where][0], `${url}: ${r.error}`);
  else if (r.status >= 400) add('error', 'broken-image', [...where][0], `${r.status} ${url} (${where.size} pages)`);
  else if (Number(r.headers.get('content-length')) > 300_000) add('warn', 'heavy-image', [...where][0], `${Math.round(r.headers.get('content-length') / 1000)} kB ${url}`);
});
if (llms.status === 200) await pool([...new Set([...llms.body.matchAll(/\]\((https?:[^)\s]+)\)/g)].map(m => m[1]))].filter(u => u.startsWith(REAL)), async u => {
  const known = statusOf.get(clean(toTest(u)))?.status ?? (await get(toTest(u))).status;
  if (known !== 200) add('error', 'llms-txt-link', '/llms.txt', `${known} ${u}`);
});

// ---------------------------------------------------------------- report
const count = l => findings.filter(f => f.level === l).length;
const summary = { tested: TEST, site: REAL, date: new Date().toISOString(), seconds: Math.round((Date.now() - t0) / 1000), pages: pages.size, indexable: indexable.size, sitemap: sitemapUrls.length, errors: count('error'), warnings: count('warn'), info: count('info') };
console.log(`\n${REAL}${TEST !== REAL ? ` (tested on ${TEST})` : ''}: ${pages.size} pages, ${summary.errors} errors, ${summary.warnings} warnings, ${summary.seconds} s`);
if (seen.size >= MAX) console.log(`Stopped at ${MAX} pages. Use --max for more.`);
for (const level of ['error', 'warn', 'info']) {
  const rules = Map.groupBy(findings.filter(f => f.level === level), f => f.rule);
  for (const [rule, list] of [...rules].sort((a, b) => b[1].length - a[1].length)) {
    console.log(`\n${level.toUpperCase()}  ${rule}  x${list.length}`);
    for (const f of list.slice(0, 5)) console.log(`   ${f.page}  ${f.detail}`);
    if (list.length > 5) console.log(`   ... and ${list.length - 5} more (see --out)`);
  }
}
if (opt('out')) writeFileSync(opt('out'), JSON.stringify({ summary, findings }, null, 1));
process.exitCode = summary.errors ? 1 : 0;
