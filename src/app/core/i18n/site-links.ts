import type { Lang } from './lang';

// Short page names that are not in the main menu, per language. Used by the footer and the breadcrumbs.
export const SITE_LINKS: Record<Lang, { tools: string; guides: string; installers: string; privacy: string; legal: string }> = {
  en: { tools: 'Free calculators', guides: 'Guides', installers: 'TeamPlanner for installers', privacy: 'Privacy policy', legal: 'Legal notice' },
  nl: { tools: 'Gratis calculators', guides: 'Gidsen', installers: 'TeamPlanner voor installateurs', privacy: 'Privacybeleid', legal: 'Wettelijke vermeldingen' },
  fr: { tools: 'Calculateurs gratuits', guides: 'Guides', installers: 'TeamPlanner pour installateurs', privacy: 'Politique de confidentialité', legal: 'Mentions légales' },
  de: { tools: 'Kostenlose Rechner', guides: 'Leitfäden', installers: 'TeamPlanner für Monteure', privacy: 'Datenschutz', legal: 'Impressum' }
};
