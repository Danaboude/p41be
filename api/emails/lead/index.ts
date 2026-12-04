import { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';
import { checkLead } from '../../lib/lead-guard';
import { clientIp, hashKey, overLimit, recordHits } from '../../lib/rate-limit';

const TO_EMAIL = process.env['LEAD_TO_EMAIL'] || 'ives@p41.be';
const FROM = process.env['LEAD_FROM'] || 'P41 Website <leads@p41.be>';

// Per IP and per email address: 3 messages an hour. For the whole site: 40 a day,
// so a bot farm on many IPs can not burn the Resend quota or flood the inbox.
export const PER_SENDER_LIMIT = 3;
export const PER_SENDER_WINDOW = 60 * 60 * 1000;
export const SITE_DAILY_LIMIT = 40;

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

const header = (req: VercelRequest, name: string) => {
  const v = req.headers[name];
  return String((Array.isArray(v) ? v[0] : v) ?? '');
};

/** Browsers send Origin on every POST. A form post from our own pages has the same host. */
export function sameOrigin(req: VercelRequest): boolean {
  const origin = header(req, 'origin');
  if (!origin) return false;
  let host: string;
  try {
    host = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }
  const own = (header(req, 'x-forwarded-host') || header(req, 'host')).toLowerCase();
  const allowed = new Set([own, 'p41.be', 'www.p41.be', 'localhost:4200', 'localhost:3000']);
  return allowed.has(host);
}

let resendClient: Resend | null = null;
function mailer(): Resend | null {
  const key = process.env['RESEND_API_KEY'];
  if (!key) return null;
  resendClient ??= new Resend(key);
  return resendClient;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Scripts posting straight at the API, without our page: say "ok" and send nothing.
  if (!sameOrigin(req)) {
    console.warn('[lead] dropped: foreign or missing origin');
    return res.status(200).json({ success: true });
  }

  const verdict = checkLead(req.body);
  if (verdict.kind === 'drop') {
    console.warn('[lead] dropped:', verdict.reason);
    return res.status(200).json({ success: true });
  }
  if (verdict.kind === 'invalid') {
    return res.status(400).json({ error: 'Please check the form and try again.' });
  }
  const lead = verdict.lead;

  const resend = mailer();
  if (!resend) {
    console.error('[lead] RESEND_API_KEY is missing');
    return res.status(503).json({ error: 'Mail service unavailable' });
  }

  // Rate limits. If the database is down we still deliver: a lost customer costs more than one spam mail.
  const senderKeys = [hashKey('lead-ip', clientIp(req)), hashKey('lead-email', lead.email)];
  const siteKey = 'lead-site:all';
  try {
    if (await overLimit(senderKeys, PER_SENDER_LIMIT, PER_SENDER_WINDOW)) {
      return res.status(429).json({ error: 'Too many messages. Please try again later or email ives@p41.be.' });
    }
    if (await overLimit([siteKey], SITE_DAILY_LIMIT, 24 * 60 * 60 * 1000)) {
      console.error('[lead] site-wide daily limit reached');
      return res.status(429).json({ error: 'Too many messages. Please try again later or email ives@p41.be.' });
    }
    await recordHits([...senderKeys, siteKey]);
  } catch (error) {
    console.error('[lead] rate limit check failed, sending anyway:', error);
  }

  const isContact = lead.source === 'contact';
  const html = `
    <h2>New ${isContact ? 'contact message' : 'lead'} from the P41 website</h2>
    <p><strong>Name:</strong> ${esc(lead.firstName)} ${esc(lead.lastName)}</p>
    <p><strong>Email:</strong> ${esc(lead.email)}</p>
    <p><strong>Phone:</strong> ${esc(lead.phone) || 'N/A'}</p>
    <p><strong>Address:</strong> ${esc(lead.address) || 'N/A'}</p>
    <p><strong>Subject:</strong> ${esc(lead.subject) || 'N/A'}</p>
    ${lead.message ? `<p><strong>Message:</strong><br>${esc(lead.message).split('\n').join('<br>')}</p>` : ''}
  `;
  const text = [
    `Name: ${lead.firstName} ${lead.lastName}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || 'N/A'}`,
    `Address: ${lead.address || 'N/A'}`,
    `Subject: ${lead.subject || 'N/A'}`,
    lead.message ? `\n${lead.message}` : ''
  ].join('\n');

  try {
    // The Resend SDK reports failures in `error` instead of throwing, so check it.
    const { data, error } = await resend.emails.send({
      from: FROM,
      to: TO_EMAIL,
      replyTo: lead.email,
      subject: `${isContact ? 'Contact' : 'New Lead'}: ${lead.firstName} ${lead.lastName} - ${lead.email}`.slice(0, 250),
      html,
      text
    });
    if (error) {
      console.error('[lead] Resend refused the message:', error.name, error.message);
      return res.status(502).json({ error: 'The message could not be sent. Please email ives@p41.be.' });
    }
    return res.status(200).json({ success: true, id: data?.id });
  } catch (error) {
    console.error('[lead] send failed:', error);
    return res.status(502).json({ error: 'The message could not be sent. Please email ives@p41.be.' });
  }
}
