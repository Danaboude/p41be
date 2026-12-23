import { describe, it, expect, vi, beforeEach } from 'vitest';

const send = vi.hoisted(() => vi.fn());
const limits = vi.hoisted(() => ({ overLimit: vi.fn(), recordHits: vi.fn() }));
vi.mock('resend', () => ({ Resend: class { emails = { send }; } }));
vi.mock('../api/lib/rate-limit', () => ({
  clientIp: () => '203.0.113.7',
  hashKey: (kind: string, v: string) => kind + ':' + v,
  overLimit: limits.overLimit,
  recordHits: limits.recordHits
}));

import handler from '../api/emails/lead/index';
import { checkLead, MIN_FILL_MS } from '../api/lib/lead-guard';

const NOW = 1_800_000_000_000;
const human = {
  source: 'contact',
  firstName: 'Ann Peeters',
  email: 'ann@example.be',
  subject: 'Tijdstudie',
  message: 'Goedemiddag,\nWij willen graag een demo van de tijdstudie software.\nGroeten, Ann',
  website: '',
  startedAt: NOW - 45_000
};

function req(body: any, headers: Record<string, string> = { origin: 'https://www.p41.be', host: 'www.p41.be' }): any {
  return { method: 'POST', body, headers };
}
function res() {
  const r: any = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis(), setHeader: vi.fn() };
  return r;
}

describe('checkLead', () => {
  it('accepts a normal message from a person', () => {
    const v = checkLead(human, NOW);
    expect(v.kind).toBe('ok');
    if (v.kind === 'ok') expect(v.lead.message).toContain('\n');
  });
  it('accepts the Academy form, which sends a course and no message', () => {
    const v = checkLead({ ...human, lastName: '', subject: 'Course: Time Study', message: '' }, NOW);
    expect(v.kind).toBe('ok');
  });
  it('accepts one link in the message (a person sharing their site)', () => {
    expect(checkLead({ ...human, message: 'Our site: https://example.be' }, NOW).kind).toBe('ok');
  });
  it('accepts French and German text with accents', () => {
    expect(checkLead({ ...human, firstName: 'Zoë Müller-Lefèvre', message: 'Bonjour, nous aimerions une démo. Grüße aus Köln.' }, NOW).kind).toBe('ok');
  });
  it.each([
    ['honeypot filled', { website: 'http://spam.example' }],
    ['sent too fast', { startedAt: NOW - (MIN_FILL_MS - 1) }],
    ['many links', { message: 'see https://a.example and https://b.example and www.c.example' }],
    ['link in name', { firstName: 'Cheap SEO https://x.example' }],
    ['bbcode', { message: '[url=https://x.example]click[/url]' }],
    ['spam words', { message: 'We offer SEO services to rank on Google first page of Google' }],
    ['foreign script', { message: 'Привет, мы предлагаем продвижение сайтов недорого' }],
    ['invisible characters', { message: 'Hel​lo friend' }],
    ['digits in name', { firstName: 'user84721' }]
  ])('drops bot-like input: %s', (_label, change) => {
    expect(checkLead({ ...human, ...change }, NOW).kind).toBe('drop');
  });
  it.each([
    ['no form time', { startedAt: undefined }],
    ['bad email', { email: 'not-an-email' }],
    ['no name', { firstName: '' }]
  ])('asks a person to fix the form: %s', (_label, change) => {
    expect(checkLead({ ...human, ...change }, NOW).kind).toBe('invalid');
  });
  it('removes line breaks from fields that go into the email subject', () => {
    const v = checkLead({ ...human, firstName: 'Ann\r\nBcc: Peeters' }, NOW);
    expect(v.kind).toBe('ok');
    if (v.kind === 'ok') expect(v.lead.firstName).not.toMatch(/[\r\n]/);
  });
});

describe('lead API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    process.env['RESEND_API_KEY'] = 're_test_only';
    limits.overLimit.mockResolvedValue(null);
    limits.recordHits.mockResolvedValue(undefined);
    send.mockResolvedValue({ data: { id: 'mail-1' }, error: null });
  });

  it('delivers a normal message', async () => {
    const r = res();
    await handler(req(human), r);
    expect(r.status).toHaveBeenCalledWith(200);
    expect(send).toHaveBeenCalledTimes(1);
    const mail = send.mock.calls[0][0];
    expect(mail.replyTo).toBe('ann@example.be');
    expect(mail.subject).toContain('Ann Peeters');
    expect(limits.recordHits).toHaveBeenCalled();
  });

  it('escapes HTML in the message', async () => {
    await handler(req({ ...human, message: 'Hello <b>there</b>' }), res());
    expect(send.mock.calls[0][0].html).toContain('&lt;b&gt;there&lt;/b&gt;');
  });

  it('silently drops a bot (answers 200, sends nothing)', async () => {
    const r = res();
    await handler(req({ ...human, website: 'filled' }), r);
    expect(r.status).toHaveBeenCalledWith(200);
    expect(send).not.toHaveBeenCalled();
  });

  it('silently drops a post that does not come from our pages', async () => {
    const r = res();
    await handler(req(human, { host: 'www.p41.be' }), r);
    expect(r.status).toHaveBeenCalledWith(200);
    expect(send).not.toHaveBeenCalled();
    await handler(req(human, { origin: 'https://evil.example', host: 'www.p41.be' }), res());
    expect(send).not.toHaveBeenCalled();
  });

  it('blocks a sender over the rate limit', async () => {
    limits.overLimit.mockResolvedValueOnce('lead-ip:203.0.113.7');
    const r = res();
    await handler(req(human), r);
    expect(r.status).toHaveBeenCalledWith(429);
    expect(send).not.toHaveBeenCalled();
  });

  it('still delivers when the rate limit store is down', async () => {
    limits.overLimit.mockRejectedValueOnce(new Error('db down'));
    const r = res();
    await handler(req(human), r);
    expect(r.status).toHaveBeenCalledWith(200);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('reports a failure when Resend refuses the message (no false "sent")', async () => {
    send.mockResolvedValueOnce({ data: null, error: { name: 'validation_error', message: 'bad key' } });
    const r = res();
    await handler(req(human), r);
    expect(r.status).toHaveBeenCalledWith(502);
    expect(JSON.stringify(r.json.mock.calls)).not.toContain('bad key');
  });

  it('rejects GET', async () => {
    const r = res();
    await handler({ method: 'GET', headers: {} } as any, r);
    expect(r.status).toHaveBeenCalledWith(405);
  });
});
