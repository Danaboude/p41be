// Spam checks for the public contact and lead forms. Pure functions, so they are easy to test.

export interface LeadInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  subject: string;
  message: string;
  source: 'contact' | 'lead';
}

export type LeadVerdict =
  | { kind: 'ok'; lead: LeadInput }
  /** Bad input from what may be a real visitor: answer 400 so the form shows its error and the fallback email address. */
  | { kind: 'invalid'; reason: string }
  /** Looks like a bot: answer 200 as if it was sent, so the bot learns nothing, and send nothing. */
  | { kind: 'drop'; reason: string };

export const MIN_FILL_MS = 3_000; // nobody reads and fills the form in under 3 seconds
export const MAX_FILL_MS = 24 * 60 * 60 * 1000; // a form opened more than a day ago is stale

const LIMITS = { firstName: 80, lastName: 80, email: 160, phone: 40, address: 200, subject: 200, message: 5000 };
const EMAIL_RE = /^[^@\s<>"',;]{1,64}@[^@\s<>"',;]{1,255}\.[a-z]{2,24}$/i;
const LINK_RE = /(https?:\/\/|www\.|\[url|<a\s|\[link)/gi;
// Scripts the site is not written in (Cyrillic, Hebrew, Arabic, Thai, Japanese, Chinese, Korean).
// A message mostly in these is not for us: the site is EN, NL, FR and DE.
const FOREIGN_SCRIPT_RE = /[Ѐ-ӿ֐-׿؀-ۿ฀-๿぀-ヿ㐀-鿿가-힯]/g;
// Invisible characters that spam uses to dodge filters (no g flag: used with .test).
const ODD_CHAR_RE = /[​-‏‪-‮⁠-⁤﻿]/;
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const SPAM_WORDS_RE =
  /\b(casino|crypto ?currency|bitcoin|forex|viagra|cialis|loan offer|seo (services|ranking)|backlinks?|guest post|rank (your|on) google|first page of google|web ?design services|lead generation services)\b/i;

// Trim, cut to length and drop control characters. Only the message keeps its line breaks,
// so nothing can add a line to the email subject.
function text(v: unknown, max: number, multiline = false): string {
  let value = String(v ?? '').replace(/\r\n?/g, '\n');
  value = multiline ? value : value.replace(/[\n\t]+/g, ' ');
  return value.replace(CONTROL_RE, '').trim().slice(0, max);
}

function ratio(value: string, re: RegExp): number {
  const letters = value.replace(/[\s\d\p{P}\p{S}]/gu, '').length;
  if (!letters) return 0;
  return (value.match(re)?.length ?? 0) / letters;
}

export function checkLead(input: unknown, now = Date.now()): LeadVerdict {
  const body: Record<string, unknown> = input && typeof input === 'object' ? (input as Record<string, unknown>) : {};

  // 1. Honeypot: a hidden field real visitors never see or fill.
  if (String(body['website'] ?? '').trim()) return { kind: 'drop', reason: 'honeypot' };

  // 2. Time between page load and submit.
  const startedAt = Number(body['startedAt']);
  if (!Number.isFinite(startedAt) || startedAt <= 0) return { kind: 'invalid', reason: 'missing form time' };
  const elapsed = now - startedAt;
  if (elapsed < MIN_FILL_MS) return { kind: 'drop', reason: 'too fast' };
  if (elapsed > MAX_FILL_MS) return { kind: 'invalid', reason: 'stale form' };

  const lead: LeadInput = {
    firstName: text(body['firstName'], LIMITS.firstName),
    lastName: text(body['lastName'], LIMITS.lastName),
    email: text(body['email'], LIMITS.email).toLowerCase(),
    phone: text(body['phone'], LIMITS.phone),
    address: text(body['address'], LIMITS.address),
    subject: text(body['subject'], LIMITS.subject),
    message: text(body['message'], LIMITS.message, true),
    source: body['source'] === 'contact' ? 'contact' : 'lead'
  };

  if (!lead.firstName || !EMAIL_RE.test(lead.email)) return { kind: 'invalid', reason: 'missing name or email' };

  // 3. Content checks on the server.
  const name = lead.firstName + ' ' + lead.lastName;
  if (/[<>]|https?:|www\.|\.(com|ru|xyz|top|info|biz|online|site)\b/i.test(name)) return { kind: 'drop', reason: 'link in name' };
  if (/\d{4,}/.test(name)) return { kind: 'drop', reason: 'digits in name' };
  if (/https?:|www\./i.test([lead.subject, lead.phone, lead.address].join(' '))) {
    return { kind: 'drop', reason: 'link in short field' };
  }

  const all = [name, lead.subject, lead.message].join(' ');
  if ((lead.message.match(LINK_RE)?.length ?? 0) > 1) return { kind: 'drop', reason: 'too many links' };
  if (/\[url|\[link|<a\s|<\/a>|<script/i.test(all)) return { kind: 'drop', reason: 'markup' };
  if (ODD_CHAR_RE.test(all)) return { kind: 'drop', reason: 'invisible characters' };
  if (ratio(all, FOREIGN_SCRIPT_RE) > 0.3) return { kind: 'drop', reason: 'foreign script' };
  if (SPAM_WORDS_RE.test(all)) return { kind: 'drop', reason: 'spam words' };

  return { kind: 'ok', lead };
}
