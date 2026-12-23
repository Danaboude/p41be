import { describe, expect, it, vi } from 'vitest';

vi.mock('../api/lib/prisma', () => ({
  default: {
    blogPost: { findMany: vi.fn().mockResolvedValue([{ id: '1', slug: 'a-post', updatedAt: new Date('2026-10-01') }]) },
    course: { findMany: vi.fn().mockResolvedValue([{ id: '2', title: 'Time Study', updatedAt: new Date('2026-10-02') }]) }
  }
}));

import handler from '../api/sitemap';
import { LANGS, LOCALIZED_STATIC_PATHS } from '../src/app/core/i18n/lang';

describe('sitemap', () => {
  it('lists every page once, each with its own valid date', async () => {
    const res: any = { status: vi.fn().mockReturnThis(), send: vi.fn(), end: vi.fn(), setHeader: vi.fn() };
    await handler({ method: 'GET' } as any, res);
    expect(res.status).toHaveBeenCalledWith(200);
    const xml: string = res.send.mock.calls[0][0];
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    const dates = [...xml.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)].map(m => m[1]);
    expect(urls).toHaveLength(LOCALIZED_STATIC_PATHS.length * LANGS.length + 2);
    expect(new Set(urls).size).toBe(urls.length);
    expect(dates).toHaveLength(urls.length);
    for (const d of dates) expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    // One shared date for the whole site tells search engines nothing.
    expect(new Set(dates).size).toBeGreaterThan(3);
  });
});
