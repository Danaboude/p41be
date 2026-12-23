import { inject, signal } from '@angular/core';
import { DataService } from './services/data.service';
import type { Lang } from './i18n/lang';
import { CONTACT_EXTRA_FR } from './i18n/fr-extras';
import { CONTACT_EXTRA_DE } from './i18n/de-extras';

/** Shown when a message could not be sent. Always gives another way to reach P41. */
export const LEAD_ERROR: Record<Lang, string> = {
  en: 'Sorry, your message could not be sent. Please email ives@p41.be or call +32 496/16.65.54.',
  nl: 'Sorry, uw bericht kon niet worden verzonden. Mail naar ives@p41.be of bel +32 496/16.65.54.',
  fr: CONTACT_EXTRA_FR.error,
  de: CONTACT_EXTRA_DE.error
};

export interface LeadMessage { firstName: string; email: string; subject: string; message: string; }

/**
 * State and submit handler for a plain HTML form that sends a message to P41.
 * The form needs a hidden "website" field (honeypot). Call from a field initializer.
 */
export function useLeadForm(read: (value: (name: string) => string) => LeadMessage) {
  const data = inject(DataService);
  // When the form was shown. The server drops posts sent faster than a person can type.
  let startedAt = Date.now();
  const sending = signal(false);
  const submitted = signal(false);
  const failed = signal(false);

  const onSubmit = (event: Event) => {
    event.preventDefault();
    if (sending()) return;
    const form = event.target as HTMLFormElement;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const fields = new FormData(form);
    const value = (name: string) => String(fields.get(name) ?? '').trim();
    sending.set(true);
    submitted.set(false);
    failed.set(false);
    data.submitLead({ source: 'contact', lastName: '', ...read(value), website: value('website'), startedAt }).subscribe({
      next: () => {
        sending.set(false);
        submitted.set(true);
        form.reset();
        startedAt = Date.now();
      },
      error: () => {
        sending.set(false);
        failed.set(true);
      }
    });
  };

  return { sending: sending.asReadonly(), submitted: submitted.asReadonly(), failed: failed.asReadonly(), onSubmit };
}
