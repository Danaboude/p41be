// Page copy for /impressum: the legal notice. Factual only: no hosting location, no certifications.
// NL uses "u", FR "vous", DE "Sie".

import type { Lang } from '../../core/i18n/lang';

/** VAT / company number of Principe 41 (KBO). The row is only shown when this is not empty. */
export const COMPANY_VAT_ID: string = 'BE0773.583.710';

export const COMPANY = {
  name: 'Principe 41 (P41 Industrial Intelligence)',
  linkedinName: 'P41 - Partners in Process Innovation',
  responsible: 'Ives De Saeger',
  street: 'Frans Blocklaan 14',
  city: '2620 Hemiksem',
  email: 'ives@p41.be',
  phone: '+32 496 16 65 54',
  phoneHref: 'tel:+32496166554',
  odrUrl: 'https://ec.europa.eu/consumers/odr'
} as const;

export interface ImpressumContent {
  tag: string;
  title: string;
  intro: string;
  back: string;
  contact_title: string;
  label_company: string;
  label_linkedin: string;
  label_address: string;
  country: string;
  label_email: string;
  label_phone: string;
  label_vat: string;
  responsible_title: string;
  responsible_role: string;
  liability_content_title: string;
  liability_content: string[];
  liability_links_title: string;
  liability_links: string[];
  copyright_title: string;
  copyright: string[];
  odr_title: string;
  odr_text: string;
  odr_contact: string;
  privacy_title: string;
  privacy_text: string;
  privacy_link: string;
}

const en: ImpressumContent = {
  tag: 'Legal',
  title: 'Legal notice',
  intro: 'Who is behind this website and how to reach us.',
  back: 'Back to home',
  contact_title: 'Contact',
  label_company: 'Company',
  label_linkedin: 'On LinkedIn',
  label_address: 'Address',
  country: 'Belgium',
  label_email: 'Email',
  label_phone: 'Phone',
  label_vat: 'VAT / company number',
  responsible_title: 'Responsible for the content',
  responsible_role: 'Founder',
  liability_content_title: 'Liability for content',
  liability_content: [
    'We write the content of this website with care. We cannot, however, guarantee that it is complete, correct and up to date at all times.',
    'The information on this website is general information. It is not advice for your specific situation.'
  ],
  liability_links_title: 'Liability for links',
  liability_links: [
    'This website contains links to websites of third parties. We have no influence on their content, so the operator of each linked website is responsible for it.',
    'If we learn that a linked website contains unlawful content, we remove the link.'
  ],
  copyright_title: 'Copyright',
  copyright: [
    'Texts, images, screenshots and films on this website are protected by copyright. Unless stated otherwise, the rights belong to P41 Industrial Intelligence.',
    'Copying or reusing them requires our prior written permission.'
  ],
  odr_title: 'Questions and complaints',
  odr_text: '',
  odr_contact: 'For questions or complaints, contact us directly at',
  privacy_title: 'Privacy',
  privacy_text: 'How we handle personal data is described in our privacy policy.',
  privacy_link: 'Read the privacy policy'
};

const nl: ImpressumContent = {
  tag: 'Juridisch',
  title: 'Wettelijke vermeldingen',
  intro: 'Wie achter deze website staat en hoe u ons bereikt.',
  back: 'Terug naar home',
  contact_title: 'Contact',
  label_company: 'Bedrijf',
  label_linkedin: 'Op LinkedIn',
  label_address: 'Adres',
  country: 'België',
  label_email: 'E-mail',
  label_phone: 'Telefoon',
  label_vat: 'Btw- / ondernemingsnummer',
  responsible_title: 'Verantwoordelijk voor de inhoud',
  responsible_role: 'Oprichter',
  liability_content_title: 'Aansprakelijkheid voor de inhoud',
  liability_content: [
    'We stellen de inhoud van deze website met zorg op. We kunnen echter niet garanderen dat ze op elk moment volledig, juist en actueel is.',
    'De informatie op deze website is algemene informatie. Ze is geen advies voor uw specifieke situatie.'
  ],
  liability_links_title: 'Aansprakelijkheid voor links',
  liability_links: [
    'Deze website bevat links naar websites van derden. Op hun inhoud hebben wij geen invloed; de beheerder van elke gelinkte website is daarvoor verantwoordelijk.',
    'Vernemen we dat een gelinkte website onrechtmatige inhoud bevat, dan verwijderen we de link.'
  ],
  copyright_title: 'Auteursrecht',
  copyright: [
    'Teksten, afbeeldingen, schermafbeeldingen en films op deze website zijn auteursrechtelijk beschermd. Tenzij anders vermeld, liggen de rechten bij P41 Industrial Intelligence.',
    'Kopiëren of hergebruiken kan alleen met onze voorafgaande schriftelijke toestemming.'
  ],
  odr_title: 'Vragen en klachten',
  odr_text: '',
  odr_contact: 'Voor vragen of klachten kunt u ons rechtstreeks contacteren via',
  privacy_title: 'Privacy',
  privacy_text: 'Hoe wij met persoonsgegevens omgaan, leest u in ons privacybeleid.',
  privacy_link: 'Lees het privacybeleid'
};

const fr: ImpressumContent = {
  tag: 'Juridique',
  title: 'Mentions légales',
  intro: 'Qui se trouve derrière ce site et comment nous joindre.',
  back: 'Retour à l\'accueil',
  contact_title: 'Contact',
  label_company: 'Entreprise',
  label_linkedin: 'Sur LinkedIn',
  label_address: 'Adresse',
  country: 'Belgique',
  label_email: 'E-mail',
  label_phone: 'Téléphone',
  label_vat: 'N° de TVA / d\'entreprise',
  responsible_title: 'Responsable du contenu',
  responsible_role: 'Fondateur',
  liability_content_title: 'Responsabilité quant au contenu',
  liability_content: [
    'Nous rédigeons le contenu de ce site avec soin. Nous ne pouvons toutefois pas garantir qu\'il soit à tout moment complet, exact et à jour.',
    'Les informations de ce site sont des informations générales. Elles ne constituent pas un conseil adapté à votre situation particulière.'
  ],
  liability_links_title: 'Responsabilité quant aux liens',
  liability_links: [
    'Ce site contient des liens vers des sites de tiers. Nous n\'avons aucune influence sur leur contenu ; l\'exploitant de chaque site lié en est responsable.',
    'Si nous apprenons qu\'un site lié contient un contenu illicite, nous supprimons le lien.'
  ],
  copyright_title: 'Droits d\'auteur',
  copyright: [
    'Les textes, images, captures d\'écran et films de ce site sont protégés par le droit d\'auteur. Sauf mention contraire, les droits appartiennent à P41 Industrial Intelligence.',
    'Toute copie ou réutilisation nécessite notre autorisation écrite préalable.'
  ],
  odr_title: 'Questions et réclamations',
  odr_text: '',
  odr_contact: 'Pour toute question ou réclamation, contactez-nous directement à l\'adresse',
  privacy_title: 'Vie privée',
  privacy_text: 'La manière dont nous traitons les données personnelles est décrite dans notre politique de confidentialité.',
  privacy_link: 'Lire la politique de confidentialité'
};

const de: ImpressumContent = {
  tag: 'Rechtliches',
  title: 'Impressum',
  intro: 'Wer hinter dieser Website steht und wie Sie uns erreichen.',
  back: 'Zurück zur Startseite',
  contact_title: 'Kontakt',
  label_company: 'Unternehmen',
  label_linkedin: 'Auf LinkedIn',
  label_address: 'Anschrift',
  country: 'Belgien',
  label_email: 'E-Mail',
  label_phone: 'Telefon',
  label_vat: 'USt-IdNr. / Unternehmensnummer',
  responsible_title: 'Verantwortlich für den Inhalt',
  responsible_role: 'Gründer',
  liability_content_title: 'Haftung für Inhalte',
  liability_content: [
    'Wir erstellen die Inhalte dieser Website mit Sorgfalt. Für Vollständigkeit, Richtigkeit und Aktualität können wir jedoch keine Gewähr übernehmen.',
    'Die Informationen auf dieser Website sind allgemeine Informationen. Sie sind keine Beratung für Ihren konkreten Fall.'
  ],
  liability_links_title: 'Haftung für Links',
  liability_links: [
    'Diese Website enthält Links zu Websites Dritter. Auf deren Inhalte haben wir keinen Einfluss; verantwortlich ist der jeweilige Betreiber der verlinkten Website.',
    'Erfahren wir, dass eine verlinkte Website rechtswidrige Inhalte enthält, entfernen wir den Link.'
  ],
  copyright_title: 'Urheberrecht',
  copyright: [
    'Texte, Bilder, Screenshots und Filme auf dieser Website sind urheberrechtlich geschützt. Soweit nicht anders angegeben, liegen die Rechte bei P41 Industrial Intelligence.',
    'Vervielfältigung oder Weiterverwendung bedarf unserer vorherigen schriftlichen Zustimmung.'
  ],
  odr_title: 'Fragen und Beschwerden',
  odr_text: '',
  odr_contact: 'Bei Fragen oder Beschwerden erreichen Sie uns direkt unter',
  privacy_title: 'Datenschutz',
  privacy_text: 'Wie wir mit personenbezogenen Daten umgehen, lesen Sie in unserer Datenschutzerklärung.',
  privacy_link: 'Zur Datenschutzerklärung'
};

export const IMPRESSUM_CONTENT: Record<Lang, ImpressumContent> = { en, nl, fr, de };

export const IMPRESSUM_SEO: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Legal Notice (Impressum) | P41',
    description: 'Legal notice of P41 Industrial Intelligence in Hemiksem, Belgium: contact details, responsible person, liability, copyright and how to reach us.'
  },
  nl: {
    title: 'Wettelijke vermeldingen | P41',
    description: 'Wettelijke vermeldingen van P41 Industrial Intelligence in Hemiksem: contactgegevens, verantwoordelijke voor de inhoud, aansprakelijkheid en auteursrecht.'
  },
  fr: {
    title: 'Mentions légales et coordonnées | P41',
    description: 'Mentions légales de P41 Industrial Intelligence à Hemiksem, Belgique : coordonnées, responsable du contenu, responsabilité, droits d\'auteur et contact.'
  },
  de: {
    title: 'Impressum und Anbieterangaben | P41',
    description: 'Impressum von P41 Industrial Intelligence in Hemiksem, Belgien: Kontaktdaten, Verantwortlicher für den Inhalt, Haftung, Urheberrecht und Beschwerden.'
  }
};
