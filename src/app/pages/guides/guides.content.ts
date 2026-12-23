// Copy for /guides and the three pillar guides, in EN, NL, FR and DE (written per language, not translated word for word).
// Rules: never name or show licensed standards, their code tables or the institutes behind them.
// Describe methods vendor-neutrally (stopwatch time study, work sampling, own standard times, rating, allowances).
// Only facts about P41: Hemiksem, founder Ives De Saeger, practising since 1995, more than 100 companies helped.
// Worked example everywhere: 48,000 bicycle lights, 20 working days, 7 people; line pace 11.3 s -> 7.2 s;
// delivery 25 -> about 16 days; packing almost 11 s per light was the bottleneck.
// Assumption used for the takt arithmetic: 6 h (21,600 s) net production time per day, so takt = 9.0 s.

import type { Lang } from '../../core/i18n/lang';
import { localizePath } from '../../core/i18n/lang';

export type GuideSlug = 'time-study' | 'line-balancing' | 'takt-cycle-lead-time';

export const GUIDE_SLUGS: GuideSlug[] = ['time-study', 'line-balancing', 'takt-cycle-lead-time'];

export function isGuideSlug(s: string | null | undefined): s is GuideSlug {
  return !!s && (GUIDE_SLUGS as string[]).includes(s);
}

// ---------- Content model ----------

/** An internal link inside running text. `href` is an English site path; the template localizes it. */
export interface GuideLink { text: string; href: string; }
export type Inline = string | GuideLink;
/** Plain text, or text with inline links. */
export type Rich = string | Inline[];

export type GuideBoxKind = 'formula' | 'example' | 'tip';

export type GuideBlock =
  | { type: 'p'; text: Rich }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: Rich[] }
  | { type: 'ol'; items: Rich[] }
  | { type: 'box'; kind: GuideBoxKind; title: string; lines: Rich[] }
  | { type: 'table'; caption: string; head: string[]; rows: string[][] };

export interface GuideSection { id: string; heading: string; blocks: GuideBlock[]; }
export interface GuideFaq { q: string; a: string; }
export interface GuideRelated { icon: string; label: string; title: string; text: string; href: string; }

export interface Guide {
  slug: GuideSlug;
  icon: string;
  kicker: string;
  /** The H1 and the Article headline. */
  title: string;
  /** Card text on the hub. */
  summary: string;
  /** Direct 2-3 sentence answer shown at the top. */
  answer: string;
  readMinutes: number;
  sections: GuideSection[];
  faq: GuideFaq[];
  related: GuideRelated[];
  cta: { title: string; text: string };
}

// Small builders so the copy below stays readable.
const a = (text: string, href: string): GuideLink => ({ text, href });
const p = (...t: Inline[]): GuideBlock => ({ type: 'p', text: t.length === 1 && typeof t[0] === 'string' ? t[0] : t });
const h3 = (text: string): GuideBlock => ({ type: 'h3', text });
const ul = (...items: Rich[]): GuideBlock => ({ type: 'ul', items });
const ol = (...items: Rich[]): GuideBlock => ({ type: 'ol', items });
const box = (kind: GuideBoxKind, title: string, ...lines: Rich[]): GuideBlock => ({ type: 'box', kind, title, lines });
const table = (caption: string, head: string[], rows: string[][]): GuideBlock => ({ type: 'table', caption, head, rows });
const sec = (id: string, heading: string, ...blocks: GuideBlock[]): GuideSection => ({ id, heading, blocks });

// Paths used in the copy.
const P = {
  timeStudy: '/time-study',
  consultancy: '/consultancy',
  contact: '/contact',
  hub: '/guides',
  gTime: '/guides/time-study',
  gLine: '/guides/line-balancing',
  gTakt: '/guides/takt-cycle-lead-time',
  taktCalc: '/tools/takt-time-calculator',
  lineCalc: '/tools/line-balancing-calculator',
  costCalc: '/tools/cost-price-calculator',
  // Course pages are English only: root paths, no language prefix.
  courseTime: '/academy/time-study',
  courseYamazumi: '/academy/yamazumi-reducing-balance-losses',
  courseVsm: '/academy/lean-thinking-intro-value-stream-mapping'
};

// ---------- Shared UI copy ----------

export interface GuideUi {
  home: string;
  guides: string;
  breadcrumbLabel: string;
  tocTitle: string;
  answerLabel: string;
  by: string;
  authorName: string;
  authorRole: string;
  published: string;
  dateText: string;
  minRead: string;
  faqTitle: string;
  relatedTitle: string;
  moreGuides: string;
  readGuide: string;
  ctaContact: string;
  ctaTimeStudy: string;
  notFoundTitle: string;
  notFoundText: string;
  backToGuides: string;
}

export const GUIDE_DATE = '2026-11-29';

export const GUIDE_UI: Record<Lang, GuideUi> = {
  en: {
    home: 'Home', guides: 'Guides', breadcrumbLabel: 'Breadcrumb', tocTitle: 'In this guide', answerLabel: 'The short answer',
    by: 'By', authorName: 'Ives De Saeger', authorRole: 'founder of P41', published: 'Published', dateText: '29 November 2026',
    minRead: 'min read', faqTitle: 'Frequently asked questions', relatedTitle: 'Go further', moreGuides: 'More guides',
    readGuide: 'Read the guide', ctaContact: 'Contact P41', ctaTimeStudy: 'See Time Study',
    notFoundTitle: 'Guide not found', notFoundText: 'This guide does not exist (any more). Have a look at the guides we do have.',
    backToGuides: 'All guides'
  },
  nl: {
    home: 'Home', guides: 'Gidsen', breadcrumbLabel: 'Kruimelpad', tocTitle: 'In deze gids', answerLabel: 'Het korte antwoord',
    by: 'Door', authorName: 'Ives De Saeger', authorRole: 'oprichter van P41', published: 'Gepubliceerd', dateText: '29 november 2026',
    minRead: 'min lezen', faqTitle: 'Veelgestelde vragen', relatedTitle: 'Verder aan de slag', moreGuides: 'Meer gidsen',
    readGuide: 'Lees de gids', ctaContact: 'Contacteer P41', ctaTimeStudy: 'Bekijk Time Study',
    notFoundTitle: 'Gids niet gevonden', notFoundText: 'Deze gids bestaat niet (meer). Bekijk de gidsen die we wel hebben.',
    backToGuides: 'Alle gidsen'
  },
  fr: {
    home: 'Accueil', guides: 'Guides', breadcrumbLabel: "Fil d'Ariane", tocTitle: 'Dans ce guide', answerLabel: 'La réponse courte',
    by: 'Par', authorName: 'Ives De Saeger', authorRole: 'fondateur de P41', published: 'Publié le', dateText: '29 novembre 2026',
    minRead: 'min de lecture', faqTitle: 'Questions fréquentes', relatedTitle: 'Pour aller plus loin', moreGuides: 'Autres guides',
    readGuide: 'Lire le guide', ctaContact: 'Contacter P41', ctaTimeStudy: 'Découvrir Time Study',
    notFoundTitle: 'Guide introuvable', notFoundText: "Ce guide n'existe pas (ou plus). Consultez les guides disponibles.",
    backToGuides: 'Tous les guides'
  },
  de: {
    home: 'Startseite', guides: 'Leitfäden', breadcrumbLabel: 'Brotkrumennavigation', tocTitle: 'In diesem Leitfaden', answerLabel: 'Die kurze Antwort',
    by: 'Von', authorName: 'Ives De Saeger', authorRole: 'Gründer von P41', published: 'Veröffentlicht am', dateText: '29. November 2026',
    minRead: 'Min. Lesezeit', faqTitle: 'Häufige Fragen', relatedTitle: 'Weiterführend', moreGuides: 'Weitere Leitfäden',
    readGuide: 'Leitfaden lesen', ctaContact: 'P41 kontaktieren', ctaTimeStudy: 'Time Study ansehen',
    notFoundTitle: 'Leitfaden nicht gefunden', notFoundText: 'Diesen Leitfaden gibt es nicht (mehr). Sehen Sie sich die vorhandenen Leitfäden an.',
    backToGuides: 'Alle Leitfäden'
  }
};

// ---------- Hub copy ----------

export interface GuidesHubTool { icon: string; title: string; text: string; href: string; }

export interface GuidesHubCopy {
  tag: string;
  title1: string;
  title2: string;
  desc: string;
  guidesTitle: string;
  guidesDesc: string;
  toolsTitle: string;
  toolsDesc: string;
  tools: GuidesHubTool[];
  openTool: string;
  exampleTitle: string;
  exampleText: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  ctaSecondary: string;
}

export const GUIDES_HUB: Record<Lang, GuidesHubCopy> = {
  en: {
    tag: 'P41 Guides',
    title1: 'Practical guides',
    title2: 'for the shop floor.',
    desc: 'How to do a time study, balance a line with a Yamazumi chart and tell takt time, cycle time and lead time apart. Written from practice, with one worked example you can check yourself.',
    guidesTitle: 'The guides',
    guidesDesc: 'Each guide gives the short answer first, then the method step by step, the formulas, a worked example, the common mistakes and an FAQ.',
    toolsTitle: 'Calculators',
    toolsDesc: 'Put your own numbers into the formulas from the guides. Free, in your browser.',
    tools: [
      { icon: 'timer', title: 'Takt time calculator', text: 'Net available time and demand in, takt time out, with the daily output you need.', href: P.taktCalc },
      { icon: 'stacked_bar_chart', title: 'Line balancing calculator', text: 'Tasks per station in, cycle time, minimum number of operators and balance loss out.', href: P.lineCalc },
      { icon: 'payments', title: 'Cost price calculator', text: 'From standard time and rates to the cost price per unit, including paid waiting time.', href: P.costCalc }
    ],
    openTool: 'Open the calculator',
    exampleTitle: 'One example runs through every guide',
    exampleText: '48,000 bicycle lights, 20 working days, 7 people on the line. Packing needs almost 11 seconds per light and sets the pace. After balancing, the line goes from 11.3 to 7.2 seconds per light and the order is delivered in about 16 days instead of 25, with the same people.',
    ctaTitle: 'Rather work on your own line?',
    ctaText: 'P41 has been improving shop floors since 1995 and has helped more than 100 companies. Tell us what is holding your line back.',
    ctaButton: 'Contact P41',
    ctaSecondary: 'Consultancy'
  },
  nl: {
    tag: 'P41 Gidsen',
    title1: 'Praktische gidsen',
    title2: 'voor de werkvloer.',
    desc: 'Hoe u een tijdstudie uitvoert, een lijn balanceert met een yamazumi-grafiek en takttijd, cyclustijd en doorlooptijd uit elkaar houdt. Geschreven vanuit de praktijk, met één rekenvoorbeeld dat u zelf kunt nagaan.',
    guidesTitle: 'De gidsen',
    guidesDesc: 'Elke gids geeft eerst het korte antwoord, daarna de methode stap voor stap, de formules, een uitgewerkt voorbeeld, de klassieke fouten en veelgestelde vragen.',
    toolsTitle: 'Rekentools',
    toolsDesc: 'Vul uw eigen cijfers in de formules uit de gidsen in. Gratis, in uw browser.',
    tools: [
      { icon: 'timer', title: 'Takttijd berekenen', text: 'Netto beschikbare tijd en vraag erin, takttijd en de nodige dagproductie eruit.', href: P.taktCalc },
      { icon: 'stacked_bar_chart', title: 'Lijnbalancering berekenen', text: 'Taken per werkpost erin, cyclustijd, minimaal aantal operatoren en balansverlies eruit.', href: P.lineCalc },
      { icon: 'payments', title: 'Kostprijs berekenen', text: 'Van normtijd en tarieven naar de kostprijs per stuk, inclusief betaalde wachttijd.', href: P.costCalc }
    ],
    openTool: 'Open de rekentool',
    exampleTitle: 'Eén voorbeeld loopt door alle gidsen',
    exampleText: '48.000 fietslampen, 20 werkdagen, 7 mensen aan de lijn. De verpakking heeft bijna 11 seconden per lamp nodig en bepaalt het tempo. Na het balanceren gaat de lijn van 11,3 naar 7,2 seconden per lamp en is de order in ongeveer 16 dagen geleverd in plaats van 25, met dezelfde mensen.',
    ctaTitle: 'Liever aan de slag met uw eigen lijn?',
    ctaText: 'P41 verbetert werkvloeren sinds 1995 en hielp al meer dan 100 bedrijven. Vertel ons wat uw lijn tegenhoudt.',
    ctaButton: 'Contacteer P41',
    ctaSecondary: 'Consultancy'
  },
  fr: {
    tag: 'Guides P41',
    title1: 'Des guides pratiques',
    title2: "pour l'atelier.",
    desc: "Comment réaliser une étude des temps, équilibrer une ligne avec un diagramme Yamazumi et distinguer takt time, temps de cycle et lead time. Écrits à partir du terrain, avec un exemple chiffré que vous pouvez vérifier vous-même.",
    guidesTitle: 'Les guides',
    guidesDesc: "Chaque guide donne d'abord la réponse courte, puis la méthode pas à pas, les formules, un exemple chiffré, les erreurs fréquentes et une FAQ.",
    toolsTitle: 'Calculateurs',
    toolsDesc: 'Appliquez les formules des guides à vos propres chiffres. Gratuit, dans votre navigateur.',
    tools: [
      { icon: 'timer', title: 'Calculateur de takt time', text: 'Temps net disponible et demande en entrée, takt time et production journalière nécessaire en sortie.', href: P.taktCalc },
      { icon: 'stacked_bar_chart', title: "Calculateur d'équilibrage de ligne", text: "Tâches par poste en entrée, temps de cycle, nombre minimal d'opérateurs et perte d'équilibrage en sortie.", href: P.lineCalc },
      { icon: 'payments', title: 'Calculateur de prix de revient', text: "Du temps standard et des taux horaires au prix de revient unitaire, attente payée comprise.", href: P.costCalc }
    ],
    openTool: 'Ouvrir le calculateur',
    exampleTitle: 'Un seul exemple traverse tous les guides',
    exampleText: "48 000 lampes de vélo, 20 jours ouvrés, 7 personnes sur la ligne. L'emballage demande près de 11 secondes par lampe et impose le rythme. Après équilibrage, la ligne passe de 11,3 à 7,2 secondes par lampe et la commande est livrée en 16 jours environ au lieu de 25, avec les mêmes personnes.",
    ctaTitle: 'Vous préférez travailler sur votre propre ligne ?',
    ctaText: "P41 améliore des ateliers depuis 1995 et a accompagné plus de 100 entreprises. Dites-nous ce qui freine votre ligne.",
    ctaButton: 'Contacter P41',
    ctaSecondary: 'Conseil'
  },
  de: {
    tag: 'P41 Leitfäden',
    title1: 'Praxisleitfäden',
    title2: 'für die Fertigung.',
    desc: 'Wie Sie eine Zeitstudie durchführen, eine Linie mit einem Yamazumi-Diagramm austakten und Taktzeit, Zykluszeit und Durchlaufzeit sauber trennen. Aus der Praxis geschrieben, mit einem Rechenbeispiel, das Sie selbst nachprüfen können.',
    guidesTitle: 'Die Leitfäden',
    guidesDesc: 'Jeder Leitfaden beginnt mit der kurzen Antwort, danach folgen die Methode Schritt für Schritt, die Formeln, ein Rechenbeispiel, typische Fehler und häufige Fragen.',
    toolsTitle: 'Rechner',
    toolsDesc: 'Setzen Sie Ihre eigenen Zahlen in die Formeln aus den Leitfäden ein. Kostenlos, im Browser.',
    tools: [
      { icon: 'timer', title: 'Taktzeit-Rechner', text: 'Netto verfügbare Zeit und Bedarf hinein, Taktzeit und benötigte Tagesmenge heraus.', href: P.taktCalc },
      { icon: 'stacked_bar_chart', title: 'Austaktungs-Rechner', text: 'Arbeitsinhalte je Station hinein, Zykluszeit, Mindestzahl an Mitarbeitern und Abstimmungsverlust heraus.', href: P.lineCalc },
      { icon: 'payments', title: 'Stückkosten-Rechner', text: 'Von Vorgabezeit und Kostensätzen zu den Kosten pro Stück, inklusive bezahlter Wartezeit.', href: P.costCalc }
    ],
    openTool: 'Rechner öffnen',
    exampleTitle: 'Ein Beispiel zieht sich durch alle Leitfäden',
    exampleText: '48.000 Fahrradlampen, 20 Arbeitstage, 7 Personen an der Linie. Die Verpackung braucht fast 11 Sekunden pro Lampe und bestimmt das Tempo. Nach der Austaktung läuft die Linie mit 7,2 statt 11,3 Sekunden pro Lampe, und der Auftrag ist nach etwa 16 statt 25 Tagen geliefert, mit denselben Personen.',
    ctaTitle: 'Lieber direkt an Ihrer eigenen Linie arbeiten?',
    ctaText: 'P41 verbessert Fertigungen seit 1995 und hat mehr als 100 Unternehmen begleitet. Schildern Sie uns, was Ihre Linie bremst.',
    ctaButton: 'P41 kontaktieren',
    ctaSecondary: 'Beratung'
  }
};

// ---------- SEO ----------

export const GUIDES_SEO: Record<'hub' | GuideSlug, Record<Lang, { title: string; description: string }>> = {
  hub: {
    en: { title: 'Guides: Time Study, Line Balancing, Takt Time | P41', description: 'Practical guides to time study, line balancing with a Yamazumi chart and takt vs cycle vs lead time, with formulas, a worked example and free calculators.' },
    nl: { title: 'Gidsen: tijdstudie, lijnbalancering, takttijd | P41', description: 'Praktische gidsen over tijdstudie, lijnbalancering met een yamazumi-grafiek en takttijd vs cyclustijd, met formules, een rekenvoorbeeld en gratis tools.' },
    fr: { title: 'Guides : étude des temps, équilibrage, takt time | P41', description: "Guides pratiques sur l'étude des temps, l'équilibrage de ligne avec un Yamazumi et le takt time, avec formules, exemple chiffré et calculateurs gratuits." },
    de: { title: 'Leitfäden: Zeitstudie, Austaktung, Taktzeit | P41', description: 'Praxisleitfäden zu Zeitstudie, Austaktung mit Yamazumi-Diagramm und Taktzeit vs. Zykluszeit, mit Formeln, Rechenbeispiel und kostenlosen Rechnern.' }
  },
  'time-study': {
    en: { title: 'How to Do a Time Study, Step by Step | P41', description: 'How to do a time study: split the task into elements, time enough cycles, apply performance rating and allowances. Formula, worked example and FAQ.' },
    nl: { title: 'Tijdstudie uitvoeren: stap-voor-stap gids | P41', description: 'Een tijdstudie uitvoeren: taak opdelen in elementen, voldoende cycli meten, prestatiebeoordeling en toeslagen. Met formule, rekenvoorbeeld en FAQ.' },
    fr: { title: 'Étude des temps : chronométrage pas à pas | P41', description: "Réaliser une étude des temps : découper en éléments, chronométrer assez de cycles, jugement d'allure et majorations. Formule, exemple chiffré et FAQ." },
    de: { title: 'Zeitstudie: Vorgabezeit ermitteln, Schritt für Schritt | P41', description: 'Zeitstudie durchführen: Ablauf gliedern, Zeitaufnahme mit genug Zyklen, Leistungsgrad und Zuschläge. So ermitteln Sie die Vorgabezeit, mit Beispiel.' }
  },
  'line-balancing': {
    en: { title: 'Line Balancing with a Yamazumi Chart: Guide | P41', description: 'Line balancing step by step: calculate takt, draw a Yamazumi chart, find the bottleneck and cut balance loss. Formulas, worked example and common mistakes.' },
    nl: { title: 'Lijnbalancering met een yamazumi-grafiek | P41', description: 'Lijnbalancering stap voor stap: takttijd berekenen, yamazumi-grafiek tekenen, knelpunt vinden en balansverlies verlagen. Met formules en rekenvoorbeeld.' },
    fr: { title: 'Équilibrage de ligne avec un diagramme Yamazumi | P41', description: "Équilibrage de ligne pas à pas : calculer le takt time, tracer un Yamazumi, trouver le goulot et réduire la perte d'équilibrage. Formules et exemple." },
    de: { title: 'Austaktung mit Yamazumi: Linienabtaktung | P41', description: 'Linienabtaktung Schritt für Schritt: Taktzeit berechnen, Yamazumi-Diagramm erstellen, Engpass finden, Abstimmungsverlust senken. Mit Formeln und Beispiel.' }
  },
  'takt-cycle-lead-time': {
    en: { title: 'Takt Time vs Cycle Time vs Lead Time | P41', description: 'Takt time vs cycle time vs lead time: what each measures, how to calculate it and how the three fit together, with formulas and one worked example line.' },
    nl: { title: 'Takttijd berekenen: takttijd vs cyclustijd | P41', description: 'Takttijd berekenen en het verschil met cyclustijd en doorlooptijd: wat elk meet, de formules en hoe ze samenhangen, met één uitgewerkt voorbeeld.' },
    fr: { title: 'Takt time, temps de cycle et lead time | P41', description: 'Takt time, temps de cycle et lead time : ce que chacun mesure, comment le calculer et comment les trois se relient, avec formules et un exemple chiffré.' },
    de: { title: 'Taktzeit berechnen: Taktzeit vs. Zykluszeit | P41', description: 'Taktzeit berechnen und von Zykluszeit und Durchlaufzeit unterscheiden: was jede misst, die Formeln und wie sie zusammenhängen, mit Rechenbeispiel.' }
  }
};

// =====================================================================
// ENGLISH
// =====================================================================

const TIME_STUDY_EN: Guide = {
  slug: 'time-study',
  icon: 'timer',
  kicker: 'Guide · Time study',
  title: 'How to do a time study, step by step',
  summary: 'Prepare, split the task into elements, time enough cycles, rate the pace and add allowances: the full method for a standard time the shop floor accepts.',
  answer: "A time study sets the standard time for a task. You split the task into elements, time each element over enough cycles, correct the observed time for the operator's pace (performance rating) and add allowances for rest and personal needs. In short: standard time = observed time × rating ÷ 100 × (1 + allowance).",
  readMinutes: 9,
  sections: [
    sec('what', 'What is a time study, and what do you use it for?',
      p('A time study measures how long a trained operator, working at a normal pace with a fixed method, needs for one task. The result is the standard time. It is the number behind almost every decision on the shop floor: how many people a line needs, whether you can keep up with demand, what one unit costs and whether a delivery date is realistic.'),
      p('There are several ways to arrive at a standard time:'),
      ul(
        'Stopwatch time study: you observe the task and time it directly over a series of cycles. This guide is mainly about this method.',
        'Work sampling: many short, random observations show which share of the time goes to which activity. Useful for long or irregular jobs such as maintenance or warehouse work.',
        'Standard times from your own studies: once you have timed recurring elements (take a box, fit two screws), you reuse them to build up the time of a new task, even before the line exists.'
      ),
      p('Whichever route you take, the logic is the same: a fixed method, a measured or built-up time, a correction for pace and an allowance.')
    ),
    sec('prepare', 'Step 1: How do you prepare a time study?',
      p('Most time studies that fail, fail before the first measurement. Settle these points first:'),
      ol(
        "Choose the task and write down why you study it. 'We need the cost price of product X' leads to a different scope than 'packing is always behind'.",
        'Fix the method. Describe how the task should be done: tools, parts, workplace layout, sequence. If you time a method that changes every day, you get a time for nothing.',
        'Choose an experienced, trained operator who works at a normal pace. Not your fastest person, and not someone in their first week.',
        'Talk to the operator and the team leader beforehand. Explain that you measure the method, not the person, and show the results afterwards. A study done behind someone\'s back is never accepted.',
        'Prepare your observation sheet or software: the list of elements, a column per cycle, a field for the rating and room for remarks.'
      )
    ),
    sec('elements', 'Step 2: How do you split a task into elements?',
      p("An element is a distinct part of the task with a start and end point you can see or hear: 'take flat box', 'fold flaps', 'place light in box'. Good elements are:"),
      ul(
        'Short enough to time reliably and long enough to read: in practice roughly 2 to 30 seconds.',
        'Bounded by a clear break point, such as the moment the hand touches a part or the box lands on the table.',
        'Separated by type. Manual work, machine time and waiting each get their own element, because you treat them differently later.',
        "Named consistently. Use the same verb and object everywhere ('fold flaps', not 'flaps' in one study and 'close box' in the next), so you can find and reuse elements later."
      ),
      p('Also list the work that does not happen every cycle: changing a reel every 200 units, fetching a pallet every hour, a quality check every 50 pieces. Time those separately and spread them over the units they serve.')
    ),
    sec('measure', 'Step 3: How do you time the elements, and how many cycles do you need?',
      p('Time each element over a series of cycles. With continuous timing you read the clock at every break point and subtract afterwards. It is more accurate than resetting the watch per element, because no time gets lost between elements.'),
      p('How many cycles you need depends on how much the times vary. As a rule of thumb from practice:'),
      ul(
        'Very short, repetitive cycles (under 10 seconds): 30 to 50 cycles.',
        'Cycles from half a minute to a few minutes: 15 to 25 cycles.',
        'Long cycles: at least 5 to 10, and check the spread.'
      ),
      p('The better check is statistical: calculate the mean and the spread of each element. A large spread usually means the method is not stable yet, so look for the cause before you measure more.'),
      box('formula', 'How many cycles? (about 95 % confidence, ±5 % accuracy)',
        'n = ( 40 × √( N × Σx² − (Σx)² ) ÷ Σx )²',
        'N = number of cycles measured so far, x = each observed time of the element.',
        'If n is larger than N, time more cycles.'
      ),
      p("Note abnormal cycles, such as a dropped part or a colleague's question, but leave them out of the average and write down why.")
    ),
    sec('rating', 'Step 4: What is performance rating and how do you apply it?',
      p('The stopwatch shows how fast this operator worked today. The standard time must describe a normal pace that a trained operator can keep up for a whole shift. Performance rating bridges that gap: while you time, you judge the pace against a normal pace of 100.'),
      ul(
        '100: normal pace, steady and sustainable all day.',
        'Above 100, for example 110: faster than normal, so the observed time is too short.',
        'Below 100, for example 90: slower than normal, so the observed time is too long.'
      ),
      p('Normal time = observed time × rating ÷ 100. Rating is a skill you train. Practise with reference films and compare ratings between colleagues until you agree within about 5 points. Rate per element or per series of cycles, not once for the whole day.')
    ),
    sec('allowances', 'Step 5: Which allowances do you add?',
      p('Nobody works 100 % of the time. Allowances add the time a person needs for:'),
      ul(
        'Personal needs, such as drinking and going to the toilet.',
        'Rest from fatigue, depending on the physical load, the mental load and the environment (heat, noise, standing all day).',
        'Small, unavoidable delays that belong to the job.'
      ),
      p('Allowances are expressed as a percentage of the normal time. In assembly the total often lands somewhere between 8 and 20 %, but set it per task from the actual load instead of one figure for the whole plant, and record how you arrived at it.'),
      box('formula', 'The standard time formula',
        'Normal time = observed time × rating ÷ 100',
        'Standard time = normal time × (1 + allowance %)',
        'Illustration with round numbers: observed 4.00 s, rating 95, allowance 12 % gives 4.00 × 0.95 × 1.12 = 4.26 s.'
      )
    ),
    sec('example', 'Worked example: where do the seconds go on a bicycle light line?',
      p('P41 uses this example in its films about the Time Study software. An order of 48,000 bicycle lights must be built in 20 working days by 7 people on one line. On paper it fits. On the floor, lights pile up in front of packing while someone further down the line waits for work.'),
      p('The time study breaks every task into elements with their standard time. Folding one flat box, for example, takes 3.78 seconds. Add up all packing elements and packing needs almost 11 seconds per light. A line cannot go faster than its slowest station, so the whole line runs at 11.3 seconds per light.'),
      box('example', 'The numbers',
        'Assumption: one 8-hour shift, minus 45 minutes of breaks and 75 minutes for start-up, cleaning and meetings, leaves 6 hours (21,600 s) of production time per day.',
        'Demand: 48,000 lights ÷ 20 days = 2,400 lights per day, so the takt time is 21,600 ÷ 2,400 = 9.0 s per light.',
        'Line pace before: 11.3 s per light, or 21,600 ÷ 11.3 ≈ 1,910 lights a day. The order takes about 25 days instead of 20.',
        'Line pace after balancing: 7.2 s per light, or 3,000 lights a day. The order is done in about 16 days, with the same 7 people.'
      ),
      p('Without the time study, the usual reaction is overtime or an extra person. With it, the cause is visible in seconds: one station carries too much work. How to fix that is the subject of the ', a('line balancing guide', P.gLine), '. Why 9.0 s and 11.3 s are not the same thing is explained in ', a('takt time vs cycle time vs lead time', P.gTakt), '.')
    ),
    sec('mistakes', 'Common mistakes in time studies',
      ul(
        'Timing before the method is fixed. You measure the chaos, not the job.',
        'Timing only the fastest or the slowest operator, without rating the pace.',
        'Too few cycles, so one lucky or unlucky cycle drives the result.',
        'Forgetting the irregular work: reel changes, fetching material, the check every 50 pieces.',
        'One allowance percentage for every task in the plant, from heavy lifting to light assembly.',
        'A study in a spreadsheet nobody updates. When the method changes, the standard time must change too.',
        'Leaving the operator out. A time the floor does not accept will not be used.'
      )
    ),
    sec('next', 'From standard time to decisions',
      p('A standard time is a starting point. With it you calculate the number of people you need, balance the line, set the cost price per unit and write work instructions in the right order. In P41\'s ', a('Time Study software', P.timeStudy), ' these all come from one dataset, so when you change one element, the balance, the cost price and the instructions update with it.'),
      p('Try the arithmetic on your own line with the ', a('takt time calculator', P.taktCalc), ', or learn the method hands-on in the P41 Academy course ', a('Time Study', P.courseTime), '. Would you rather do the first study together with someone who has done it before? P41 has been doing this on shop floors since 1995, at more than 100 companies. See ', a('consultancy', P.consultancy), ' or ', a('contact P41', P.contact), '.')
    )
  ],
  faq: [
    { q: 'What is the difference between a time study and work sampling?', a: 'A time study times one task continuously over a number of cycles to set its standard time. Work sampling makes many short, random observations over a longer period to find out which share of the time goes to each activity. Use a time study for repetitive work and work sampling for long or irregular jobs.' },
    { q: 'How many cycles should I time?', a: 'It depends on the cycle length and the spread. As a rule of thumb: 30 to 50 cycles for very short tasks under 10 seconds, 15 to 25 for cycles of half a minute to a few minutes, and at least 5 to 10 for long cycles. Check the spread statistically and measure more if it is large.' },
    { q: 'What does a performance rating of 100 mean?', a: 'A rating of 100 is a normal pace that a trained operator can keep up for a whole shift without extra fatigue. Above 100 the operator works faster than normal, below 100 slower. Normal time is the observed time multiplied by the rating and divided by 100.' },
    { q: 'How large should the allowances be?', a: 'They depend on the physical load, the mental load and the working environment of each task. In assembly the total often lies between 8 and 20 percent of the normal time. Set them per task and record how you arrived at the figure.' },
    { q: 'Can I set a standard time without a stopwatch?', a: 'Yes. Once you have standard times for recurring elements from your own studies, you can build up the time of a new task from those elements, even before the line exists. Software such as P41 Time Study keeps those elements in one database so the same action has the same time everywhere.' },
    { q: 'Does a time study judge the operator?', a: 'No. It measures a method at a normal pace. That is why you rate the pace and add allowances, and why you explain the study to the operator beforehand and share the results afterwards.' }
  ],
  related: [
    { icon: 'timer', label: 'Calculator', title: 'Takt time calculator', text: 'Turn available time and demand into a takt time and a daily target.', href: P.taktCalc },
    { icon: 'school', label: 'P41 Academy course', title: 'Time Study', text: 'Learn to time, rate and set allowances in practice.', href: P.courseTime },
    { icon: 'handshake', label: 'Consultancy', title: 'A first study on your own line', text: 'P41 does the study together with your team and leaves the method behind.', href: P.consultancy }
  ],
  cta: { title: 'Want to know where the seconds go on your line?', text: 'Tell us about your line and your question. P41 has done this at more than 100 companies since 1995.' }
};

const LINE_BALANCING_EN: Guide = {
  slug: 'line-balancing',
  icon: 'stacked_bar_chart',
  kicker: 'Guide · Line balancing',
  title: 'Line balancing with a Yamazumi chart',
  summary: 'Draw the work per station against the takt line, find the bottleneck and move work until every bar fits. With the formulas for balance loss and a worked example.',
  answer: 'Line balancing spreads the work over the stations of a line so that every station needs about the same time, just under the takt time. A Yamazumi chart shows this at a glance: one stacked bar per station or operator and a horizontal takt line. Bars above the line are your bottlenecks; you move tasks from the tallest bars to the shortest until they all fit.',
  readMinutes: 9,
  sections: [
    sec('what', 'What is line balancing, and why does it matter?',
      p('On a line, every unit passes every station. The line can therefore never go faster than its slowest station. If one station needs 11 seconds and the others need 6, the others wait 5 seconds for every unit, and you pay for that waiting. Line balancing redistributes the work so that the waiting shrinks and the line keeps pace with demand.'),
      p('Two numbers drive it: the takt time, which says how often demand requires a finished unit, and the work content, the sum of the standard times of all tasks. The first comes from your demand and working time, the second from a time study (see ', a('how to do a time study', P.gTime), ').')
    ),
    sec('yamazumi', 'What is a Yamazumi chart?',
      p("Yamazumi is Japanese for 'piled up'. The chart is a stacked bar chart with:"),
      ul(
        'One bar per station, or per operator when several people share a station.',
        'Each bar built from the tasks of that station, stacked on top of each other, each with its standard time.',
        'A horizontal line at the takt time, often with a second line slightly below it for the target cycle time.',
        'Colours for value-adding work, necessary but non-value-adding work (walking, fetching) and waste, so you see not only how much work a station has, but what kind.'
      ),
      p('Its strength is that it is visual. Anyone on the floor sees within seconds which station is overloaded and which one is waiting. That makes it a good basis for a discussion with the team, not just a report for the office.')
    ),
    sec('steps', 'How do you balance a line, step by step?',
      h3('1. Calculate the takt time'),
      p('Takt time = net available production time ÷ demand in that time. Use net time: the shift minus breaks and planned stops. The ', a('takt time calculator', P.taktCalc), ' does this for you.'),
      h3('2. List every task with its standard time and its order constraints'),
      p('For each task, note its standard time and which tasks must be finished before it can start. You cannot fit the lens before the battery holder is in. These precedence rules limit which moves are possible later.'),
      h3('3. Calculate the minimum number of operators'),
      p('Minimum operators = total work content ÷ takt time, rounded up. This is a theoretical lower bound. Real lines usually need a little more, because tasks cannot be split at will.'),
      h3('4. Draw the current situation'),
      p('Build the Yamazumi of the line as it runs today and draw the takt line. The bar that sticks out furthest is your bottleneck, and it sets the cycle time of the whole line.'),
      h3('5. Move work'),
      p('Shift tasks from the overloaded station to stations with slack, within the order constraints. When a task does not fit anywhere:'),
      ul(
        'First remove waste from the bottleneck: walking, searching, handling a part twice.',
        'Move the task to a neighbouring station that has room.',
        'Put a second operator on the bottleneck and split its tasks between the two.',
        'Change the method or the layout so the task becomes easier to move.'
      ),
      h3('6. Check the result and repeat'),
      p('Check that every bar is under the takt line, calculate the balance loss and go through the new balance with the operators before you change the line. They know which tasks can really move.'),
      box('formula', 'The formulas',
        'Takt time = net available time ÷ demand',
        'Cycle time of the line = time of the slowest station (or operator)',
        'Minimum operators = total work content ÷ takt time, rounded up',
        'Balance loss % = (operators × cycle time − total work content) ÷ (operators × cycle time) × 100'
      )
    ),
    sec('example', 'Worked example: from 11.3 to 7.2 seconds per light',
      p('The example from P41\'s films about the Time Study software: 48,000 bicycle lights in 20 working days, with 7 people on the line. Assume 6 hours of net production time a day (one 8-hour shift minus breaks, start-up, cleaning and meetings). Then demand is 2,400 lights a day and the takt time is 9.0 seconds.'),
      p('The Yamazumi of the original line shows one bar far above the others: packing, at almost 11 seconds per light. The line runs at 11.3 seconds per light. Lights pile up in front of packing, the person at the end of the line waits for work, and nearly half of the paid time is lost to waiting. At this pace the order takes 25 days, not 20.'),
      p('The fix takes three moves:'),
      ol(
        'The outer-box tasks move to packing, so that related work sits together. For a moment, packing gets even worse.',
        'The person who was waiting at the end of the line joins packing. Packing now has two operators.',
        'One task is moved from one packing operator to the other until both finish at the same time.'
      ),
      p('Result: every bar is under the takt line. The line runs at 7.2 seconds per light, output per day rises by more than half (from about 1,910 to 3,000 lights) and the order is delivered in about 16 days instead of 25. Same seven people, same tasks. The seventh person was never the problem: they were in the wrong place.'),
      box('example', 'Balance loss, before and after',
        'Assumption for this illustration: a total work content of about 40 seconds per light.',
        'Before: 7 × 11.3 = 79.1 paid person-seconds per light. Balance loss = (79.1 − 40) ÷ 79.1 ≈ 49 %.',
        'After: 7 × 7.2 = 50.4 paid person-seconds per light. Balance loss = (50.4 − 40) ÷ 50.4 ≈ 21 %.',
        'Theoretical minimum: 40 ÷ 9.0 = 4.4, so 5 operators at the takt time. The remaining loss shows where the next round of improvement lies.'
      ),
      p('Balance loss is not just a percentage: it is paid waiting time and ends up in your cost price per unit. Put your own figures into the ', a('line balancing calculator', P.lineCalc), ' and the ', a('cost price calculator', P.costCalc), '.')
    ),
    sec('mistakes', 'Common mistakes in line balancing',
      ul(
        'Balancing on estimated times instead of measured standard times.',
        'Ignoring order constraints, so the new balance cannot actually be built.',
        'Balancing against the cycle time you have instead of the takt time that demand requires.',
        'Loading every station to exactly 100 % of the takt time. Leave some room for variation, often 5 to 15 %.',
        'Leaving walking and material handling out of the bars. They take time, so they belong in the chart.',
        'Changing the line without the operators who work on it.',
        'Balancing once and never again, while volumes and product mix keep changing.'
      )
    ),
    sec('tools', 'Spreadsheet or software?',
      p('For a handful of stations you can draw a Yamazumi in a spreadsheet. It gets hard when you have product variants, several operators on one station, or when you want to see the effect on cost straight away. In P41\'s ', a('Time Study software', P.timeStudy), ' each bar is a station and the dashed line is the takt. When you move an activity to another station, the chart, the balance loss and the cost price per unit are recalculated, and a Gantt view shows per operator who waits for whom.'),
      p('Practise the method in the P41 Academy course ', a('Yamazumi: reducing balance losses', P.courseYamazumi), ', or balance your own line together with P41 through ', a('consultancy', P.consultancy), '. Questions about your line? ', a('Contact P41', P.contact), '.')
    )
  ],
  faq: [
    { q: 'What does Yamazumi mean?', a: "Yamazumi is Japanese for 'piled up'. A Yamazumi chart stacks the tasks of each station or operator into one bar, so you can compare the workload of every station with the takt time at a glance." },
    { q: 'What is a good balance loss?', a: 'There is no single target, but on a manual assembly line a balance loss below about 10 to 15 percent is good, and above 30 percent there is usually a lot to gain. Lower is better, as long as every station keeps a little room for variation.' },
    { q: 'What is the difference between takt time and line balancing?', a: 'Takt time is the target: the pace demand requires. Line balancing is the work you do to meet it, by spreading the tasks over the stations so that no station is slower than the takt time and as little time as possible is lost to waiting.' },
    { q: 'Can I balance a line with fewer people?', a: 'Often, yes. Divide the total work content by the takt time and round up to get the theoretical minimum number of operators. If that is lower than the number you have now, a better balance can free people for other work, provided the tasks can be split that way.' },
    { q: 'How often should I rebalance a line?', a: 'Whenever demand, the product mix or the method changes noticeably, and at least each time the takt time changes. A line that was balanced for last year\'s volumes is rarely balanced for this year\'s.' }
  ],
  related: [
    { icon: 'stacked_bar_chart', label: 'Calculator', title: 'Line balancing calculator', text: 'Cycle time, minimum number of operators and balance loss for your line.', href: P.lineCalc },
    { icon: 'school', label: 'P41 Academy course', title: 'Yamazumi: reducing balance losses', text: 'Build and improve a Yamazumi chart step by step.', href: P.courseYamazumi },
    { icon: 'handshake', label: 'Consultancy', title: 'Balance your own line', text: 'P41 balances the line with your team, from time study to new layout.', href: P.consultancy }
  ],
  cta: { title: 'Is one station setting the pace of your whole line?', text: 'Show us your line. P41 has been balancing lines since 1995 and has helped more than 100 companies.' }
};

const TAKT_EN: Guide = {
  slug: 'takt-cycle-lead-time',
  icon: 'schedule',
  kicker: 'Guide · Takt time',
  title: 'Takt time vs cycle time vs lead time',
  summary: 'Three times that are often confused. What each one measures, how you calculate it, and how they fit together on one example line.',
  answer: 'Takt time is the pace demand asks for: net available time divided by customer demand. Cycle time is the pace your process actually achieves, set by its slowest station. Lead time is how long an order or a unit takes from start to delivery. Your cycle time must stay at or below the takt time; the lead time is what your customer feels.',
  readMinutes: 8,
  sections: [
    sec('overview', 'What is the difference, in one table?',
      table('Takt time, cycle time and lead time compared',
        ['', 'Takt time', 'Cycle time', 'Lead time'],
        [
          ['Question it answers', 'How often must we finish a unit?', 'How often do we finish a unit?', 'How long does an order take?'],
          ['Set by', 'Customer demand and working time', 'The process, in particular its slowest station', 'All steps, including waiting and queues'],
          ['Formula', 'Net available time ÷ demand', 'Time of the slowest station', 'Work in progress ÷ throughput'],
          ['In the example', '9.0 s per light', '11.3 s, after balancing 7.2 s', '25 days, after balancing about 16']
        ]
      ),
      p('The example is the bicycle light line from P41\'s films, which runs through all P41 guides: 48,000 lights, 20 working days, 7 people on the line. The figures are worked out below.')
    ),
    sec('takt', 'What is takt time, and how do you calculate it?',
      p("Takt comes from the German word for beat. It is the rhythm the customer sets: every so many seconds, one finished unit must leave the line to deliver on time. Takt time is not something you measure with a stopwatch. It is a target you calculate."),
      box('formula', 'Takt time formula',
        'Takt time = net available production time ÷ customer demand in that period',
        'Net available time = shift time − breaks − planned stops (start-up, cleaning, meetings)'
      ),
      p('Do not subtract unplanned stops such as breakdowns. Those are losses you want to see, not hide in the takt time.'),
      box('example', 'Takt time for the bicycle lights',
        'Assumption: one 8-hour shift (480 min) − 45 min breaks − 75 min for start-up, cleaning and meetings = 360 min = 21,600 s per day.',
        'Demand: 48,000 lights ÷ 20 working days = 2,400 lights per day.',
        'Takt time = 21,600 s ÷ 2,400 = 9.0 s per light.'
      ),
      p('Takt time changes when demand or working time changes. Add a second shift and it doubles; win an extra order in the same period and it shrinks. Check your own numbers with the ', a('takt time calculator', P.taktCalc), '.')
    ),
    sec('cycle', 'What is cycle time?',
      p('Cycle time is the time between two finished units leaving a process. For one station it is the time that station needs per unit. On a line, the cycle time of the whole line equals the time of the slowest station: the bottleneck.'),
      p("The term is used loosely. Some mean the time one operator needs for one round of their tasks; some software calls the line's actual pace its 'takt'. What matters is that you compare the pace you achieve with the pace demand requires."),
      p('In the example, packing needs almost 11 seconds per light and the line runs at 11.3 seconds. That is above the takt time of 9.0 seconds, so the line makes about 1,910 lights a day where 2,400 are needed. After balancing, the line runs at 7.2 seconds per light: 3,000 lights a day, comfortably under takt. How that balance was reached is in the ', a('line balancing guide', P.gLine), ', and the seconds themselves come from a ', a('time study', P.gTime), '.'),
      box('tip', 'The rule',
        'Cycle time ≤ takt time. If the cycle time is higher, you miss the delivery date or need overtime.',
        'If it is far lower, you have more capacity than demand: plan other work, or run the line with fewer people.'
      )
    ),
    sec('lead', 'What is lead time, and why is it so much longer than the work itself?',
      p('Lead time is the elapsed time from start to finish: from order to delivery, or from the moment material enters the line until the unit leaves it. It includes processing time, but also every minute a unit spends waiting in a queue, in transport or in stock.'),
      p("That is why lead time is usually far longer than the work content. A light may need well under a minute of work and still spend hours in the pile in front of packing. Little's law links the three: the more work in progress, the longer the lead time at the same output."),
      box('formula', 'Lead time',
        "Lead time = work in progress ÷ throughput (Little's law)",
        'Lead time of an order ≈ quantity × line cycle time ÷ net production time per day',
        'Before: 48,000 × 11.3 ÷ 21,600 ≈ 25 days. After balancing: 48,000 × 7.2 ÷ 21,600 = 16 days.'
      ),
      p('To see the lead time across a whole flow, from goods-in to dispatch, map the value stream. The P41 Academy course ', a('Lean thinking: introduction to value stream mapping', P.courseVsm), ' shows how.')
    ),
    sec('together', 'How do takt, cycle and lead time fit together?',
      ol(
        'Start with the takt time. It is the target and follows from demand.',
        'Measure the cycle time of every station with a time study and compare it with the takt time, for example in a Yamazumi chart.',
        'Balance the line so that the slowest station drops below the takt time.',
        'Reduce work in progress and waiting to shorten the lead time.'
      ),
      p('In the example, one change, rebalancing packing, brought the cycle time from 11.3 to 7.2 seconds and the lead time of the order from 25 to about 16 days, with the same 7 people. The takt time stayed 9.0 seconds, because demand did not change.')
    ),
    sec('mistakes', 'Common mistakes',
      ul(
        "Calling everything 'cycle time', so nobody knows whether you mean the target or the reality.",
        'Calculating takt time on the gross shift instead of the net available time.',
        'Subtracting breakdowns from the available time, which hides the losses you should tackle.',
        "Setting the takt time from capacity ('we can do 3,000 a day') instead of from demand.",
        'Looking at the average station time instead of the slowest station.',
        'Confusing lead time with processing time, and ignoring the queues.',
        'Forgetting the product mix: with variants, calculate takt on the total demand and check the work content of each variant.'
      )
    ),
    sec('next', 'Next steps',
      p('Work out your own takt time with the ', a('takt time calculator', P.taktCalc), ' and check your stations with the ', a('line balancing calculator', P.lineCalc), '. In P41\'s ', a('Time Study software', P.timeStudy), ' takt, station times, balance loss and cost price per unit come from the same study. If you want help on your own line, see ', a('consultancy', P.consultancy), ' or ', a('contact P41', P.contact), '.')
    )
  ],
  faq: [
    { q: 'Is takt time the same as cycle time?', a: 'No. Takt time is the pace demand requires, calculated as net available time divided by demand. Cycle time is the pace your process actually achieves, set by its slowest station. The cycle time must be equal to or lower than the takt time.' },
    { q: 'How do I calculate takt time?', a: 'Divide the net available production time by the customer demand in the same period. For example: 21,600 seconds of production time per day and a demand of 2,400 units per day give a takt time of 9.0 seconds.' },
    { q: 'Should breaks be included in takt time?', a: 'No. Subtract breaks and planned stops such as start-up, cleaning and meetings from the shift time. Do not subtract unplanned breakdowns, because those are losses you want to keep visible.' },
    { q: 'What happens when the cycle time is higher than the takt time?', a: 'The line cannot keep up with demand. You fall behind every day and need overtime, extra people or a later delivery date, unless you rebalance the line or remove work from the bottleneck.' },
    { q: 'Why is lead time so much longer than the processing time?', a: 'Because lead time also counts all the waiting: in queues in front of stations, in transport and in stock. The more work in progress, the longer the lead time at the same output.' }
  ],
  related: [
    { icon: 'timer', label: 'Calculator', title: 'Takt time calculator', text: 'Your takt time and daily target from shift, breaks and demand.', href: P.taktCalc },
    { icon: 'school', label: 'P41 Academy course', title: 'Lean thinking: introduction to value stream mapping', text: 'See lead time and waiting across the whole flow.', href: P.courseVsm },
    { icon: 'handshake', label: 'Consultancy', title: 'Shorter lead times on your floor', text: 'P41 measures, balances and shortens the flow with your team.', href: P.consultancy }
  ],
  cta: { title: 'Is your line keeping up with the takt?', text: 'Send us your demand and your line. P41 has helped more than 100 companies since 1995.' }
};

// =====================================================================
// NEDERLANDS
// =====================================================================

const TIME_STUDY_NL: Guide = {
  slug: 'time-study',
  icon: 'timer',
  kicker: 'Gids · Tijdstudie',
  title: 'Een tijdstudie uitvoeren, stap voor stap',
  summary: 'Voorbereiden, de taak opdelen in elementen, voldoende cycli meten, het tempo beoordelen en toeslagen toevoegen: de volledige methode voor een normtijd die de werkvloer aanvaardt.',
  answer: 'Met een tijdstudie bepaalt u de normtijd van een taak. U deelt de taak op in elementen, meet elk element over voldoende cycli, corrigeert de gemeten tijd voor het tempo van de operator (prestatiebeoordeling) en telt toeslagen bij voor rust en persoonlijke behoeften. Kort: normtijd = gemeten tijd × beoordeling ÷ 100 × (1 + toeslag).',
  readMinutes: 9,
  sections: [
    sec('wat', 'Wat is een tijdstudie en waarvoor gebruikt u ze?',
      p('Een tijdstudie meet hoe lang een geoefende operator, die aan een normaal tempo en volgens een vaste methode werkt, nodig heeft voor één taak. Het resultaat is de normtijd, ook standaardtijd genoemd. Dat getal zit achter bijna elke beslissing op de werkvloer: hoeveel mensen een lijn nodig heeft, of u de vraag kunt volgen, wat één stuk kost en of een leverdatum haalbaar is.'),
      p('Er zijn meerdere manieren om tot een normtijd te komen:'),
      ul(
        'Tijdstudie met stopwatch: u observeert de taak en meet ze rechtstreeks over een reeks cycli. Deze gids gaat vooral over die methode.',
        'Momentopnamen (work sampling): veel korte, willekeurige waarnemingen tonen welk deel van de tijd naar welke activiteit gaat. Handig voor lange of onregelmatige taken, zoals onderhoud of magazijnwerk.',
        'Normtijden uit uw eigen studies: wie terugkerende elementen al eens gemeten heeft (doosje nemen, twee schroeven indraaien), bouwt daarmee de tijd van een nieuwe taak op, zelfs voor de lijn bestaat.'
      ),
      p('Welke weg u ook kiest, de logica blijft dezelfde: een vaste methode, een gemeten of opgebouwde tijd, een correctie voor het tempo en een toeslag.')
    ),
    sec('voorbereiden', 'Stap 1: Hoe bereidt u een tijdstudie voor?',
      p('De meeste tijdstudies die mislukken, mislukken nog voor de eerste meting. Leg daarom eerst deze punten vast:'),
      ol(
        "Kies de taak en noteer waarom u ze bestudeert. 'We willen de kostprijs van product X kennen' vraagt een andere afbakening dan 'de verpakking loopt altijd achter'.",
        'Leg de methode vast. Beschrijf hoe de taak hoort te verlopen: gereedschap, onderdelen, inrichting van de werkpost, volgorde. Wie een methode meet die elke dag verandert, krijgt een tijd voor niets.',
        'Kies een ervaren, opgeleide operator die aan een normaal tempo werkt. Niet uw snelste medewerker, en ook niet iemand in zijn eerste week.',
        'Spreek vooraf met de operator en de ploegleider. Leg uit dat u de methode meet, niet de persoon, en toon achteraf de resultaten. Een studie achter iemands rug wordt nooit aanvaard.',
        'Bereid uw meetblad of software voor: de lijst met elementen, een kolom per cyclus, een veld voor de beoordeling en ruimte voor opmerkingen.'
      )
    ),
    sec('elementen', 'Stap 2: Hoe deelt u een taak op in elementen?',
      p("Een element is een afgebakend deel van de taak met een begin- en eindpunt dat u kunt zien of horen: 'plat doosje nemen', 'flappen vouwen', 'lamp in doosje plaatsen'. Goede elementen zijn:"),
      ul(
        'Kort genoeg om betrouwbaar te meten en lang genoeg om af te lezen: in de praktijk ongeveer 2 tot 30 seconden.',
        'Begrensd door een duidelijk meetpunt, zoals het moment waarop de hand een onderdeel raakt of het doosje op de tafel landt.',
        'Gescheiden volgens soort. Handwerk, machinetijd en wachten krijgen elk een eigen element, omdat u ze later anders behandelt.',
        "Consequent benoemd. Gebruik overal hetzelfde werkwoord en voorwerp ('flappen vouwen', niet 'flappen' in de ene studie en 'doos sluiten' in de volgende), zodat u elementen later terugvindt en hergebruikt."
      ),
      p('Noteer ook het werk dat niet elke cyclus voorkomt: om de 200 stuks een rol wisselen, elk uur een pallet halen, om de 50 stuks een kwaliteitscontrole. Meet dat apart en verdeel het over de stuks waarvoor het dient.')
    ),
    sec('meten', 'Stap 3: Hoe meet u de elementen, en hoeveel cycli hebt u nodig?',
      p('Meet elk element over een reeks cycli. Bij doorlopend meten leest u de klok af op elk meetpunt en trekt u achteraf af. Dat is nauwkeuriger dan de stopwatch per element op nul zetten, omdat er tussen de elementen geen tijd verloren gaat.'),
      p('Hoeveel cycli u nodig hebt, hangt af van de spreiding. Als vuistregel uit de praktijk:'),
      ul(
        'Zeer korte, repetitieve cycli (onder 10 seconden): 30 tot 50 cycli.',
        'Cycli van een halve minuut tot enkele minuten: 15 tot 25 cycli.',
        'Lange cycli: minstens 5 tot 10, en controleer de spreiding.'
      ),
      p('De betere controle is statistisch: bereken per element het gemiddelde en de spreiding. Een grote spreiding betekent meestal dat de methode nog niet stabiel is. Zoek dan eerst de oorzaak voor u meer meet.'),
      box('formula', 'Hoeveel cycli? (ongeveer 95 % betrouwbaarheid, ±5 % nauwkeurigheid)',
        'n = ( 40 × √( N × Σx² − (Σx)² ) ÷ Σx )²',
        'N = aantal tot nu toe gemeten cycli, x = elke gemeten tijd van het element.',
        'Is n groter dan N, meet dan meer cycli.'
      ),
      p('Noteer afwijkende cycli, zoals een gevallen onderdeel of een vraag van een collega, maar laat ze buiten het gemiddelde en schrijf op waarom.')
    ),
    sec('beoordeling', 'Stap 4: Wat is prestatiebeoordeling en hoe past u ze toe?',
      p('De stopwatch toont hoe snel deze operator vandaag werkte. De normtijd moet een normaal tempo beschrijven dat een geoefende operator een hele ploeg kan volhouden. Prestatiebeoordeling overbrugt dat verschil: terwijl u meet, beoordeelt u het tempo ten opzichte van een normaal tempo van 100.'),
      ul(
        '100: normaal tempo, rustig en de hele dag vol te houden.',
        'Boven 100, bijvoorbeeld 110: sneller dan normaal, dus de gemeten tijd is te kort.',
        'Onder 100, bijvoorbeeld 90: trager dan normaal, dus de gemeten tijd is te lang.'
      ),
      p('Normale tijd = gemeten tijd × beoordeling ÷ 100. Beoordelen is een vaardigheid die u traint. Oefen met referentiefilms en vergelijk uw beoordelingen met die van collega\'s tot u het binnen ongeveer 5 punten eens bent. Beoordeel per element of per reeks cycli, niet één keer voor de hele dag.')
    ),
    sec('toeslagen', 'Stap 5: Welke toeslagen telt u erbij?',
      p('Niemand werkt 100 % van de tijd. Toeslagen voegen de tijd toe die een mens nodig heeft voor:'),
      ul(
        'Persoonlijke behoeften, zoals drinken en naar het toilet gaan.',
        'Herstel van vermoeidheid, afhankelijk van de fysieke belasting, de mentale belasting en de omgeving (warmte, lawaai, de hele dag rechtstaan).',
        'Kleine, onvermijdelijke onderbrekingen die bij de job horen.'
      ),
      p('Toeslagen drukt u uit als percentage van de normale tijd. In assemblage komt het totaal vaak ergens tussen 8 en 20 % uit, maar bepaal het per taak op basis van de werkelijke belasting in plaats van één cijfer voor het hele bedrijf, en noteer hoe u eraan komt.'),
      box('formula', 'De formule voor de normtijd',
        'Normale tijd = gemeten tijd × beoordeling ÷ 100',
        'Normtijd = normale tijd × (1 + toeslag %)',
        'Voorbeeld met ronde cijfers: gemeten 4,00 s, beoordeling 95, toeslag 12 % geeft 4,00 × 0,95 × 1,12 = 4,26 s.'
      )
    ),
    sec('voorbeeld', 'Rekenvoorbeeld: waar gaan de seconden naartoe op een lijn met fietslampen?',
      p('P41 gebruikt dit voorbeeld in zijn films over de Time Study-software. Een order van 48.000 fietslampen moet in 20 werkdagen gebouwd worden door 7 mensen aan één lijn. Op papier past het. Op de vloer stapelen de lampen zich op voor de verpakking, terwijl iemand verderop staat te wachten op werk.'),
      p('De tijdstudie deelt elke taak op in elementen met hun normtijd. Eén plat doosje vouwen duurt bijvoorbeeld 3,78 seconden. Tel alle elementen van de verpakking op en de verpakking heeft bijna 11 seconden per lamp nodig. Een lijn kan niet sneller dan haar traagste werkpost, dus de hele lijn draait aan 11,3 seconden per lamp.'),
      box('example', 'De cijfers',
        'Aanname: één ploeg van 8 uur, min 45 minuten pauze en 75 minuten voor opstart, schoonmaak en overleg, laat 6 uur (21.600 s) productietijd per dag over.',
        'Vraag: 48.000 lampen ÷ 20 dagen = 2.400 lampen per dag, dus de takttijd is 21.600 ÷ 2.400 = 9,0 s per lamp.',
        'Tempo van de lijn vooraf: 11,3 s per lamp, of 21.600 ÷ 11,3 ≈ 1.910 lampen per dag. De order duurt ongeveer 25 dagen in plaats van 20.',
        'Tempo na het balanceren: 7,2 s per lamp, of 3.000 lampen per dag. De order is klaar in ongeveer 16 dagen, met dezelfde 7 mensen.'
      ),
      p('Zonder tijdstudie is de gebruikelijke reactie overuren of een extra persoon. Met een tijdstudie ziet u de oorzaak in seconden: één werkpost draagt te veel werk. Hoe u dat oplost, leest u in de ', a('gids over lijnbalancering', P.gLine), '. Waarom 9,0 s en 11,3 s niet hetzelfde zijn, staat in ', a('takttijd vs cyclustijd vs doorlooptijd', P.gTakt), '.')
    ),
    sec('fouten', 'Veelgemaakte fouten bij een tijdstudie',
      ul(
        'Meten voor de methode vastligt. U meet dan de chaos, niet de taak.',
        'Alleen de snelste of de traagste operator meten, zonder het tempo te beoordelen.',
        'Te weinig cycli, zodat één toevallig goede of slechte cyclus het resultaat bepaalt.',
        'Het onregelmatige werk vergeten: rolwissels, materiaal halen, de controle om de 50 stuks.',
        'Eén toeslagpercentage voor elke taak in het bedrijf, van zwaar tillen tot licht assemblagewerk.',
        'Een studie in een rekenblad dat niemand bijwerkt. Verandert de methode, dan moet de normtijd mee veranderen.',
        'De operator erbuiten laten. Een tijd die de vloer niet aanvaardt, wordt niet gebruikt.'
      )
    ),
    sec('verder', 'Van normtijd naar beslissingen',
      p('Een normtijd is een vertrekpunt. Daarmee berekent u hoeveel mensen u nodig hebt, balanceert u de lijn, bepaalt u de kostprijs per stuk en schrijft u werkinstructies in de juiste volgorde. In de ', a('Time Study-software', P.timeStudy), ' van P41 komt dat allemaal uit één dataset: wijzigt u één element, dan passen de balans, de kostprijs en de instructies zich mee aan.'),
      p('Reken het voor uw eigen lijn na met de ', a('takttijd-rekentool', P.taktCalc), ', of leer de methode in de praktijk in de P41 Academy-cursus ', a('Time Study', P.courseTime), ' (Engelstalig). Doet u de eerste studie liever samen met iemand die het al vaak deed? P41 doet dit sinds 1995 op de werkvloer, bij meer dan 100 bedrijven. Bekijk ', a('consultancy', P.consultancy), ' of ', a('contacteer P41', P.contact), '.')
    )
  ],
  faq: [
    { q: 'Wat is het verschil tussen een tijdstudie en momentopnamen?', a: 'Een tijdstudie meet één taak doorlopend over een aantal cycli om de normtijd te bepalen. Bij momentopnamen doet u over een langere periode veel korte, willekeurige waarnemingen om te zien welk deel van de tijd naar elke activiteit gaat. Gebruik een tijdstudie voor repetitief werk en momentopnamen voor lange of onregelmatige taken.' },
    { q: 'Hoeveel cycli moet ik meten?', a: 'Dat hangt af van de cyclusduur en de spreiding. Als vuistregel: 30 tot 50 cycli voor zeer korte taken onder 10 seconden, 15 tot 25 voor cycli van een halve minuut tot enkele minuten, en minstens 5 tot 10 voor lange cycli. Controleer de spreiding statistisch en meet meer als ze groot is.' },
    { q: 'Wat betekent een prestatiebeoordeling van 100?', a: 'Een beoordeling van 100 is een normaal tempo dat een geoefende operator een hele ploeg kan aanhouden zonder extra vermoeidheid. Boven 100 werkt de operator sneller dan normaal, onder 100 trager. De normale tijd is de gemeten tijd maal de beoordeling, gedeeld door 100.' },
    { q: 'Hoe groot moeten de toeslagen zijn?', a: 'Dat hangt af van de fysieke belasting, de mentale belasting en de werkomgeving van elke taak. In assemblage ligt het totaal vaak tussen 8 en 20 procent van de normale tijd. Bepaal ze per taak en noteer hoe u tot het cijfer kwam.' },
    { q: 'Kan ik een normtijd bepalen zonder stopwatch?', a: 'Ja. Hebt u uit eigen studies normtijden voor terugkerende elementen, dan bouwt u daarmee de tijd van een nieuwe taak op, ook voor de lijn bestaat. Software zoals P41 Time Study bewaart die elementen in één database, zodat dezelfde handeling overal dezelfde tijd heeft.' },
    { q: 'Beoordeelt een tijdstudie de operator?', a: 'Nee. Ze meet een methode aan een normaal tempo. Daarom beoordeelt u het tempo en telt u toeslagen bij, en daarom legt u de studie vooraf uit aan de operator en deelt u achteraf de resultaten.' }
  ],
  related: [
    { icon: 'timer', label: 'Rekentool', title: 'Takttijd berekenen', text: 'Van beschikbare tijd en vraag naar takttijd en dagdoel.', href: P.taktCalc },
    { icon: 'school', label: 'P41 Academy-cursus (Engelstalig)', title: 'Time Study', text: 'Leer meten, beoordelen en toeslagen bepalen in de praktijk.', href: P.courseTime },
    { icon: 'handshake', label: 'Consultancy', title: 'Een eerste studie op uw eigen lijn', text: 'P41 voert de studie uit samen met uw team en laat de methode achter.', href: P.consultancy }
  ],
  cta: { title: 'Wilt u weten waar de seconden naartoe gaan op uw lijn?', text: 'Vertel ons over uw lijn en uw vraag. P41 deed dit sinds 1995 al bij meer dan 100 bedrijven.' }
};

const LINE_BALANCING_NL: Guide = {
  slug: 'line-balancing',
  icon: 'stacked_bar_chart',
  kicker: 'Gids · Lijnbalancering',
  title: 'Lijnbalancering met een yamazumi-grafiek',
  summary: 'Zet het werk per werkpost uit tegen de taktlijn, vind het knelpunt en verschuif werk tot elke balk past. Met de formules voor balansverlies en een rekenvoorbeeld.',
  answer: 'Bij lijnbalancering verdeelt u het werk zo over de werkposten van een lijn dat elke post ongeveer even lang nodig heeft, net onder de takttijd. Een yamazumi-grafiek toont dat in één oogopslag: één gestapelde balk per werkpost of operator en een horizontale taktlijn. Balken boven de lijn zijn uw knelpunten; u verschuift taken van de hoogste naar de laagste balken tot alles past.',
  readMinutes: 9,
  sections: [
    sec('wat', 'Wat is lijnbalancering en waarom is ze belangrijk?',
      p('Op een lijn passeert elk stuk elke werkpost. De lijn kan dus nooit sneller dan haar traagste post. Heeft één post 11 seconden nodig en de andere 6, dan wachten die andere 5 seconden per stuk, en dat wachten betaalt u. Lijnbalancering herverdeelt het werk zodat het wachten krimpt en de lijn de vraag kan volgen.'),
      p('Twee getallen sturen het: de takttijd, die zegt om de hoeveel tijd de vraag een afgewerkt stuk vraagt, en de werkinhoud, de som van de normtijden van alle taken. Het eerste volgt uit uw vraag en werktijd, het tweede uit een tijdstudie (zie ', a('een tijdstudie uitvoeren', P.gTime), ').')
    ),
    sec('yamazumi', 'Wat is een yamazumi-grafiek?',
      p("Yamazumi is Japans voor 'opgestapeld'. De grafiek is een gestapeld staafdiagram met:"),
      ul(
        'Eén balk per werkpost, of per operator als meerdere mensen op dezelfde post werken.',
        'Elke balk opgebouwd uit de taken van die post, op elkaar gestapeld, elk met haar normtijd.',
        'Een horizontale lijn op de takttijd, vaak met een tweede lijn er net onder voor de beoogde cyclustijd.',
        'Kleuren voor waardetoevoegend werk, noodzakelijk maar niet-waardetoevoegend werk (lopen, halen) en verspilling. Zo ziet u niet alleen hoeveel werk een post heeft, maar ook welk soort.'
      ),
      p('De kracht zit in het beeld. Iedereen op de vloer ziet binnen enkele seconden welke post overbelast is en welke wacht. Daardoor is de grafiek een goede basis voor een gesprek met het team, en niet alleen een rapport voor het kantoor.')
    ),
    sec('stappen', 'Hoe balanceert u een lijn, stap voor stap?',
      h3('1. Bereken de takttijd'),
      p('Takttijd = netto beschikbare productietijd ÷ vraag in die tijd. Gebruik de netto tijd: de ploeg min pauzes en geplande stops. De ', a('takttijd-rekentool', P.taktCalc), ' doet dat voor u.'),
      h3('2. Lijst elke taak op met haar normtijd en volgorde'),
      p('Noteer per taak de normtijd en welke taken klaar moeten zijn voor ze kan starten. U kunt de lens niet monteren voor de batterijhouder erin zit. Die volgorderegels bepalen later welke verschuivingen mogelijk zijn.'),
      h3('3. Bereken het minimale aantal operatoren'),
      p('Minimaal aantal operatoren = totale werkinhoud ÷ takttijd, naar boven afgerond. Dat is een theoretische ondergrens. Echte lijnen hebben meestal iets meer nodig, omdat taken niet naar believen te splitsen zijn.'),
      h3('4. Teken de huidige situatie'),
      p('Bouw de yamazumi van de lijn zoals ze vandaag draait en teken de taktlijn. De balk die het verst uitsteekt, is uw knelpunt en bepaalt de cyclustijd van de hele lijn.'),
      h3('5. Verschuif werk'),
      p('Verplaats taken van de overbelaste post naar posten met ruimte, binnen de volgorderegels. Past een taak nergens?'),
      ul(
        'Haal eerst verspilling weg bij het knelpunt: lopen, zoeken, een onderdeel twee keer vastpakken.',
        'Verplaats de taak naar een naburige post die nog ruimte heeft.',
        'Zet een tweede operator op het knelpunt en verdeel de taken over beiden.',
        'Pas de methode of de layout aan, zodat de taak makkelijker te verplaatsen is.'
      ),
      h3('6. Controleer het resultaat en herhaal'),
      p('Controleer of elke balk onder de taktlijn zit, bereken het balansverlies en overloop de nieuwe balans met de operatoren voor u de lijn ombouwt. Zij weten welke taken echt kunnen verhuizen.'),
      box('formula', 'De formules',
        'Takttijd = netto beschikbare tijd ÷ vraag',
        'Cyclustijd van de lijn = tijd van de traagste werkpost (of operator)',
        'Minimaal aantal operatoren = totale werkinhoud ÷ takttijd, naar boven afgerond',
        'Balansverlies % = (operatoren × cyclustijd − totale werkinhoud) ÷ (operatoren × cyclustijd) × 100'
      )
    ),
    sec('voorbeeld', 'Rekenvoorbeeld: van 11,3 naar 7,2 seconden per lamp',
      p('Het voorbeeld uit de films van P41 over de Time Study-software: 48.000 fietslampen in 20 werkdagen, met 7 mensen aan de lijn. Stel 6 uur netto productietijd per dag (één ploeg van 8 uur min pauzes, opstart, schoonmaak en overleg). Dan is de vraag 2.400 lampen per dag en de takttijd 9,0 seconden.'),
      p('De yamazumi van de oorspronkelijke lijn toont één balk ver boven de rest: de verpakking, met bijna 11 seconden per lamp. De lijn draait aan 11,3 seconden per lamp. Voor de verpakking stapelen de lampen zich op, de persoon achteraan wacht op werk, en bijna de helft van de betaalde tijd gaat op aan wachten. In dit tempo duurt de order 25 dagen in plaats van 20.'),
      p('De oplossing vraagt drie zetten:'),
      ol(
        'De omdoostaken gaan naar de verpakking, zodat verwant werk samen zit. Even wordt het daar nog erger.',
        'De persoon die achteraan stond te wachten, gaat mee verpakken. De verpakking heeft nu twee operatoren.',
        'Eén taak verhuist van de ene naar de andere operator tot ze allebei tegelijk klaar zijn.'
      ),
      p('Resultaat: elke balk zit onder de taktlijn. De lijn draait aan 7,2 seconden per lamp, de output per dag stijgt met meer dan de helft (van ongeveer 1.910 naar 3.000 lampen) en de order is na ongeveer 16 dagen geleverd in plaats van 25. Dezelfde zeven mensen, dezelfde taken. De zevende persoon was nooit het probleem: die stond gewoon op de verkeerde plek.'),
      box('example', 'Balansverlies, voor en na',
        'Aanname voor deze illustratie: een totale werkinhoud van ongeveer 40 seconden per lamp.',
        'Voor: 7 × 11,3 = 79,1 betaalde persoonseconden per lamp. Balansverlies = (79,1 − 40) ÷ 79,1 ≈ 49 %.',
        'Na: 7 × 7,2 = 50,4 betaalde persoonseconden per lamp. Balansverlies = (50,4 − 40) ÷ 50,4 ≈ 21 %.',
        'Theoretisch minimum: 40 ÷ 9,0 = 4,4, dus 5 operatoren op takttijd. Het resterende verlies toont waar de volgende verbeterronde ligt.'
      ),
      p('Balansverlies is meer dan een percentage: het is betaalde wachttijd en komt terecht in uw kostprijs per stuk. Vul uw eigen cijfers in bij de ', a('rekentool voor lijnbalancering', P.lineCalc), ' en de ', a('kostprijs-rekentool', P.costCalc), '.')
    ),
    sec('fouten', 'Veelgemaakte fouten bij lijnbalancering',
      ul(
        'Balanceren op geschatte tijden in plaats van gemeten normtijden.',
        'De volgorderegels negeren, zodat de nieuwe balans in de praktijk niet te bouwen is.',
        'Balanceren tegen de cyclustijd die u hebt, in plaats van tegen de takttijd die de vraag oplegt.',
        'Elke post tot exact 100 % van de takttijd vullen. Laat wat ruimte voor variatie, vaak 5 tot 15 %.',
        'Lopen en materiaalbehandeling buiten de balken laten. Ze kosten tijd, dus ze horen in de grafiek.',
        'De lijn ombouwen zonder de operatoren die eraan werken.',
        'Eén keer balanceren en nooit meer, terwijl volumes en productmix blijven veranderen.'
      )
    ),
    sec('tools', 'Rekenblad of software?',
      p('Voor een handvol werkposten kunt u een yamazumi in een rekenblad tekenen. Het wordt lastig met productvarianten, meerdere operatoren op één post, of als u meteen het effect op de kostprijs wilt zien. In de ', a('Time Study-software', P.timeStudy), ' van P41 is elke balk een werkpost en de stippellijn de takt. Verplaatst u een activiteit naar een andere post, dan worden de grafiek, het balansverlies en de kostprijs per stuk herberekend, en een Gantt-weergave toont per operator wie op wie wacht.'),
      p('Oefen de methode in de P41 Academy-cursus ', a('Yamazumi: reducing balance losses', P.courseYamazumi), ' (Engelstalig), of balanceer uw eigen lijn samen met P41 via ', a('consultancy', P.consultancy), '. Vragen over uw lijn? ', a('Contacteer P41', P.contact), '.')
    )
  ],
  faq: [
    { q: 'Wat betekent yamazumi?', a: "Yamazumi is Japans voor 'opgestapeld'. Een yamazumi-grafiek stapelt de taken van elke werkpost of operator in één balk, zodat u de werklast van elke post in één oogopslag vergelijkt met de takttijd." },
    { q: 'Wat is een goed balansverlies?', a: 'Er is geen vaste norm, maar op een manuele assemblagelijn is een balansverlies onder ongeveer 10 tot 15 procent goed, en boven 30 procent valt er meestal veel te winnen. Lager is beter, zolang elke post wat ruimte houdt voor variatie.' },
    { q: 'Wat is het verschil tussen takttijd en lijnbalancering?', a: 'De takttijd is het doel: het tempo dat de vraag oplegt. Lijnbalancering is het werk dat u doet om dat doel te halen, door de taken zo over de werkposten te verdelen dat geen enkele post trager is dan de takttijd en er zo weinig mogelijk tijd verloren gaat aan wachten.' },
    { q: 'Kan ik een lijn met minder mensen balanceren?', a: 'Vaak wel. Deel de totale werkinhoud door de takttijd en rond naar boven af voor het theoretische minimum aan operatoren. Ligt dat lager dan het aantal dat u nu hebt, dan kan een betere balans mensen vrijmaken voor ander werk, op voorwaarde dat de taken zo te verdelen zijn.' },
    { q: 'Hoe vaak moet ik een lijn opnieuw balanceren?', a: 'Telkens wanneer de vraag, de productmix of de methode merkbaar verandert, en zeker telkens wanneer de takttijd verandert. Een lijn die gebalanceerd werd voor de volumes van vorig jaar, is zelden gebalanceerd voor die van dit jaar.' }
  ],
  related: [
    { icon: 'stacked_bar_chart', label: 'Rekentool', title: 'Lijnbalancering berekenen', text: 'Cyclustijd, minimaal aantal operatoren en balansverlies voor uw lijn.', href: P.lineCalc },
    { icon: 'school', label: 'P41 Academy-cursus (Engelstalig)', title: 'Yamazumi: reducing balance losses', text: 'Stap voor stap een yamazumi-grafiek opbouwen en verbeteren.', href: P.courseYamazumi },
    { icon: 'handshake', label: 'Consultancy', title: 'Uw eigen lijn balanceren', text: 'P41 balanceert de lijn met uw team, van tijdstudie tot nieuwe layout.', href: P.consultancy }
  ],
  cta: { title: 'Bepaalt één werkpost het tempo van uw hele lijn?', text: 'Laat ons uw lijn zien. P41 balanceert lijnen sinds 1995 en hielp al meer dan 100 bedrijven.' }
};

const TAKT_NL: Guide = {
  slug: 'takt-cycle-lead-time',
  icon: 'schedule',
  kicker: 'Gids · Takttijd',
  title: 'Takttijd vs cyclustijd vs doorlooptijd',
  summary: 'Drie tijden die vaak door elkaar lopen. Wat elk meet, hoe u ze berekent en hoe ze samenhangen op één voorbeeldlijn.',
  answer: 'De takttijd is het tempo dat de vraag oplegt: netto beschikbare tijd gedeeld door de klantvraag. De cyclustijd is het tempo dat uw proces werkelijk haalt, bepaald door de traagste werkpost. De doorlooptijd is hoe lang een order of een stuk erover doet van start tot levering. Uw cyclustijd moet op of onder de takttijd blijven; de doorlooptijd is wat uw klant voelt.',
  readMinutes: 8,
  sections: [
    sec('overzicht', 'Wat is het verschil, in één tabel?',
      table('Takttijd, cyclustijd en doorlooptijd vergeleken',
        ['', 'Takttijd', 'Cyclustijd', 'Doorlooptijd'],
        [
          ['Welke vraag beantwoordt ze?', 'Om de hoeveel tijd moet er een stuk klaar zijn?', 'Om de hoeveel tijd is er een stuk klaar?', 'Hoe lang duurt een order?'],
          ['Bepaald door', 'Klantvraag en werktijd', 'Het proces, vooral de traagste werkpost', 'Alle stappen, inclusief wachten en wachtrijen'],
          ['Formule', 'Netto beschikbare tijd ÷ vraag', 'Tijd van de traagste werkpost', 'Onderhanden werk ÷ doorzet'],
          ['In het voorbeeld', '9,0 s per lamp', '11,3 s, na balanceren 7,2 s', '25 dagen, na balanceren ongeveer 16']
        ]
      ),
      p('Het voorbeeld is de lijn met fietslampen uit de films van P41, die door alle P41-gidsen loopt: 48.000 lampen, 20 werkdagen, 7 mensen aan de lijn. De berekening staat hieronder.')
    ),
    sec('takttijd', 'Wat is takttijd en hoe berekent u ze?',
      p("Takt komt van het Duitse woord voor maat of ritme. Het is het ritme dat de klant oplegt: om de zoveel seconden moet er een afgewerkt stuk van de lijn komen om op tijd te leveren. Takttijd meet u niet met een stopwatch. Het is een doel dat u berekent."),
      box('formula', 'Formule voor de takttijd',
        'Takttijd = netto beschikbare productietijd ÷ klantvraag in die periode',
        'Netto beschikbare tijd = ploegtijd − pauzes − geplande stops (opstart, schoonmaak, overleg)'
      ),
      p('Trek ongeplande stops zoals pannes er niet af. Dat zijn verliezen die u wilt zien, niet verstoppen in de takttijd.'),
      box('example', 'Takttijd berekenen voor de fietslampen',
        'Aanname: één ploeg van 8 uur (480 min) − 45 min pauze − 75 min voor opstart, schoonmaak en overleg = 360 min = 21.600 s per dag.',
        'Vraag: 48.000 lampen ÷ 20 werkdagen = 2.400 lampen per dag.',
        'Takttijd = 21.600 s ÷ 2.400 = 9,0 s per lamp.'
      ),
      p('De takttijd verandert zodra de vraag of de werktijd verandert. Voeg een tweede ploeg toe en ze verdubbelt; win een extra order in dezelfde periode en ze krimpt. Reken uw eigen cijfers na met de ', a('takttijd-rekentool', P.taktCalc), '.')
    ),
    sec('cyclustijd', 'Wat is cyclustijd?',
      p('De cyclustijd is de tijd tussen twee afgewerkte stuks die een proces verlaten. Voor één werkpost is het de tijd die die post per stuk nodig heeft. Op een lijn is de cyclustijd van de hele lijn gelijk aan de tijd van de traagste post: het knelpunt.'),
      p("De term wordt los gebruikt. Sommigen bedoelen de tijd die één operator nodig heeft voor één ronde van zijn taken; sommige software noemt het werkelijke tempo van de lijn haar 'takt'. Waar het om gaat: vergelijk het tempo dat u haalt met het tempo dat de vraag oplegt."),
      p('In het voorbeeld heeft de verpakking bijna 11 seconden per lamp nodig en draait de lijn aan 11,3 seconden. Dat ligt boven de takttijd van 9,0 seconden, dus de lijn maakt ongeveer 1.910 lampen per dag waar er 2.400 nodig zijn. Na het balanceren draait de lijn aan 7,2 seconden per lamp: 3.000 lampen per dag, ruim onder de takt. Hoe die balans tot stand kwam, leest u in de ', a('gids over lijnbalancering', P.gLine), '; de seconden zelf komen uit een ', a('tijdstudie', P.gTime), '.'),
      box('tip', 'De regel',
        'Cyclustijd ≤ takttijd. Ligt de cyclustijd hoger, dan mist u de leverdatum of hebt u overuren nodig.',
        'Ligt ze veel lager, dan hebt u meer capaciteit dan vraag: plan ander werk, of laat de lijn met minder mensen draaien.'
      )
    ),
    sec('doorlooptijd', 'Wat is doorlooptijd, en waarom is ze zoveel langer dan het werk zelf?',
      p('De doorlooptijd is de verstreken tijd van start tot einde: van order tot levering, of van het moment dat materiaal de lijn binnenkomt tot het stuk ze verlaat. Ze omvat de bewerkingstijd, maar ook elke minuut die een stuk wacht in een wachtrij, in transport of in voorraad.'),
      p('Daarom is de doorlooptijd meestal veel langer dan de werkinhoud. Een lamp kan ruim minder dan een minuut werk vragen en toch uren in de stapel voor de verpakking liggen. De wet van Little verbindt de drie: hoe meer onderhanden werk, hoe langer de doorlooptijd bij dezelfde output.'),
      box('formula', 'Doorlooptijd',
        'Doorlooptijd = onderhanden werk ÷ doorzet (wet van Little)',
        'Doorlooptijd van een order ≈ aantal × cyclustijd van de lijn ÷ netto productietijd per dag',
        'Voor: 48.000 × 11,3 ÷ 21.600 ≈ 25 dagen. Na balanceren: 48.000 × 7,2 ÷ 21.600 = 16 dagen.'
      ),
      p('Wilt u de doorlooptijd over een hele stroom zien, van ontvangst tot verzending, breng dan de waardestroom in kaart. De P41 Academy-cursus ', a('Lean thinking: introduction to value stream mapping', P.courseVsm), ' (Engelstalig) toont hoe.')
    ),
    sec('samen', 'Hoe hangen takttijd, cyclustijd en doorlooptijd samen?',
      ol(
        'Begin met de takttijd. Dat is het doel, en het volgt uit de vraag.',
        'Meet de cyclustijd van elke werkpost met een tijdstudie en vergelijk ze met de takttijd, bijvoorbeeld in een yamazumi-grafiek.',
        'Balanceer de lijn zodat de traagste post onder de takttijd zakt.',
        'Verminder onderhanden werk en wachten om de doorlooptijd te verkorten.'
      ),
      p('In het voorbeeld bracht één ingreep, de verpakking herbalanceren, de cyclustijd van 11,3 naar 7,2 seconden en de doorlooptijd van de order van 25 naar ongeveer 16 dagen, met dezelfde 7 mensen. De takttijd bleef 9,0 seconden, want de vraag veranderde niet.')
    ),
    sec('fouten', 'Veelgemaakte fouten',
      ul(
        "Alles 'cyclustijd' noemen, zodat niemand weet of u het doel of de werkelijkheid bedoelt.",
        'De takttijd berekenen op de bruto ploegtijd in plaats van de netto beschikbare tijd.',
        'Pannes aftrekken van de beschikbare tijd, waardoor u net de verliezen verstopt die u moet aanpakken.',
        "De takttijd afleiden uit de capaciteit ('we kunnen 3.000 per dag') in plaats van uit de vraag.",
        'Naar de gemiddelde tijd per post kijken in plaats van naar de traagste post.',
        'Doorlooptijd verwarren met bewerkingstijd en de wachtrijen negeren.',
        'De productmix vergeten: bij varianten berekent u de takt op de totale vraag en controleert u de werkinhoud per variant.'
      )
    ),
    sec('verder', 'Volgende stappen',
      p('Bereken uw eigen takttijd met de ', a('takttijd-rekentool', P.taktCalc), ' en controleer uw werkposten met de ', a('rekentool voor lijnbalancering', P.lineCalc), '. In de ', a('Time Study-software', P.timeStudy), ' van P41 komen takt, posttijden, balansverlies en kostprijs per stuk uit dezelfde studie. Wilt u hulp op uw eigen lijn, bekijk dan ', a('consultancy', P.consultancy), ' of ', a('contacteer P41', P.contact), '.')
    )
  ],
  faq: [
    { q: 'Is takttijd hetzelfde als cyclustijd?', a: 'Nee. De takttijd is het tempo dat de vraag oplegt, berekend als netto beschikbare tijd gedeeld door de vraag. De cyclustijd is het tempo dat uw proces werkelijk haalt, bepaald door de traagste werkpost. De cyclustijd moet gelijk aan of lager dan de takttijd zijn.' },
    { q: 'Hoe bereken ik de takttijd?', a: 'Deel de netto beschikbare productietijd door de klantvraag in dezelfde periode. Bijvoorbeeld: 21.600 seconden productietijd per dag en een vraag van 2.400 stuks per dag geven een takttijd van 9,0 seconden.' },
    { q: 'Tellen pauzes mee in de takttijd?', a: 'Nee. Trek pauzes en geplande stops zoals opstart, schoonmaak en overleg af van de ploegtijd. Trek ongeplande pannes niet af, want dat zijn verliezen die u zichtbaar wilt houden.' },
    { q: 'Wat gebeurt er als de cyclustijd hoger is dan de takttijd?', a: 'Dan kan de lijn de vraag niet volgen. U loopt elke dag verder achter en hebt overuren, extra mensen of een latere leverdatum nodig, tenzij u de lijn herbalanceert of werk weghaalt bij het knelpunt.' },
    { q: 'Waarom is de doorlooptijd zoveel langer dan de bewerkingstijd?', a: 'Omdat de doorlooptijd ook al het wachten meetelt: in wachtrijen voor werkposten, in transport en in voorraad. Hoe meer onderhanden werk, hoe langer de doorlooptijd bij dezelfde output.' }
  ],
  related: [
    { icon: 'timer', label: 'Rekentool', title: 'Takttijd berekenen', text: 'Uw takttijd en dagdoel uit ploeg, pauzes en vraag.', href: P.taktCalc },
    { icon: 'school', label: 'P41 Academy-cursus (Engelstalig)', title: 'Lean thinking: introduction to value stream mapping', text: 'Doorlooptijd en wachten zien over de hele stroom.', href: P.courseVsm },
    { icon: 'handshake', label: 'Consultancy', title: 'Kortere doorlooptijden op uw vloer', text: 'P41 meet, balanceert en verkort de stroom samen met uw team.', href: P.consultancy }
  ],
  cta: { title: 'Houdt uw lijn de takt bij?', text: 'Bezorg ons uw vraag en uw lijn. P41 hielp sinds 1995 al meer dan 100 bedrijven.' }
};

// =====================================================================
// FRANÇAIS
// =====================================================================

const TIME_STUDY_FR: Guide = {
  slug: 'time-study',
  icon: 'timer',
  kicker: "Guide · Étude des temps",
  title: "Réaliser une étude des temps, pas à pas",
  summary: "Préparer, découper la tâche en éléments, chronométrer assez de cycles, juger l'allure et ajouter les majorations : la méthode complète pour un temps standard accepté par l'atelier.",
  answer: "Une étude des temps fixe le temps standard d'une tâche. Vous découpez la tâche en éléments, chronométrez chaque élément sur un nombre suffisant de cycles, corrigez le temps observé selon l'allure de l'opérateur (jugement d'allure) et ajoutez des majorations pour le repos et les besoins personnels. En bref : temps standard = temps observé × allure ÷ 100 × (1 + majoration).",
  readMinutes: 9,
  sections: [
    sec('quoi', "Qu'est-ce qu'une étude des temps, et à quoi sert-elle ?",
      p("Une étude des temps mesure combien de temps un opérateur formé, travaillant à une allure normale et selon une méthode définie, met pour réaliser une tâche. Le résultat est le temps standard, appelé aussi temps alloué. Ce chiffre se trouve derrière presque toutes les décisions en atelier : combien de personnes une ligne demande, si vous pouvez suivre la demande, ce que coûte une pièce et si un délai de livraison est réaliste."),
      p("Il existe plusieurs façons d'obtenir un temps standard :"),
      ul(
        "Le chronométrage industriel : vous observez la tâche et la chronométrez directement sur une série de cycles. Ce guide porte surtout sur cette méthode.",
        "Les observations instantanées (work sampling) : de nombreuses observations brèves et aléatoires montrent quelle part du temps va à quelle activité. Utile pour les travaux longs ou irréguliers, comme la maintenance ou la logistique.",
        "Les temps standard issus de vos propres études : une fois les éléments récurrents chronométrés (prendre une boîte, visser deux vis), vous les réutilisez pour construire le temps d'une nouvelle tâche, avant même que la ligne existe."
      ),
      p("Quelle que soit la voie choisie, la logique reste la même : une méthode fixée, un temps mesuré ou reconstitué, une correction d'allure et une majoration.")
    ),
    sec('preparer', "Étape 1 : comment préparer une étude des temps ?",
      p("La plupart des études des temps qui échouent échouent avant la première mesure. Réglez d'abord ces points :"),
      ol(
        "Choisissez la tâche et notez pourquoi vous l'étudiez. « Nous voulons le prix de revient du produit X » ne demande pas le même périmètre que « l'emballage est toujours en retard ».",
        "Fixez la méthode. Décrivez comment la tâche doit se dérouler : outils, pièces, aménagement du poste, ordre des opérations. Chronométrer une méthode qui change chaque jour donne un temps qui ne sert à rien.",
        "Choisissez un opérateur expérimenté et formé, qui travaille à une allure normale. Ni votre collaborateur le plus rapide, ni quelqu'un qui en est à sa première semaine.",
        "Parlez au préalable avec l'opérateur et le chef d'équipe. Expliquez que vous mesurez la méthode, pas la personne, et montrez les résultats ensuite. Une étude faite dans le dos de quelqu'un n'est jamais acceptée.",
        "Préparez votre feuille d'observation ou votre logiciel : la liste des éléments, une colonne par cycle, un champ pour le jugement d'allure et de la place pour les remarques."
      )
    ),
    sec('elements', "Étape 2 : comment découper une tâche en éléments ?",
      p("Un élément est une partie distincte de la tâche, avec un début et une fin que l'on peut voir ou entendre : « prendre la boîte à plat », « plier les rabats », « placer la lampe dans la boîte ». De bons éléments sont :"),
      ul(
        "Assez courts pour être chronométrés de façon fiable et assez longs pour être lus : en pratique, de 2 à 30 secondes environ.",
        "Délimités par un point de repère net, comme le moment où la main touche la pièce ou celui où la boîte se pose sur la table.",
        "Séparés par nature. Travail manuel, temps machine et attente ont chacun leur élément, car vous les traiterez différemment ensuite.",
        "Nommés de manière cohérente. Utilisez partout le même verbe et le même objet (« plier les rabats », et non « rabats » dans une étude et « fermer la boîte » dans la suivante), pour retrouver et réutiliser les éléments plus tard."
      ),
      p("Relevez aussi le travail qui ne revient pas à chaque cycle : changer une bobine toutes les 200 pièces, aller chercher une palette chaque heure, un contrôle qualité toutes les 50 pièces. Chronométrez-le à part et répartissez-le sur les pièces concernées.")
    ),
    sec('mesurer', "Étape 3 : comment chronométrer, et combien de cycles faut-il ?",
      p("Chronométrez chaque élément sur une série de cycles. En chronométrage continu, vous relevez le chronomètre à chaque point de repère et faites les soustractions ensuite. C'est plus précis que de remettre le chronomètre à zéro à chaque élément, car aucun temps ne se perd entre deux éléments."),
      p("Le nombre de cycles dépend de la dispersion des temps. En règle pratique :"),
      ul(
        "Cycles très courts et répétitifs (moins de 10 secondes) : 30 à 50 cycles.",
        "Cycles d'une demi-minute à quelques minutes : 15 à 25 cycles.",
        "Cycles longs : au moins 5 à 10, en vérifiant la dispersion."
      ),
      p("Le meilleur contrôle est statistique : calculez la moyenne et la dispersion de chaque élément. Une forte dispersion signifie le plus souvent que la méthode n'est pas encore stable. Cherchez-en la cause avant de mesurer davantage."),
      box('formula', "Combien de cycles ? (confiance d'environ 95 %, précision de ±5 %)",
        "n = ( 40 × √( N × Σx² − (Σx)² ) ÷ Σx )²",
        "N = nombre de cycles déjà mesurés, x = chaque temps observé de l'élément.",
        "Si n est supérieur à N, chronométrez davantage de cycles."
      ),
      p("Notez les cycles anormaux, par exemple une pièce tombée ou la question d'un collègue, mais excluez-les de la moyenne et écrivez pourquoi.")
    ),
    sec('allure', "Étape 4 : qu'est-ce que le jugement d'allure, et comment l'appliquer ?",
      p("Le chronomètre montre la vitesse à laquelle cet opérateur a travaillé aujourd'hui. Le temps standard doit décrire une allure normale qu'un opérateur formé peut tenir toute la journée. Le jugement d'allure comble cet écart : pendant le chronométrage, vous évaluez l'allure par rapport à une allure normale de 100."),
      ul(
        "100 : allure normale, régulière et tenable toute la journée.",
        "Au-dessus de 100, par exemple 110 : plus rapide que la normale, le temps observé est donc trop court.",
        "En dessous de 100, par exemple 90 : plus lent que la normale, le temps observé est donc trop long."
      ),
      p("Temps normal = temps observé × allure ÷ 100. Juger l'allure est une compétence qui s'entraîne. Exercez-vous avec des films de référence et comparez vos jugements avec ceux de vos collègues jusqu'à vous accorder à environ 5 points près. Jugez par élément ou par série de cycles, pas une seule fois pour toute la journée.")
    ),
    sec('majorations', "Étape 5 : quelles majorations ajouter ?",
      p("Personne ne travaille 100 % du temps. Les majorations ajoutent le temps dont une personne a besoin pour :"),
      ul(
        "Les besoins personnels, comme boire et aller aux toilettes.",
        "La récupération de la fatigue, selon la charge physique, la charge mentale et l'environnement (chaleur, bruit, travail debout toute la journée).",
        "De petites interruptions inévitables qui font partie du travail."
      ),
      p("Les majorations s'expriment en pourcentage du temps normal. En assemblage, le total se situe souvent entre 8 et 20 %, mais fixez-le tâche par tâche selon la charge réelle plutôt qu'un seul chiffre pour toute l'usine, et notez comment vous y êtes arrivé."),
      box('formula', "La formule du temps standard",
        "Temps normal = temps observé × allure ÷ 100",
        "Temps standard = temps normal × (1 + majoration %)",
        "Illustration en chiffres ronds : 4,00 s observées, allure 95, majoration 12 % donnent 4,00 × 0,95 × 1,12 = 4,26 s."
      )
    ),
    sec('exemple', "Exemple chiffré : où passent les secondes sur une ligne de lampes de vélo ?",
      p("P41 utilise cet exemple dans ses films sur le logiciel Time Study. Une commande de 48 000 lampes de vélo doit être produite en 20 jours ouvrés par 7 personnes sur une seule ligne. Sur le papier, cela passe. Dans l'atelier, les lampes s'accumulent devant l'emballage pendant que quelqu'un, plus loin, attend du travail."),
      p("L'étude des temps découpe chaque tâche en éléments avec leur temps standard. Plier une boîte à plat prend par exemple 3,78 secondes. En additionnant tous les éléments de l'emballage, on arrive à près de 11 secondes par lampe. Une ligne ne peut pas aller plus vite que son poste le plus lent : toute la ligne tourne donc à 11,3 secondes par lampe."),
      box('example', "Les chiffres",
        "Hypothèse : une équipe de 8 heures, moins 45 minutes de pauses et 75 minutes pour le démarrage, le nettoyage et les réunions, laisse 6 heures (21 600 s) de production par jour.",
        "Demande : 48 000 lampes ÷ 20 jours = 2 400 lampes par jour, soit un takt time de 21 600 ÷ 2 400 = 9,0 s par lampe.",
        "Rythme de la ligne avant : 11,3 s par lampe, soit 21 600 ÷ 11,3 ≈ 1 910 lampes par jour. La commande prend environ 25 jours au lieu de 20.",
        "Rythme après équilibrage : 7,2 s par lampe, soit 3 000 lampes par jour. La commande est terminée en 16 jours environ, avec les mêmes 7 personnes."
      ),
      p("Sans étude des temps, la réaction habituelle est de faire des heures supplémentaires ou d'ajouter une personne. Avec elle, la cause apparaît en secondes : un poste porte trop de travail. Comment y remédier, c'est l'objet du ", a("guide sur l'équilibrage de ligne", P.gLine), ". Pourquoi 9,0 s et 11,3 s ne sont pas la même chose, c'est expliqué dans ", a("takt time, temps de cycle et lead time", P.gTakt), ".")
    ),
    sec('erreurs', "Les erreurs fréquentes en étude des temps",
      ul(
        "Chronométrer avant que la méthode soit fixée. Vous mesurez alors le désordre, pas la tâche.",
        "Chronométrer seulement l'opérateur le plus rapide ou le plus lent, sans jugement d'allure.",
        "Trop peu de cycles, si bien qu'un cycle chanceux ou malchanceux fausse le résultat.",
        "Oublier le travail irrégulier : changements de bobine, approvisionnement, contrôle toutes les 50 pièces.",
        "Un seul pourcentage de majoration pour toutes les tâches de l'usine, du port de charges lourdes à l'assemblage léger.",
        "Une étude dans un tableur que personne ne met à jour. Quand la méthode change, le temps standard doit changer aussi.",
        "Tenir l'opérateur à l'écart. Un temps que l'atelier n'accepte pas ne sera pas utilisé."
      )
    ),
    sec('suite', "Du temps standard aux décisions",
      p("Un temps standard est un point de départ. Avec lui, vous calculez le nombre de personnes nécessaires, équilibrez la ligne, établissez le prix de revient unitaire et rédigez des instructions de travail dans le bon ordre. Dans le ", a("logiciel Time Study", P.timeStudy), " de P41, tout cela provient d'un même jeu de données : si vous modifiez un élément, l'équilibrage, le prix de revient et les instructions suivent."),
      p("Faites le calcul pour votre propre ligne avec le ", a("calculateur de takt time", P.taktCalc), ", ou apprenez la méthode en pratique dans le cours P41 Academy ", a("Time Study", P.courseTime), " (en anglais). Vous préférez réaliser la première étude avec quelqu'un qui l'a déjà souvent fait ? P41 le fait en atelier depuis 1995, dans plus de 100 entreprises. Voyez notre offre de ", a("conseil", P.consultancy), " ou ", a("contactez P41", P.contact), ".")
    )
  ],
  faq: [
    { q: "Quelle est la différence entre une étude des temps et les observations instantanées ?", a: "Une étude des temps chronomètre une tâche en continu sur un certain nombre de cycles pour fixer son temps standard. Les observations instantanées consistent à faire, sur une période plus longue, de nombreuses observations brèves et aléatoires pour savoir quelle part du temps va à chaque activité. Utilisez l'étude des temps pour le travail répétitif et les observations instantanées pour les tâches longues ou irrégulières." },
    { q: "Combien de cycles faut-il chronométrer ?", a: "Cela dépend de la durée du cycle et de la dispersion. En règle pratique : 30 à 50 cycles pour les tâches très courtes de moins de 10 secondes, 15 à 25 pour des cycles d'une demi-minute à quelques minutes, et au moins 5 à 10 pour les cycles longs. Vérifiez la dispersion statistiquement et mesurez davantage si elle est forte." },
    { q: "Que signifie une allure de 100 ?", a: "Une allure de 100 est un rythme normal qu'un opérateur formé peut tenir toute une journée sans fatigue excessive. Au-dessus de 100, l'opérateur travaille plus vite que la normale, en dessous plus lentement. Le temps normal est le temps observé multiplié par l'allure et divisé par 100." },
    { q: "Quelle doit être l'importance des majorations ?", a: "Elles dépendent de la charge physique, de la charge mentale et de l'environnement de chaque tâche. En assemblage, le total se situe souvent entre 8 et 20 pour cent du temps normal. Fixez-les tâche par tâche et notez comment vous êtes arrivé au chiffre." },
    { q: "Peut-on établir un temps standard sans chronomètre ?", a: "Oui. Si vous disposez de temps standard pour les éléments récurrents issus de vos propres études, vous pouvez reconstituer le temps d'une nouvelle tâche à partir de ces éléments, avant même que la ligne existe. Un logiciel comme P41 Time Study conserve ces éléments dans une seule base de données, pour que la même action ait partout le même temps." },
    { q: "Une étude des temps juge-t-elle l'opérateur ?", a: "Non. Elle mesure une méthode à une allure normale. C'est pourquoi vous jugez l'allure et ajoutez des majorations, et pourquoi vous expliquez l'étude à l'opérateur au préalable et partagez les résultats ensuite." }
  ],
  related: [
    { icon: 'timer', label: "Calculateur", title: "Calculateur de takt time", text: "Du temps disponible et de la demande au takt time et à l'objectif journalier.", href: P.taktCalc },
    { icon: 'school', label: "Cours P41 Academy (en anglais)", title: "Time Study", text: "Apprendre à chronométrer, juger l'allure et fixer les majorations.", href: P.courseTime },
    { icon: 'handshake', label: "Conseil", title: "Une première étude sur votre ligne", text: "P41 réalise l'étude avec votre équipe et vous laisse la méthode.", href: P.consultancy }
  ],
  cta: { title: "Vous voulez savoir où passent les secondes sur votre ligne ?", text: "Parlez-nous de votre ligne et de votre question. P41 l'a fait dans plus de 100 entreprises depuis 1995." }
};

const LINE_BALANCING_FR: Guide = {
  slug: 'line-balancing',
  icon: 'stacked_bar_chart',
  kicker: "Guide · Équilibrage de ligne",
  title: "L'équilibrage de ligne avec un diagramme Yamazumi",
  summary: "Représentez le travail de chaque poste face à la ligne de takt, trouvez le goulot et déplacez le travail jusqu'à ce que chaque barre passe. Avec les formules de perte d'équilibrage et un exemple chiffré.",
  answer: "L'équilibrage de ligne répartit le travail entre les postes d'une ligne pour que chaque poste demande à peu près le même temps, juste sous le takt time. Un diagramme Yamazumi le montre d'un coup d'œil : une barre empilée par poste ou par opérateur et une ligne horizontale de takt. Les barres au-dessus de la ligne sont vos goulots ; vous déplacez des tâches des barres les plus hautes vers les plus basses jusqu'à ce que tout passe.",
  readMinutes: 9,
  sections: [
    sec('quoi', "Qu'est-ce que l'équilibrage de ligne, et pourquoi est-il important ?",
      p("Sur une ligne, chaque pièce passe par chaque poste. La ligne ne peut donc jamais aller plus vite que son poste le plus lent. Si un poste demande 11 secondes et les autres 6, ces derniers attendent 5 secondes par pièce, et cette attente, vous la payez. L'équilibrage de ligne redistribue le travail pour réduire l'attente et permettre à la ligne de suivre la demande."),
      p("Deux chiffres le pilotent : le takt time, qui indique à quel intervalle la demande exige une pièce finie, et le contenu de travail, la somme des temps standard de toutes les tâches. Le premier découle de votre demande et de votre temps de travail, le second d'une étude des temps (voir ", a("réaliser une étude des temps", P.gTime), ").")
    ),
    sec('yamazumi', "Qu'est-ce qu'un diagramme Yamazumi ?",
      p("Yamazumi signifie « empilé » en japonais. Le diagramme est un histogramme empilé avec :"),
      ul(
        "Une barre par poste, ou par opérateur quand plusieurs personnes partagent un poste.",
        "Chaque barre composée des tâches de ce poste, empilées les unes sur les autres, chacune avec son temps standard.",
        "Une ligne horizontale au niveau du takt time, souvent avec une seconde ligne juste en dessous pour le temps de cycle visé.",
        "Des couleurs pour le travail à valeur ajoutée, le travail nécessaire sans valeur ajoutée (déplacements, approvisionnement) et le gaspillage, pour voir non seulement combien de travail porte un poste, mais aussi de quelle nature."
      ),
      p("Sa force est d'être visuel. N'importe qui dans l'atelier voit en quelques secondes quel poste est surchargé et lequel attend. C'est donc une bonne base de discussion avec l'équipe, et pas seulement un rapport pour le bureau.")
    ),
    sec('etapes', "Comment équilibrer une ligne, étape par étape ?",
      h3("1. Calculez le takt time"),
      p("Takt time = temps net de production disponible ÷ demande sur cette période. Utilisez le temps net : l'équipe moins les pauses et les arrêts planifiés. Le ", a("calculateur de takt time", P.taktCalc), " le fait pour vous."),
      h3("2. Listez chaque tâche avec son temps standard et ses contraintes d'antériorité"),
      p("Notez pour chaque tâche son temps standard et les tâches qui doivent être terminées avant qu'elle puisse commencer. Vous ne pouvez pas monter la lentille avant le support de pile. Ces règles d'antériorité limitent ensuite les déplacements possibles."),
      h3("3. Calculez le nombre minimal d'opérateurs"),
      p("Nombre minimal d'opérateurs = contenu de travail total ÷ takt time, arrondi à l'entier supérieur. C'est une borne théorique. Une ligne réelle en demande généralement un peu plus, car les tâches ne se découpent pas à volonté."),
      h3("4. Représentez la situation actuelle"),
      p("Construisez le Yamazumi de la ligne telle qu'elle tourne aujourd'hui et tracez la ligne de takt. La barre qui dépasse le plus est votre goulot d'étranglement et fixe le temps de cycle de toute la ligne."),
      h3("5. Déplacez le travail"),
      p("Transférez des tâches du poste surchargé vers des postes qui ont de la marge, en respectant les contraintes d'antériorité. Si une tâche ne trouve sa place nulle part :"),
      ul(
        "Supprimez d'abord le gaspillage au goulot : déplacements, recherches, double manipulation d'une pièce.",
        "Déplacez la tâche vers un poste voisin qui a de la marge.",
        "Placez un second opérateur au goulot et partagez ses tâches entre les deux.",
        "Modifiez la méthode ou l'implantation pour que la tâche se déplace plus facilement."
      ),
      h3("6. Vérifiez le résultat et recommencez"),
      p("Vérifiez que chaque barre est sous la ligne de takt, calculez la perte d'équilibrage et passez le nouvel équilibrage en revue avec les opérateurs avant de modifier la ligne. Ce sont eux qui savent quelles tâches peuvent vraiment bouger."),
      box('formula', "Les formules",
        "Takt time = temps net disponible ÷ demande",
        "Temps de cycle de la ligne = temps du poste (ou de l'opérateur) le plus lent",
        "Nombre minimal d'opérateurs = contenu de travail total ÷ takt time, arrondi à l'entier supérieur",
        "Perte d'équilibrage % = (opérateurs × temps de cycle − contenu de travail total) ÷ (opérateurs × temps de cycle) × 100"
      )
    ),
    sec('exemple', "Exemple chiffré : de 11,3 à 7,2 secondes par lampe",
      p("L'exemple des films de P41 sur le logiciel Time Study : 48 000 lampes de vélo en 20 jours ouvrés, avec 7 personnes sur la ligne. Supposons 6 heures de production nette par jour (une équipe de 8 heures moins les pauses, le démarrage, le nettoyage et les réunions). La demande est alors de 2 400 lampes par jour et le takt time de 9,0 secondes."),
      p("Le Yamazumi de la ligne d'origine montre une barre bien au-dessus des autres : l'emballage, à près de 11 secondes par lampe. La ligne tourne à 11,3 secondes par lampe. Les lampes s'accumulent devant l'emballage, la personne en fin de ligne attend du travail et près de la moitié du temps payé part en attente. À ce rythme, la commande prend 25 jours au lieu de 20."),
      p("La solution tient en trois mouvements :"),
      ol(
        "Les tâches de suremballage passent à l'emballage, pour regrouper le travail lié. Un instant, l'emballage est encore plus chargé.",
        "La personne qui attendait en fin de ligne rejoint l'emballage. L'emballage compte désormais deux opérateurs.",
        "Une tâche passe d'un opérateur d'emballage à l'autre jusqu'à ce que les deux terminent en même temps."
      ),
      p("Résultat : chaque barre est sous la ligne de takt. La ligne tourne à 7,2 secondes par lampe, la production journalière augmente de plus de moitié (d'environ 1 910 à 3 000 lampes) et la commande est livrée en 16 jours environ au lieu de 25. Les mêmes sept personnes, les mêmes tâches. La septième personne n'a jamais été le problème : elle n'était simplement pas au bon endroit."),
      box('example', "La perte d'équilibrage, avant et après",
        "Hypothèse pour cette illustration : un contenu de travail total d'environ 40 secondes par lampe.",
        "Avant : 7 × 11,3 = 79,1 secondes-personne payées par lampe. Perte = (79,1 − 40) ÷ 79,1 ≈ 49 %.",
        "Après : 7 × 7,2 = 50,4 secondes-personne payées par lampe. Perte = (50,4 − 40) ÷ 50,4 ≈ 21 %.",
        "Minimum théorique : 40 ÷ 9,0 = 4,4, soit 5 opérateurs au takt time. La perte restante montre où se trouve la prochaine piste d'amélioration."
      ),
      p("La perte d'équilibrage n'est pas qu'un pourcentage : c'est de l'attente payée, qui se retrouve dans votre prix de revient unitaire. Saisissez vos propres chiffres dans le ", a("calculateur d'équilibrage de ligne", P.lineCalc), " et le ", a("calculateur de prix de revient", P.costCalc), ".")
    ),
    sec('erreurs', "Les erreurs fréquentes en équilibrage de ligne",
      ul(
        "Équilibrer sur des temps estimés plutôt que sur des temps standard mesurés.",
        "Ignorer les contraintes d'antériorité, si bien que le nouvel équilibrage est irréalisable.",
        "Équilibrer par rapport au temps de cycle que vous avez, au lieu du takt time qu'impose la demande.",
        "Charger chaque poste à exactement 100 % du takt time. Gardez une marge pour la variabilité, souvent de 5 à 15 %.",
        "Laisser les déplacements et la manutention hors des barres. Ils prennent du temps, ils ont donc leur place dans le diagramme.",
        "Modifier la ligne sans les opérateurs qui y travaillent.",
        "Équilibrer une fois pour toutes, alors que les volumes et le mix produit continuent d'évoluer."
      )
    ),
    sec('outils', "Tableur ou logiciel ?",
      p("Pour une poignée de postes, un tableur suffit pour tracer un Yamazumi. Cela se complique avec des variantes de produit, plusieurs opérateurs sur un poste, ou si vous voulez voir tout de suite l'effet sur le coût. Dans le ", a("logiciel Time Study", P.timeStudy), " de P41, chaque barre est un poste et la ligne pointillée le takt. Quand vous déplacez une activité vers un autre poste, le diagramme, la perte d'équilibrage et le prix de revient unitaire sont recalculés, et une vue Gantt montre pour chaque opérateur qui attend qui."),
      p("Exercez-vous avec le cours P41 Academy ", a("Yamazumi: reducing balance losses", P.courseYamazumi), " (en anglais), ou équilibrez votre propre ligne avec P41 dans le cadre d'une mission de ", a("conseil", P.consultancy), ". Une question sur votre ligne ? ", a("Contactez P41", P.contact), ".")
    )
  ],
  faq: [
    { q: "Que signifie Yamazumi ?", a: "Yamazumi signifie « empilé » en japonais. Un diagramme Yamazumi empile les tâches de chaque poste ou opérateur dans une seule barre, pour comparer d'un coup d'œil la charge de chaque poste au takt time." },
    { q: "Qu'est-ce qu'une bonne perte d'équilibrage ?", a: "Il n'existe pas de norme unique, mais sur une ligne d'assemblage manuelle, une perte d'équilibrage inférieure à environ 10 à 15 pour cent est bonne, et au-delà de 30 pour cent il y a généralement beaucoup à gagner. Plus elle est basse, mieux c'est, tant que chaque poste garde un peu de marge pour la variabilité." },
    { q: "Quelle est la différence entre le takt time et l'équilibrage de ligne ?", a: "Le takt time est l'objectif : le rythme qu'impose la demande. L'équilibrage de ligne est le travail que vous faites pour l'atteindre, en répartissant les tâches entre les postes pour qu'aucun poste ne soit plus lent que le takt time et que le moins de temps possible se perde en attente." },
    { q: "Peut-on équilibrer une ligne avec moins de personnes ?", a: "Souvent, oui. Divisez le contenu de travail total par le takt time et arrondissez à l'entier supérieur pour obtenir le nombre minimal théorique d'opérateurs. S'il est inférieur à votre effectif actuel, un meilleur équilibrage peut libérer des personnes pour d'autres tâches, à condition que les tâches se répartissent de cette façon." },
    { q: "À quelle fréquence faut-il rééquilibrer une ligne ?", a: "Chaque fois que la demande, le mix produit ou la méthode change sensiblement, et au moins chaque fois que le takt time change. Une ligne équilibrée pour les volumes de l'an dernier l'est rarement pour ceux de cette année." }
  ],
  related: [
    { icon: 'stacked_bar_chart', label: "Calculateur", title: "Calculateur d'équilibrage de ligne", text: "Temps de cycle, nombre minimal d'opérateurs et perte d'équilibrage de votre ligne.", href: P.lineCalc },
    { icon: 'school', label: "Cours P41 Academy (en anglais)", title: "Yamazumi: reducing balance losses", text: "Construire et améliorer un diagramme Yamazumi pas à pas.", href: P.courseYamazumi },
    { icon: 'handshake', label: "Conseil", title: "Équilibrer votre propre ligne", text: "P41 équilibre la ligne avec votre équipe, de l'étude des temps à la nouvelle implantation.", href: P.consultancy }
  ],
  cta: { title: "Un seul poste impose-t-il le rythme de toute votre ligne ?", text: "Montrez-nous votre ligne. P41 équilibre des lignes depuis 1995 et a accompagné plus de 100 entreprises." }
};

const TAKT_FR: Guide = {
  slug: 'takt-cycle-lead-time',
  icon: 'schedule',
  kicker: "Guide · Takt time",
  title: "Takt time, temps de cycle et lead time : les différences",
  summary: "Trois temps souvent confondus. Ce que chacun mesure, comment le calculer et comment ils s'articulent sur une même ligne d'exemple.",
  answer: "Le takt time est le rythme qu'impose la demande : temps net disponible divisé par la demande client. Le temps de cycle est le rythme que votre processus atteint réellement, fixé par son poste le plus lent. Le lead time (délai de traversée) est le temps qu'une commande ou une pièce met du début à la livraison. Votre temps de cycle doit rester égal ou inférieur au takt time ; le lead time, c'est ce que votre client ressent.",
  readMinutes: 8,
  sections: [
    sec('apercu', "Quelle est la différence, en un tableau ?",
      table("Takt time, temps de cycle et lead time comparés",
        ['', 'Takt time', 'Temps de cycle', 'Lead time'],
        [
          ["Question à laquelle il répond", "À quel intervalle devons-nous finir une pièce ?", "À quel intervalle finissons-nous une pièce ?", "Combien de temps prend une commande ?"],
          ["Fixé par", "La demande client et le temps de travail", "Le processus, surtout son poste le plus lent", "Toutes les étapes, attentes et files comprises"],
          ["Formule", "Temps net disponible ÷ demande", "Temps du poste le plus lent", "En-cours ÷ débit"],
          ["Dans l'exemple", "9,0 s par lampe", "11,3 s, 7,2 s après équilibrage", "25 jours, environ 16 après équilibrage"]
        ]
      ),
      p("L'exemple est la ligne de lampes de vélo des films de P41, que l'on retrouve dans tous les guides P41 : 48 000 lampes, 20 jours ouvrés, 7 personnes sur la ligne. Le calcul suit ci-dessous.")
    ),
    sec('takt', "Qu'est-ce que le takt time, et comment le calculer ?",
      p("Takt vient du mot allemand pour la mesure ou la cadence. C'est le rythme que fixe le client : toutes les tant de secondes, une pièce finie doit sortir de la ligne pour livrer à temps. Le takt time ne se mesure pas au chronomètre. C'est un objectif que l'on calcule."),
      box('formula', "Formule du takt time",
        "Takt time = temps net de production disponible ÷ demande client sur la période",
        "Temps net disponible = temps d'équipe − pauses − arrêts planifiés (démarrage, nettoyage, réunions)"
      ),
      p("Ne déduisez pas les arrêts non planifiés comme les pannes. Ce sont des pertes que vous voulez voir, pas cacher dans le takt time."),
      box('example', "Le takt time des lampes de vélo",
        "Hypothèse : une équipe de 8 heures (480 min) − 45 min de pauses − 75 min de démarrage, nettoyage et réunions = 360 min = 21 600 s par jour.",
        "Demande : 48 000 lampes ÷ 20 jours ouvrés = 2 400 lampes par jour.",
        "Takt time = 21 600 s ÷ 2 400 = 9,0 s par lampe."
      ),
      p("Le takt time change dès que la demande ou le temps de travail change. Ajoutez une seconde équipe et il double ; décrochez une commande supplémentaire sur la même période et il diminue. Vérifiez vos propres chiffres avec le ", a("calculateur de takt time", P.taktCalc), ".")
    ),
    sec('cycle', "Qu'est-ce que le temps de cycle ?",
      p("Le temps de cycle est l'intervalle entre deux pièces finies qui sortent d'un processus. Pour un poste, c'est le temps dont ce poste a besoin par pièce. Sur une ligne, le temps de cycle de la ligne entière est égal au temps du poste le plus lent : le goulot d'étranglement."),
      p("Le terme est employé de façon assez libre. Certains désignent par là le temps dont un opérateur a besoin pour un tour de ses tâches ; certains logiciels appellent « takt » le rythme réel de la ligne. L'essentiel est de comparer le rythme que vous atteignez au rythme qu'impose la demande."),
      p("Dans l'exemple, l'emballage demande près de 11 secondes par lampe et la ligne tourne à 11,3 secondes. C'est au-dessus du takt time de 9,0 secondes : la ligne produit environ 1 910 lampes par jour alors qu'il en faut 2 400. Après équilibrage, elle tourne à 7,2 secondes par lampe : 3 000 lampes par jour, nettement sous le takt. Comment cet équilibrage a été obtenu est décrit dans le ", a("guide sur l'équilibrage de ligne", P.gLine), " ; les secondes elles-mêmes viennent d'une ", a("étude des temps", P.gTime), "."),
      box('tip', "La règle",
        "Temps de cycle ≤ takt time. Si le temps de cycle est supérieur, vous ratez la date de livraison ou il faut des heures supplémentaires.",
        "S'il est très inférieur, vous avez plus de capacité que de demande : planifiez d'autres travaux, ou faites tourner la ligne avec moins de personnes."
      )
    ),
    sec('lead', "Qu'est-ce que le lead time, et pourquoi est-il bien plus long que le travail lui-même ?",
      p("Le lead time, ou délai de traversée, est le temps écoulé du début à la fin : de la commande à la livraison, ou de l'entrée de la matière sur la ligne jusqu'à la sortie de la pièce. Il comprend le temps de transformation, mais aussi chaque minute qu'une pièce passe à attendre dans une file, en transport ou en stock."),
      p("C'est pourquoi le lead time est en général bien plus long que le contenu de travail. Une lampe peut demander nettement moins d'une minute de travail et rester pourtant des heures dans la pile devant l'emballage. La loi de Little relie les trois : plus il y a d'en-cours, plus le lead time s'allonge à débit égal."),
      box('formula', "Lead time",
        "Lead time = en-cours ÷ débit (loi de Little)",
        "Lead time d'une commande ≈ quantité × temps de cycle de la ligne ÷ temps net de production par jour",
        "Avant : 48 000 × 11,3 ÷ 21 600 ≈ 25 jours. Après équilibrage : 48 000 × 7,2 ÷ 21 600 = 16 jours."
      ),
      p("Pour voir le lead time sur l'ensemble d'un flux, de la réception à l'expédition, cartographiez la chaîne de valeur. Le cours P41 Academy ", a("Lean thinking: introduction to value stream mapping", P.courseVsm), " (en anglais) montre comment.")
    ),
    sec('ensemble', "Comment takt time, temps de cycle et lead time s'articulent-ils ?",
      ol(
        "Commencez par le takt time. C'est l'objectif, et il découle de la demande.",
        "Mesurez le temps de cycle de chaque poste par une étude des temps et comparez-le au takt time, par exemple dans un diagramme Yamazumi.",
        "Équilibrez la ligne pour que le poste le plus lent passe sous le takt time.",
        "Réduisez les en-cours et les attentes pour raccourcir le lead time."
      ),
      p("Dans l'exemple, une seule intervention, le rééquilibrage de l'emballage, a fait passer le temps de cycle de 11,3 à 7,2 secondes et le lead time de la commande de 25 à environ 16 jours, avec les mêmes 7 personnes. Le takt time est resté à 9,0 secondes, car la demande n'a pas changé.")
    ),
    sec('erreurs', "Les erreurs fréquentes",
      ul(
        "Tout appeler « temps de cycle », si bien que personne ne sait s'il s'agit de l'objectif ou de la réalité.",
        "Calculer le takt time sur le temps d'équipe brut au lieu du temps net disponible.",
        "Déduire les pannes du temps disponible, ce qui cache justement les pertes à traiter.",
        "Fixer le takt time d'après la capacité (« nous pouvons en faire 3 000 par jour ») au lieu de la demande.",
        "Regarder le temps moyen par poste au lieu du poste le plus lent.",
        "Confondre lead time et temps de transformation, en ignorant les files d'attente.",
        "Oublier le mix produit : avec des variantes, calculez le takt sur la demande totale et vérifiez le contenu de travail de chaque variante."
      )
    ),
    sec('suite', "Les prochaines étapes",
      p("Calculez votre propre takt time avec le ", a("calculateur de takt time", P.taktCalc), " et vérifiez vos postes avec le ", a("calculateur d'équilibrage de ligne", P.lineCalc), ". Dans le ", a("logiciel Time Study", P.timeStudy), " de P41, takt, temps par poste, perte d'équilibrage et prix de revient unitaire proviennent de la même étude. Pour un accompagnement sur votre ligne, voyez notre offre de ", a("conseil", P.consultancy), " ou ", a("contactez P41", P.contact), ".")
    )
  ],
  faq: [
    { q: "Le takt time est-il la même chose que le temps de cycle ?", a: "Non. Le takt time est le rythme qu'impose la demande, calculé comme le temps net disponible divisé par la demande. Le temps de cycle est le rythme que votre processus atteint réellement, fixé par son poste le plus lent. Le temps de cycle doit être égal ou inférieur au takt time." },
    { q: "Comment calculer le takt time ?", a: "Divisez le temps net de production disponible par la demande client sur la même période. Par exemple : 21 600 secondes de production par jour et une demande de 2 400 pièces par jour donnent un takt time de 9,0 secondes." },
    { q: "Faut-il inclure les pauses dans le takt time ?", a: "Non. Déduisez les pauses et les arrêts planifiés, comme le démarrage, le nettoyage et les réunions, du temps d'équipe. Ne déduisez pas les pannes non planifiées, car ce sont des pertes que vous voulez garder visibles." },
    { q: "Que se passe-t-il si le temps de cycle dépasse le takt time ?", a: "La ligne ne peut pas suivre la demande. Vous prenez du retard chaque jour et il faut des heures supplémentaires, du personnel en plus ou une date de livraison plus tardive, à moins de rééquilibrer la ligne ou de retirer du travail au goulot." },
    { q: "Pourquoi le lead time est-il tellement plus long que le temps de transformation ?", a: "Parce que le lead time compte aussi toutes les attentes : dans les files devant les postes, en transport et en stock. Plus il y a d'en-cours, plus le lead time est long à débit égal." }
  ],
  related: [
    { icon: 'timer', label: "Calculateur", title: "Calculateur de takt time", text: "Votre takt time et votre objectif journalier à partir de l'équipe, des pauses et de la demande.", href: P.taktCalc },
    { icon: 'school', label: "Cours P41 Academy (en anglais)", title: "Lean thinking: introduction to value stream mapping", text: "Voir le lead time et les attentes sur l'ensemble du flux.", href: P.courseVsm },
    { icon: 'handshake', label: "Conseil", title: "Des délais plus courts dans votre atelier", text: "P41 mesure, équilibre et raccourcit le flux avec votre équipe.", href: P.consultancy }
  ],
  cta: { title: "Votre ligne suit-elle le takt ?", text: "Envoyez-nous votre demande et la description de votre ligne. P41 a accompagné plus de 100 entreprises depuis 1995." }
};

// =====================================================================
// DEUTSCH
// =====================================================================

const TIME_STUDY_DE: Guide = {
  slug: 'time-study',
  icon: 'timer',
  kicker: 'Leitfaden · Zeitstudie',
  title: 'Zeitstudie durchführen: Vorgabezeit ermitteln, Schritt für Schritt',
  summary: 'Vorbereiten, den Ablauf in Elemente gliedern, genug Zyklen aufnehmen, den Leistungsgrad beurteilen und Zuschläge addieren: die vollständige Methode für eine Vorgabezeit, die in der Fertigung akzeptiert wird.',
  answer: 'Mit einer Zeitstudie ermitteln Sie die Vorgabezeit einer Tätigkeit. Sie gliedern die Tätigkeit in Ablaufelemente, nehmen jedes Element über genügend Zyklen auf, korrigieren die gemessene Zeit um das Tempo des Mitarbeiters (Leistungsgrad) und addieren Zuschläge für Erholung und persönliche Bedürfnisse. Kurz: Vorgabezeit = Istzeit × Leistungsgrad ÷ 100 × (1 + Zuschlag).',
  readMinutes: 9,
  sections: [
    sec('was', 'Was ist eine Zeitstudie, und wofür brauchen Sie sie?',
      p('Eine Zeitstudie misst, wie lange ein eingearbeiteter Mitarbeiter bei normalem Tempo und festgelegter Methode für eine Tätigkeit braucht. Das Ergebnis ist die Vorgabezeit, oft auch Standardzeit genannt. Diese Zahl steckt hinter fast jeder Entscheidung in der Fertigung: wie viele Personen eine Linie braucht, ob Sie den Bedarf decken, was ein Stück kostet und ob ein Liefertermin realistisch ist.'),
      p('Es gibt mehrere Wege zu einer Vorgabezeit:'),
      ul(
        'Zeitaufnahme mit der Stoppuhr: Sie beobachten die Tätigkeit und messen sie direkt über eine Reihe von Zyklen. Um diese Methode geht es in diesem Leitfaden vor allem.',
        'Multimomentaufnahme (Work Sampling): viele kurze, zufällige Beobachtungen zeigen, welcher Anteil der Zeit auf welche Tätigkeit entfällt. Sinnvoll für lange oder unregelmäßige Arbeiten wie Instandhaltung oder Lager.',
        'Vorgabezeiten aus eigenen Studien: Wer wiederkehrende Elemente einmal gemessen hat (Karton nehmen, zwei Schrauben eindrehen), baut daraus die Zeit einer neuen Tätigkeit auf, noch bevor die Linie existiert.'
      ),
      p('Welchen Weg Sie auch wählen, die Logik bleibt gleich: eine feste Methode, eine gemessene oder aufgebaute Zeit, eine Korrektur für das Tempo und ein Zuschlag.')
    ),
    sec('vorbereiten', 'Schritt 1: Wie bereiten Sie eine Zeitstudie vor?',
      p('Die meisten Zeitstudien, die scheitern, scheitern vor der ersten Messung. Klären Sie deshalb zuerst diese Punkte:'),
      ol(
        'Wählen Sie die Tätigkeit und halten Sie fest, warum Sie sie untersuchen. „Wir brauchen die Stückkosten von Produkt X“ verlangt einen anderen Umfang als „die Verpackung hängt immer hinterher“.',
        'Legen Sie die Methode fest. Beschreiben Sie, wie die Tätigkeit ablaufen soll: Werkzeuge, Teile, Gestaltung des Arbeitsplatzes, Reihenfolge. Wer eine Methode misst, die sich täglich ändert, bekommt eine Zeit ohne Aussage.',
        'Wählen Sie einen erfahrenen, eingearbeiteten Mitarbeiter mit normalem Arbeitstempo. Nicht Ihren schnellsten Mitarbeiter und niemanden in seiner ersten Woche.',
        'Sprechen Sie vorab mit dem Mitarbeiter und dem Teamleiter. Erklären Sie, dass Sie die Methode messen, nicht die Person, und zeigen Sie die Ergebnisse danach. Eine Studie hinter dem Rücken der Betroffenen wird nie akzeptiert. Beziehen Sie, wo vorhanden, auch den Betriebsrat frühzeitig ein.',
        'Bereiten Sie Ihren Aufnahmebogen oder Ihre Software vor: die Liste der Elemente, eine Spalte pro Zyklus, ein Feld für den Leistungsgrad und Platz für Bemerkungen.'
      )
    ),
    sec('elemente', 'Schritt 2: Wie gliedern Sie eine Tätigkeit in Ablaufelemente?',
      p('Ein Ablaufelement ist ein abgegrenzter Teil der Tätigkeit mit einem Anfang und einem Ende, die man sehen oder hören kann: „flachen Karton nehmen“, „Laschen falten“, „Lampe in Karton legen“. Gute Elemente sind:'),
      ul(
        'Kurz genug, um zuverlässig gemessen zu werden, und lang genug, um sie abzulesen: in der Praxis etwa 2 bis 30 Sekunden.',
        'Durch einen klaren Messpunkt begrenzt, etwa den Moment, in dem die Hand ein Teil berührt oder der Karton auf dem Tisch aufsetzt.',
        'Nach Art getrennt. Handarbeit, Maschinenzeit und Wartezeit bekommen jeweils ein eigenes Element, weil Sie sie später unterschiedlich behandeln.',
        'Einheitlich benannt. Verwenden Sie überall dasselbe Verb und Objekt („Laschen falten“, nicht „Laschen“ in einer Studie und „Karton schließen“ in der nächsten), damit Sie Elemente später wiederfinden und wiederverwenden.'
      ),
      p('Erfassen Sie auch die Arbeit, die nicht in jedem Zyklus vorkommt: alle 200 Stück eine Rolle wechseln, jede Stunde eine Palette holen, alle 50 Stück eine Qualitätsprüfung. Messen Sie diese Anteile getrennt und verteilen Sie sie auf die zugehörigen Stücke.')
    ),
    sec('messen', 'Schritt 3: Wie führen Sie die Zeitaufnahme durch, und wie viele Zyklen brauchen Sie?',
      p('Nehmen Sie jedes Element über eine Reihe von Zyklen auf. Bei der Fortschrittszeitmessung lesen Sie die Uhr an jedem Messpunkt ab und rechnen die Differenzen danach aus. Das ist genauer als die Einzelzeitmessung mit Nullstellung pro Element, weil zwischen den Elementen keine Zeit verloren geht.'),
      p('Wie viele Zyklen Sie brauchen, hängt von der Streuung ab. Als Faustregel aus der Praxis:'),
      ul(
        'Sehr kurze, sich wiederholende Zyklen (unter 10 Sekunden): 30 bis 50 Zyklen.',
        'Zyklen von einer halben bis zu einigen Minuten: 15 bis 25 Zyklen.',
        'Lange Zyklen: mindestens 5 bis 10, und prüfen Sie die Streuung.'
      ),
      p('Besser ist die statistische Prüfung: Berechnen Sie für jedes Element Mittelwert und Streuung. Eine große Streuung heißt meistens, dass die Methode noch nicht stabil ist. Suchen Sie dann zuerst die Ursache, bevor Sie weiter messen.'),
      box('formula', 'Wie viele Zyklen? (etwa 95 % Vertrauen, ±5 % Genauigkeit)',
        'n = ( 40 × √( N × Σx² − (Σx)² ) ÷ Σx )²',
        'N = Zahl der bisher gemessenen Zyklen, x = jede gemessene Zeit des Elements.',
        'Ist n größer als N, nehmen Sie weitere Zyklen auf.'
      ),
      p('Notieren Sie Ausreißer, etwa ein heruntergefallenes Teil oder die Frage eines Kollegen, lassen Sie sie aber aus dem Mittelwert heraus und halten Sie den Grund fest.')
    ),
    sec('leistungsgrad', 'Schritt 4: Was ist der Leistungsgrad, und wie beurteilen Sie ihn?',
      p('Die Stoppuhr zeigt, wie schnell dieser Mitarbeiter heute gearbeitet hat. Die Vorgabezeit muss dagegen ein normales Tempo beschreiben, das ein eingearbeiteter Mitarbeiter eine ganze Schicht lang halten kann. Die Leistungsgradbeurteilung schließt diese Lücke: Während Sie messen, beurteilen Sie das Tempo im Vergleich zu einer Normalleistung von 100.'),
      ul(
        '100: Normalleistung, gleichmäßig und den ganzen Tag durchzuhalten.',
        'Über 100, zum Beispiel 110: schneller als normal, die gemessene Zeit ist also zu kurz.',
        'Unter 100, zum Beispiel 90: langsamer als normal, die gemessene Zeit ist also zu lang.'
      ),
      p('Normalzeit = Istzeit × Leistungsgrad ÷ 100. Beurteilen ist eine Fähigkeit, die man trainiert. Üben Sie mit Referenzfilmen und vergleichen Sie Ihre Urteile mit denen von Kollegen, bis Sie auf etwa 5 Punkte übereinstimmen. Beurteilen Sie pro Element oder pro Zyklusreihe, nicht einmal für den ganzen Tag.')
    ),
    sec('zuschlaege', 'Schritt 5: Welche Zuschläge addieren Sie?',
      p('Niemand arbeitet 100 % der Zeit. Zuschläge ergänzen die Zeit, die ein Mensch braucht für:'),
      ul(
        'Persönliche Bedürfnisse wie Trinken und Toilettengang.',
        'Erholung von Ermüdung, abhängig von körperlicher Belastung, geistiger Belastung und Umgebung (Hitze, Lärm, Arbeiten im Stehen).',
        'Kleine, unvermeidbare Unterbrechungen, die zur Tätigkeit gehören.'
      ),
      p('Zuschläge werden als Prozentsatz der Normalzeit angegeben. In der Montage liegt die Summe oft zwischen 8 und 20 %. Legen Sie sie aber pro Tätigkeit anhand der tatsächlichen Belastung fest, statt einen Wert für das ganze Werk zu nehmen, und dokumentieren Sie, wie Sie darauf kommen.'),
      box('formula', 'Die Formel für die Vorgabezeit',
        'Normalzeit = Istzeit × Leistungsgrad ÷ 100',
        'Vorgabezeit = Normalzeit × (1 + Zuschlag %)',
        'Beispiel mit runden Zahlen: Istzeit 4,00 s, Leistungsgrad 95, Zuschlag 12 % ergibt 4,00 × 0,95 × 1,12 = 4,26 s.'
      )
    ),
    sec('beispiel', 'Rechenbeispiel: Wo bleiben die Sekunden an einer Linie für Fahrradlampen?',
      p('P41 verwendet dieses Beispiel in seinen Filmen über die Software Time Study. Ein Auftrag über 48.000 Fahrradlampen soll in 20 Arbeitstagen von 7 Personen an einer Linie gefertigt werden. Auf dem Papier passt das. In der Halle stauen sich die Lampen vor der Verpackung, während weiter hinten jemand auf Arbeit wartet.'),
      p('Die Zeitstudie gliedert jede Tätigkeit in Elemente mit ihrer Vorgabezeit. Einen flachen Karton zu falten dauert zum Beispiel 3,78 Sekunden. Addiert man alle Elemente der Verpackung, braucht sie fast 11 Sekunden pro Lampe. Eine Linie kann nicht schneller sein als ihre langsamste Station, also läuft die ganze Linie mit 11,3 Sekunden pro Lampe.'),
      box('example', 'Die Zahlen',
        'Annahme: eine 8-Stunden-Schicht abzüglich 45 Minuten Pausen und 75 Minuten für Anlauf, Reinigung und Besprechungen ergibt 6 Stunden (21.600 s) Produktionszeit pro Tag.',
        'Bedarf: 48.000 Lampen ÷ 20 Tage = 2.400 Lampen pro Tag, also eine Taktzeit von 21.600 ÷ 2.400 = 9,0 s pro Lampe.',
        'Tempo der Linie vorher: 11,3 s pro Lampe, also 21.600 ÷ 11,3 ≈ 1.910 Lampen pro Tag. Der Auftrag dauert etwa 25 statt 20 Tage.',
        'Tempo nach der Austaktung: 7,2 s pro Lampe, also 3.000 Lampen pro Tag. Der Auftrag ist nach etwa 16 Tagen fertig, mit denselben 7 Personen.'
      ),
      p('Ohne Zeitstudie heißt die übliche Reaktion Überstunden oder eine zusätzliche Person. Mit Zeitstudie sehen Sie die Ursache in Sekunden: Eine Station trägt zu viel Arbeit. Wie Sie das lösen, steht im ', a('Leitfaden zur Austaktung', P.gLine), '. Warum 9,0 s und 11,3 s nicht dasselbe sind, erklärt ', a('Taktzeit vs. Zykluszeit vs. Durchlaufzeit', P.gTakt), '.')
    ),
    sec('fehler', 'Typische Fehler bei Zeitstudien',
      ul(
        'Messen, bevor die Methode feststeht. Dann messen Sie das Durcheinander, nicht die Tätigkeit.',
        'Nur den schnellsten oder den langsamsten Mitarbeiter messen, ohne den Leistungsgrad zu beurteilen.',
        'Zu wenige Zyklen, sodass ein zufällig guter oder schlechter Zyklus das Ergebnis bestimmt.',
        'Die unregelmäßige Arbeit vergessen: Rollenwechsel, Material holen, die Prüfung alle 50 Stück.',
        'Ein Zuschlagssatz für jede Tätigkeit im Werk, vom schweren Heben bis zur leichten Montage.',
        'Eine Studie in einer Tabelle, die niemand pflegt. Ändert sich die Methode, muss sich die Vorgabezeit mit ändern.',
        'Den Mitarbeiter außen vor lassen. Eine Zeit, die in der Fertigung nicht akzeptiert wird, wird nicht genutzt.'
      )
    ),
    sec('weiter', 'Von der Vorgabezeit zur Entscheidung',
      p('Eine Vorgabezeit ist ein Ausgangspunkt. Mit ihr berechnen Sie den Personalbedarf, takten die Linie aus, ermitteln die Kosten pro Stück und schreiben Arbeitsanweisungen in der richtigen Reihenfolge. In der ', a('Software Time Study', P.timeStudy), ' von P41 stammt das alles aus einem Datensatz: Ändern Sie ein Element, passen sich Austaktung, Stückkosten und Anweisungen mit an.'),
      p('Rechnen Sie es für Ihre eigene Linie mit dem ', a('Taktzeit-Rechner', P.taktCalc), ' nach, oder lernen Sie die Methode praktisch im P41-Academy-Kurs ', a('Time Study', P.courseTime), ' (auf Englisch). Möchten Sie die erste Studie lieber gemeinsam mit jemandem durchführen, der das schon oft gemacht hat? P41 macht das seit 1995 in der Fertigung, bei mehr als 100 Unternehmen. Sehen Sie sich die ', a('Beratung', P.consultancy), ' an oder ', a('kontaktieren Sie P41', P.contact), '.')
    )
  ],
  faq: [
    { q: 'Was ist der Unterschied zwischen Zeitstudie und Multimomentaufnahme?', a: 'Eine Zeitstudie misst eine Tätigkeit fortlaufend über eine Anzahl von Zyklen, um ihre Vorgabezeit zu ermitteln. Bei der Multimomentaufnahme machen Sie über einen längeren Zeitraum viele kurze, zufällige Beobachtungen, um zu sehen, welcher Anteil der Zeit auf welche Tätigkeit entfällt. Nutzen Sie die Zeitstudie für sich wiederholende Arbeit und die Multimomentaufnahme für lange oder unregelmäßige Tätigkeiten.' },
    { q: 'Wie viele Zyklen sollte ich aufnehmen?', a: 'Das hängt von der Zykluslänge und der Streuung ab. Als Faustregel: 30 bis 50 Zyklen für sehr kurze Tätigkeiten unter 10 Sekunden, 15 bis 25 für Zyklen von einer halben bis zu einigen Minuten und mindestens 5 bis 10 für lange Zyklen. Prüfen Sie die Streuung statistisch und messen Sie mehr, wenn sie groß ist.' },
    { q: 'Was bedeutet ein Leistungsgrad von 100?', a: 'Ein Leistungsgrad von 100 entspricht einem normalen Tempo, das ein eingearbeiteter Mitarbeiter eine ganze Schicht ohne zusätzliche Ermüdung halten kann. Über 100 arbeitet er schneller als normal, unter 100 langsamer. Die Normalzeit ist die Istzeit mal Leistungsgrad, geteilt durch 100.' },
    { q: 'Wie hoch sollten die Zuschläge sein?', a: 'Das hängt von der körperlichen Belastung, der geistigen Belastung und der Arbeitsumgebung jeder Tätigkeit ab. In der Montage liegt die Summe oft zwischen 8 und 20 Prozent der Normalzeit. Legen Sie sie pro Tätigkeit fest und dokumentieren Sie, wie Sie auf den Wert kommen.' },
    { q: 'Kann ich eine Vorgabezeit ohne Stoppuhr ermitteln?', a: 'Ja. Haben Sie aus eigenen Studien Vorgabezeiten für wiederkehrende Elemente, bauen Sie daraus die Zeit einer neuen Tätigkeit auf, auch bevor die Linie existiert. Software wie P41 Time Study hält diese Elemente in einer Datenbank, damit derselbe Handgriff überall dieselbe Zeit hat.' },
    { q: 'Bewertet eine Zeitstudie den Mitarbeiter?', a: 'Nein. Sie misst eine Methode bei normalem Tempo. Deshalb beurteilen Sie den Leistungsgrad und addieren Zuschläge, und deshalb erklären Sie die Studie vorab und teilen die Ergebnisse danach.' }
  ],
  related: [
    { icon: 'timer', label: 'Rechner', title: 'Taktzeit-Rechner', text: 'Von verfügbarer Zeit und Bedarf zu Taktzeit und Tagesziel.', href: P.taktCalc },
    { icon: 'school', label: 'P41-Academy-Kurs (auf Englisch)', title: 'Time Study', text: 'Zeitaufnahme, Leistungsgrad und Zuschläge in der Praxis lernen.', href: P.courseTime },
    { icon: 'handshake', label: 'Beratung', title: 'Eine erste Studie an Ihrer Linie', text: 'P41 führt die Studie mit Ihrem Team durch und lässt die Methode bei Ihnen.', href: P.consultancy }
  ],
  cta: { title: 'Möchten Sie wissen, wo an Ihrer Linie die Sekunden bleiben?', text: 'Erzählen Sie uns von Ihrer Linie und Ihrer Frage. P41 hat das seit 1995 bei mehr als 100 Unternehmen gemacht.' }
};

const LINE_BALANCING_DE: Guide = {
  slug: 'line-balancing',
  icon: 'stacked_bar_chart',
  kicker: 'Leitfaden · Austaktung',
  title: 'Austaktung mit dem Yamazumi-Diagramm',
  summary: 'Stellen Sie die Arbeit jeder Station der Taktlinie gegenüber, finden Sie den Engpass und verschieben Sie Arbeit, bis jeder Balken passt. Mit den Formeln für den Abstimmungsverlust und einem Rechenbeispiel.',
  answer: 'Bei der Austaktung, auch Linienabtaktung genannt, verteilen Sie die Arbeit so auf die Stationen einer Linie, dass jede Station etwa gleich lange braucht, knapp unter der Taktzeit. Ein Yamazumi-Diagramm zeigt das auf einen Blick: ein gestapelter Balken pro Station oder Mitarbeiter und eine waagerechte Taktlinie. Balken über der Linie sind Ihre Engpässe; Sie verschieben Arbeitsinhalte von den höchsten zu den niedrigsten Balken, bis alles passt.',
  readMinutes: 9,
  sections: [
    sec('was', 'Was ist Austaktung, und warum ist sie wichtig?',
      p('An einer Linie durchläuft jedes Stück jede Station. Die Linie kann also nie schneller sein als ihre langsamste Station. Braucht eine Station 11 Sekunden und die anderen 6, warten die anderen 5 Sekunden pro Stück, und dieses Warten bezahlen Sie. Die Austaktung verteilt die Arbeit neu, damit das Warten schrumpft und die Linie den Bedarf deckt.'),
      p('Zwei Zahlen steuern sie: die Taktzeit, also in welchem Abstand der Bedarf ein fertiges Stück verlangt, und der Arbeitsinhalt, die Summe der Vorgabezeiten aller Tätigkeiten. Die erste ergibt sich aus Bedarf und Arbeitszeit, der zweite aus einer Zeitstudie (siehe ', a('Zeitstudie durchführen', P.gTime), ').')
    ),
    sec('yamazumi', 'Was ist ein Yamazumi-Diagramm?',
      p('Yamazumi ist japanisch für „aufgestapelt“. Das Diagramm ist ein gestapeltes Balkendiagramm mit:'),
      ul(
        'Einem Balken pro Station, oder pro Mitarbeiter, wenn sich mehrere Personen eine Station teilen.',
        'Jedem Balken aufgebaut aus den Tätigkeiten dieser Station, übereinander gestapelt, jede mit ihrer Vorgabezeit.',
        'Einer waagerechten Linie bei der Taktzeit, oft mit einer zweiten Linie knapp darunter für die angestrebte Zykluszeit.',
        'Farben für wertschöpfende Arbeit, notwendige, aber nicht wertschöpfende Arbeit (Gehen, Holen) und Verschwendung. So sehen Sie nicht nur, wie viel Arbeit eine Station hat, sondern auch welche.'
      ),
      p('Seine Stärke ist das Bild. Jeder in der Fertigung sieht in Sekunden, welche Station überlastet ist und welche wartet. Damit ist das Diagramm eine gute Grundlage für das Gespräch mit dem Team und nicht nur ein Bericht fürs Büro.')
    ),
    sec('schritte', 'Wie takten Sie eine Linie aus, Schritt für Schritt?',
      h3('1. Taktzeit berechnen'),
      p('Taktzeit = netto verfügbare Produktionszeit ÷ Bedarf in dieser Zeit. Verwenden Sie die Nettozeit: die Schicht abzüglich Pausen und geplanter Stopps. Der ', a('Taktzeit-Rechner', P.taktCalc), ' übernimmt das für Sie.'),
      h3('2. Alle Tätigkeiten mit Vorgabezeit und Reihenfolge erfassen'),
      p('Notieren Sie für jede Tätigkeit ihre Vorgabezeit und welche Tätigkeiten vorher abgeschlossen sein müssen. Die Linse lässt sich nicht montieren, bevor der Batteriehalter sitzt. Diese Vorranggrenzen bestimmen später, welche Verschiebungen möglich sind.'),
      h3('3. Mindestzahl an Mitarbeitern berechnen'),
      p('Mindestzahl Mitarbeiter = gesamter Arbeitsinhalt ÷ Taktzeit, aufgerundet. Das ist eine theoretische Untergrenze. Reale Linien brauchen meist etwas mehr, weil sich Tätigkeiten nicht beliebig teilen lassen.'),
      h3('4. Ist-Zustand darstellen'),
      p('Erstellen Sie das Yamazumi der Linie, wie sie heute läuft, und zeichnen Sie die Taktlinie ein. Der Balken, der am weitesten herausragt, ist Ihr Engpass und bestimmt die Zykluszeit der gesamten Linie.'),
      h3('5. Arbeit verschieben'),
      p('Verlagern Sie Tätigkeiten von der überlasteten Station zu Stationen mit Luft, innerhalb der Vorranggrenzen. Passt eine Tätigkeit nirgends hinein?'),
      ul(
        'Beseitigen Sie zuerst Verschwendung am Engpass: Wege, Suchen, ein Teil doppelt in die Hand nehmen.',
        'Verlagern Sie die Tätigkeit an eine Nachbarstation, die noch Luft hat.',
        'Setzen Sie einen zweiten Mitarbeiter an den Engpass und teilen Sie die Tätigkeiten auf beide auf.',
        'Ändern Sie Methode oder Layout, damit sich die Tätigkeit leichter verlagern lässt.'
      ),
      h3('6. Ergebnis prüfen und wiederholen'),
      p('Prüfen Sie, ob jeder Balken unter der Taktlinie liegt, berechnen Sie den Abstimmungsverlust und gehen Sie die neue Austaktung mit den Mitarbeitern durch, bevor Sie die Linie umbauen. Sie wissen, welche Tätigkeiten sich wirklich verlagern lassen.'),
      box('formula', 'Die Formeln',
        'Taktzeit = netto verfügbare Zeit ÷ Bedarf',
        'Zykluszeit der Linie = Zeit der langsamsten Station (bzw. des langsamsten Mitarbeiters)',
        'Mindestzahl Mitarbeiter = gesamter Arbeitsinhalt ÷ Taktzeit, aufgerundet',
        'Abstimmungsverlust % = (Mitarbeiter × Zykluszeit − gesamter Arbeitsinhalt) ÷ (Mitarbeiter × Zykluszeit) × 100'
      )
    ),
    sec('beispiel', 'Rechenbeispiel: von 11,3 auf 7,2 Sekunden pro Lampe',
      p('Das Beispiel aus den Filmen von P41 über die Software Time Study: 48.000 Fahrradlampen in 20 Arbeitstagen, mit 7 Personen an der Linie. Nehmen wir 6 Stunden Nettoproduktionszeit pro Tag an (eine 8-Stunden-Schicht abzüglich Pausen, Anlauf, Reinigung und Besprechungen). Dann beträgt der Bedarf 2.400 Lampen pro Tag und die Taktzeit 9,0 Sekunden.'),
      p('Das Yamazumi der ursprünglichen Linie zeigt einen Balken weit über allen anderen: die Verpackung, mit fast 11 Sekunden pro Lampe. Die Linie läuft mit 11,3 Sekunden pro Lampe. Vor der Verpackung stauen sich die Lampen, die Person am Ende der Linie wartet auf Arbeit, und fast die Hälfte der bezahlten Zeit geht für Warten verloren. In diesem Tempo dauert der Auftrag 25 statt 20 Tage.'),
      p('Die Lösung braucht drei Züge:'),
      ol(
        'Die Umkarton-Tätigkeiten wandern zur Verpackung, damit zusammengehörige Arbeit zusammen liegt. Für einen Moment wird es dort noch schlimmer.',
        'Die Person, die am Ende der Linie gewartet hat, wechselt in die Verpackung. Die Verpackung hat jetzt zwei Mitarbeiter.',
        'Eine Tätigkeit wird vom einen zum anderen Mitarbeiter verschoben, bis beide gleichzeitig fertig sind.'
      ),
      p('Ergebnis: Jeder Balken liegt unter der Taktlinie. Die Linie läuft mit 7,2 Sekunden pro Lampe, die Tagesleistung steigt um mehr als die Hälfte (von etwa 1.910 auf 3.000 Lampen), und der Auftrag ist nach etwa 16 statt 25 Tagen geliefert. Dieselben sieben Personen, dieselben Tätigkeiten. Die siebte Person war nie das Problem: Sie stand nur an der falschen Stelle.'),
      box('example', 'Abstimmungsverlust vorher und nachher',
        'Annahme für diese Darstellung: ein gesamter Arbeitsinhalt von etwa 40 Sekunden pro Lampe.',
        'Vorher: 7 × 11,3 = 79,1 bezahlte Personensekunden pro Lampe. Abstimmungsverlust = (79,1 − 40) ÷ 79,1 ≈ 49 %.',
        'Nachher: 7 × 7,2 = 50,4 bezahlte Personensekunden pro Lampe. Abstimmungsverlust = (50,4 − 40) ÷ 50,4 ≈ 21 %.',
        'Theoretisches Minimum: 40 ÷ 9,0 = 4,4, also 5 Mitarbeiter bei Taktzeit. Der verbleibende Verlust zeigt, wo die nächste Verbesserungsrunde ansetzt.'
      ),
      p('Der Abstimmungsverlust ist mehr als ein Prozentsatz: Er ist bezahlte Wartezeit und landet in Ihren Stückkosten. Setzen Sie Ihre eigenen Zahlen in den ', a('Austaktungs-Rechner', P.lineCalc), ' und den ', a('Stückkosten-Rechner', P.costCalc), ' ein.')
    ),
    sec('fehler', 'Typische Fehler bei der Austaktung',
      ul(
        'Mit geschätzten Zeiten statt mit gemessenen Vorgabezeiten austakten.',
        'Vorranggrenzen ignorieren, sodass sich die neue Austaktung in der Praxis nicht umsetzen lässt.',
        'Gegen die Zykluszeit austakten, die Sie haben, statt gegen die Taktzeit, die der Bedarf verlangt.',
        'Jede Station auf genau 100 % der Taktzeit auslasten. Lassen Sie Luft für Schwankungen, oft 5 bis 15 %.',
        'Wege und Materialhandling aus den Balken herauslassen. Sie kosten Zeit, also gehören sie ins Diagramm.',
        'Die Linie ohne die Mitarbeiter umbauen, die daran arbeiten.',
        'Einmal austakten und nie wieder, obwohl sich Stückzahlen und Variantenmix ständig ändern.'
      )
    ),
    sec('werkzeuge', 'Tabellenkalkulation oder Software?',
      p('Für eine Handvoll Stationen lässt sich ein Yamazumi in einer Tabellenkalkulation zeichnen. Schwierig wird es mit Produktvarianten, mehreren Mitarbeitern an einer Station oder wenn Sie die Wirkung auf die Kosten sofort sehen wollen. In der ', a('Software Time Study', P.timeStudy), ' von P41 ist jeder Balken eine Station und die gestrichelte Linie der Takt. Verschieben Sie eine Tätigkeit an eine andere Station, werden Diagramm, Abstimmungsverlust und Stückkosten neu berechnet, und eine Gantt-Ansicht zeigt pro Mitarbeiter, wer auf wen wartet.'),
      p('Üben Sie die Methode im P41-Academy-Kurs ', a('Yamazumi: reducing balance losses', P.courseYamazumi), ' (auf Englisch), oder takten Sie Ihre eigene Linie gemeinsam mit P41 im Rahmen einer ', a('Beratung', P.consultancy), ' aus. Fragen zu Ihrer Linie? ', a('Kontaktieren Sie P41', P.contact), '.')
    )
  ],
  faq: [
    { q: 'Was bedeutet Yamazumi?', a: 'Yamazumi ist japanisch für „aufgestapelt“. Ein Yamazumi-Diagramm stapelt die Tätigkeiten jeder Station oder jedes Mitarbeiters in einem Balken, sodass Sie die Auslastung jeder Station auf einen Blick mit der Taktzeit vergleichen.' },
    { q: 'Was ist ein guter Abstimmungsverlust?', a: 'Einen festen Richtwert gibt es nicht, aber an einer manuellen Montagelinie ist ein Abstimmungsverlust unter etwa 10 bis 15 Prozent gut, und über 30 Prozent gibt es meist viel zu holen. Niedriger ist besser, solange jede Station etwas Luft für Schwankungen behält.' },
    { q: 'Was ist der Unterschied zwischen Taktzeit und Austaktung?', a: 'Die Taktzeit ist das Ziel: das Tempo, das der Bedarf verlangt. Die Austaktung ist die Arbeit, mit der Sie dieses Ziel erreichen, indem Sie die Tätigkeiten so auf die Stationen verteilen, dass keine Station langsamer ist als die Taktzeit und möglichst wenig Zeit durch Warten verloren geht.' },
    { q: 'Kann ich eine Linie mit weniger Personen austakten?', a: 'Oft ja. Teilen Sie den gesamten Arbeitsinhalt durch die Taktzeit und runden Sie auf, um die theoretische Mindestzahl an Mitarbeitern zu erhalten. Liegt sie unter Ihrer heutigen Besetzung, kann eine bessere Austaktung Personen für andere Aufgaben freimachen, sofern sich die Tätigkeiten so aufteilen lassen.' },
    { q: 'Wie oft sollte ich eine Linie neu austakten?', a: 'Immer dann, wenn sich Bedarf, Variantenmix oder Methode spürbar ändern, und auf jeden Fall bei jeder Änderung der Taktzeit. Eine Linie, die für die Stückzahlen des Vorjahres ausgetaktet wurde, ist selten für die des laufenden Jahres ausgetaktet.' }
  ],
  related: [
    { icon: 'stacked_bar_chart', label: 'Rechner', title: 'Austaktungs-Rechner', text: 'Zykluszeit, Mindestzahl an Mitarbeitern und Abstimmungsverlust Ihrer Linie.', href: P.lineCalc },
    { icon: 'school', label: 'P41-Academy-Kurs (auf Englisch)', title: 'Yamazumi: reducing balance losses', text: 'Ein Yamazumi-Diagramm Schritt für Schritt aufbauen und verbessern.', href: P.courseYamazumi },
    { icon: 'handshake', label: 'Beratung', title: 'Ihre eigene Linie austakten', text: 'P41 taktet die Linie mit Ihrem Team aus, von der Zeitstudie bis zum neuen Layout.', href: P.consultancy }
  ],
  cta: { title: 'Bestimmt eine einzige Station das Tempo Ihrer ganzen Linie?', text: 'Zeigen Sie uns Ihre Linie. P41 taktet seit 1995 Linien aus und hat mehr als 100 Unternehmen begleitet.' }
};

const TAKT_DE: Guide = {
  slug: 'takt-cycle-lead-time',
  icon: 'schedule',
  kicker: 'Leitfaden · Taktzeit',
  title: 'Taktzeit vs. Zykluszeit vs. Durchlaufzeit',
  summary: 'Drei Zeiten, die oft verwechselt werden. Was jede misst, wie Sie sie berechnen und wie sie an einer Beispiellinie zusammenhängen.',
  answer: 'Die Taktzeit ist das Tempo, das der Bedarf verlangt: netto verfügbare Zeit geteilt durch den Kundenbedarf. Die Zykluszeit ist das Tempo, das Ihr Prozess tatsächlich erreicht, bestimmt durch die langsamste Station. Die Durchlaufzeit (Lead Time) ist die Zeit, die ein Auftrag oder ein Stück vom Start bis zur Lieferung braucht. Die Zykluszeit muss auf oder unter der Taktzeit bleiben; die Durchlaufzeit spürt Ihr Kunde.',
  readMinutes: 8,
  sections: [
    sec('ueberblick', 'Was ist der Unterschied, in einer Tabelle?',
      table('Taktzeit, Zykluszeit und Durchlaufzeit im Vergleich',
        ['', 'Taktzeit', 'Zykluszeit', 'Durchlaufzeit'],
        [
          ['Welche Frage beantwortet sie?', 'In welchem Abstand muss ein Stück fertig sein?', 'In welchem Abstand ist ein Stück fertig?', 'Wie lange dauert ein Auftrag?'],
          ['Bestimmt durch', 'Kundenbedarf und Arbeitszeit', 'Den Prozess, vor allem die langsamste Station', 'Alle Schritte, einschließlich Warten und Warteschlangen'],
          ['Formel', 'Netto verfügbare Zeit ÷ Bedarf', 'Zeit der langsamsten Station', 'Bestand in Arbeit ÷ Durchsatz'],
          ['Im Beispiel', '9,0 s pro Lampe', '11,3 s, nach der Austaktung 7,2 s', '25 Tage, nach der Austaktung etwa 16']
        ]
      ),
      p('Das Beispiel ist die Linie für Fahrradlampen aus den Filmen von P41, die sich durch alle P41-Leitfäden zieht: 48.000 Lampen, 20 Arbeitstage, 7 Personen an der Linie. Die Rechnung folgt unten.')
    ),
    sec('taktzeit', 'Was ist die Taktzeit, und wie berechnen Sie sie?',
      p('Der Takt ist der Rhythmus, den der Kunde vorgibt: Alle so und so viele Sekunden muss ein fertiges Stück die Linie verlassen, damit Sie pünktlich liefern. Die Taktzeit messen Sie nicht mit der Stoppuhr. Sie ist ein Ziel, das Sie berechnen.'),
      box('formula', 'Formel für die Taktzeit',
        'Taktzeit = netto verfügbare Produktionszeit ÷ Kundenbedarf im selben Zeitraum',
        'Netto verfügbare Zeit = Schichtzeit − Pausen − geplante Stopps (Anlauf, Reinigung, Besprechungen)'
      ),
      p('Ziehen Sie ungeplante Stopps wie Störungen nicht ab. Das sind Verluste, die Sie sehen wollen, nicht in der Taktzeit verstecken.'),
      box('example', 'Taktzeit berechnen für die Fahrradlampen',
        'Annahme: eine 8-Stunden-Schicht (480 min) − 45 min Pausen − 75 min für Anlauf, Reinigung und Besprechungen = 360 min = 21.600 s pro Tag.',
        'Bedarf: 48.000 Lampen ÷ 20 Arbeitstage = 2.400 Lampen pro Tag.',
        'Taktzeit = 21.600 s ÷ 2.400 = 9,0 s pro Lampe.'
      ),
      p('Die Taktzeit ändert sich, sobald sich Bedarf oder Arbeitszeit ändern. Kommt eine zweite Schicht hinzu, verdoppelt sie sich; kommt im selben Zeitraum ein zusätzlicher Auftrag hinzu, sinkt sie. Prüfen Sie Ihre eigenen Zahlen mit dem ', a('Taktzeit-Rechner', P.taktCalc), '.')
    ),
    sec('zykluszeit', 'Was ist die Zykluszeit?',
      p('Die Zykluszeit ist die Zeit zwischen zwei fertigen Stücken, die einen Prozess verlassen. Für eine einzelne Station ist es die Zeit, die diese Station pro Stück braucht. An einer Linie entspricht die Zykluszeit der gesamten Linie der Zeit der langsamsten Station: dem Engpass.'),
      p('Der Begriff wird nicht einheitlich verwendet. Manche meinen die Zeit, die ein Mitarbeiter für eine Runde seiner Tätigkeiten braucht; manche Software nennt das tatsächliche Tempo der Linie ihren „Takt“. Entscheidend ist, dass Sie das erreichte Tempo mit dem Tempo vergleichen, das der Bedarf verlangt.'),
      p('Im Beispiel braucht die Verpackung fast 11 Sekunden pro Lampe, und die Linie läuft mit 11,3 Sekunden. Das liegt über der Taktzeit von 9,0 Sekunden: Die Linie schafft etwa 1.910 Lampen pro Tag, gebraucht werden 2.400. Nach der Austaktung läuft sie mit 7,2 Sekunden pro Lampe: 3.000 Lampen pro Tag, deutlich unter dem Takt. Wie diese Austaktung zustande kam, steht im ', a('Leitfaden zur Austaktung', P.gLine), '; die Sekunden selbst stammen aus einer ', a('Zeitstudie', P.gTime), '.'),
      box('tip', 'Die Regel',
        'Zykluszeit ≤ Taktzeit. Liegt die Zykluszeit darüber, verpassen Sie den Liefertermin oder brauchen Überstunden.',
        'Liegt sie weit darunter, haben Sie mehr Kapazität als Bedarf: Planen Sie andere Arbeit ein, oder fahren Sie die Linie mit weniger Personen.'
      )
    ),
    sec('durchlaufzeit', 'Was ist die Durchlaufzeit, und warum ist sie so viel länger als die Arbeit selbst?',
      p('Die Durchlaufzeit ist die verstrichene Zeit vom Start bis zum Ende: vom Auftrag bis zur Lieferung oder vom Eintritt des Materials in die Linie bis zum Austritt des Stücks. Sie umfasst die Bearbeitungszeit, aber auch jede Minute, die ein Stück in einer Warteschlange, im Transport oder im Lager verbringt.'),
      p('Deshalb ist die Durchlaufzeit meist viel länger als der Arbeitsinhalt. Eine Lampe braucht vielleicht deutlich weniger als eine Minute Arbeit und liegt trotzdem stundenlang im Stapel vor der Verpackung. Das Gesetz von Little verbindet die Größen: Je mehr Bestand in Arbeit, desto länger die Durchlaufzeit bei gleicher Ausbringung.'),
      box('formula', 'Durchlaufzeit',
        'Durchlaufzeit = Bestand in Arbeit ÷ Durchsatz (Gesetz von Little)',
        'Durchlaufzeit eines Auftrags ≈ Menge × Zykluszeit der Linie ÷ Nettoproduktionszeit pro Tag',
        'Vorher: 48.000 × 11,3 ÷ 21.600 ≈ 25 Tage. Nach der Austaktung: 48.000 × 7,2 ÷ 21.600 = 16 Tage.'
      ),
      p('Um die Durchlaufzeit über einen ganzen Fluss zu sehen, vom Wareneingang bis zum Versand, erstellen Sie eine Wertstromanalyse. Der P41-Academy-Kurs ', a('Lean thinking: introduction to value stream mapping', P.courseVsm), ' (auf Englisch) zeigt, wie das geht.')
    ),
    sec('zusammen', 'Wie hängen Taktzeit, Zykluszeit und Durchlaufzeit zusammen?',
      ol(
        'Beginnen Sie mit der Taktzeit. Sie ist das Ziel und folgt aus dem Bedarf.',
        'Messen Sie die Zykluszeit jeder Station mit einer Zeitstudie und vergleichen Sie sie mit der Taktzeit, etwa in einem Yamazumi-Diagramm.',
        'Takten Sie die Linie so aus, dass die langsamste Station unter die Taktzeit fällt.',
        'Senken Sie Bestände und Wartezeiten, um die Durchlaufzeit zu verkürzen.'
      ),
      p('Im Beispiel brachte ein einziger Eingriff, die neue Austaktung der Verpackung, die Zykluszeit von 11,3 auf 7,2 Sekunden und die Durchlaufzeit des Auftrags von 25 auf etwa 16 Tage, mit denselben 7 Personen. Die Taktzeit blieb bei 9,0 Sekunden, denn der Bedarf hatte sich nicht geändert.')
    ),
    sec('fehler', 'Typische Fehler',
      ul(
        'Alles „Zykluszeit“ nennen, sodass niemand weiß, ob das Ziel oder die Wirklichkeit gemeint ist.',
        'Die Taktzeit auf Basis der Brutto-Schichtzeit statt der netto verfügbaren Zeit berechnen.',
        'Störungen von der verfügbaren Zeit abziehen und damit genau die Verluste verstecken, die Sie angehen sollten.',
        'Die Taktzeit aus der Kapazität ableiten („wir schaffen 3.000 pro Tag“) statt aus dem Bedarf.',
        'Auf die durchschnittliche Stationszeit schauen statt auf die langsamste Station.',
        'Durchlaufzeit mit Bearbeitungszeit verwechseln und die Warteschlangen übersehen.',
        'Den Variantenmix vergessen: Bei Varianten berechnen Sie den Takt auf den Gesamtbedarf und prüfen den Arbeitsinhalt jeder Variante.'
      )
    ),
    sec('weiter', 'Nächste Schritte',
      p('Berechnen Sie Ihre eigene Taktzeit mit dem ', a('Taktzeit-Rechner', P.taktCalc), ' und prüfen Sie Ihre Stationen mit dem ', a('Austaktungs-Rechner', P.lineCalc), '. In der ', a('Software Time Study', P.timeStudy), ' von P41 stammen Takt, Stationszeiten, Abstimmungsverlust und Stückkosten aus derselben Studie. Wenn Sie Unterstützung an Ihrer eigenen Linie möchten, sehen Sie sich die ', a('Beratung', P.consultancy), ' an oder ', a('kontaktieren Sie P41', P.contact), '.')
    )
  ],
  faq: [
    { q: 'Ist die Taktzeit dasselbe wie die Zykluszeit?', a: 'Nein. Die Taktzeit ist das Tempo, das der Bedarf verlangt, berechnet als netto verfügbare Zeit geteilt durch den Bedarf. Die Zykluszeit ist das Tempo, das Ihr Prozess tatsächlich erreicht, bestimmt durch die langsamste Station. Die Zykluszeit muss gleich der Taktzeit oder kleiner sein.' },
    { q: 'Wie berechne ich die Taktzeit?', a: 'Teilen Sie die netto verfügbare Produktionszeit durch den Kundenbedarf im selben Zeitraum. Beispiel: 21.600 Sekunden Produktionszeit pro Tag und ein Bedarf von 2.400 Stück pro Tag ergeben eine Taktzeit von 9,0 Sekunden.' },
    { q: 'Zählen Pausen zur Taktzeit?', a: 'Nein. Ziehen Sie Pausen und geplante Stopps wie Anlauf, Reinigung und Besprechungen von der Schichtzeit ab. Ungeplante Störungen ziehen Sie nicht ab, denn das sind Verluste, die sichtbar bleiben sollen.' },
    { q: 'Was passiert, wenn die Zykluszeit über der Taktzeit liegt?', a: 'Dann kann die Linie den Bedarf nicht decken. Sie geraten jeden Tag weiter in Rückstand und brauchen Überstunden, zusätzliche Personen oder einen späteren Liefertermin, es sei denn, Sie takten die Linie neu aus oder nehmen Arbeit vom Engpass weg.' },
    { q: 'Warum ist die Durchlaufzeit so viel länger als die Bearbeitungszeit?', a: 'Weil die Durchlaufzeit auch das ganze Warten mitzählt: in Warteschlangen vor den Stationen, im Transport und im Lager. Je mehr Bestand in Arbeit, desto länger die Durchlaufzeit bei gleicher Ausbringung.' }
  ],
  related: [
    { icon: 'timer', label: 'Rechner', title: 'Taktzeit-Rechner', text: 'Ihre Taktzeit und Ihr Tagesziel aus Schicht, Pausen und Bedarf.', href: P.taktCalc },
    { icon: 'school', label: 'P41-Academy-Kurs (auf Englisch)', title: 'Lean thinking: introduction to value stream mapping', text: 'Durchlaufzeit und Wartezeiten über den ganzen Fluss sichtbar machen.', href: P.courseVsm },
    { icon: 'handshake', label: 'Beratung', title: 'Kürzere Durchlaufzeiten in Ihrer Fertigung', text: 'P41 misst, taktet aus und verkürzt den Fluss gemeinsam mit Ihrem Team.', href: P.consultancy }
  ],
  cta: { title: 'Hält Ihre Linie den Takt?', text: 'Schicken Sie uns Ihren Bedarf und eine Beschreibung Ihrer Linie. P41 hat seit 1995 mehr als 100 Unternehmen begleitet.' }
};

// =====================================================================
// Assembly, structured data
// =====================================================================

export const GUIDES: Record<GuideSlug, Record<Lang, Guide>> = {
  'time-study': { en: TIME_STUDY_EN, nl: TIME_STUDY_NL, fr: TIME_STUDY_FR, de: TIME_STUDY_DE },
  'line-balancing': { en: LINE_BALANCING_EN, nl: LINE_BALANCING_NL, fr: LINE_BALANCING_FR, de: LINE_BALANCING_DE },
  'takt-cycle-lead-time': { en: TAKT_EN, nl: TAKT_NL, fr: TAKT_FR, de: TAKT_DE }
};

const SITE = 'https://www.p41.be';
const ORG_REF = { '@id': `${SITE}/#organization` };
const PUBLISHER = { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'P41 Industrial Intelligence', url: SITE, logo: `${SITE}/logo.jpg` };
/** Lead image per guide (Article image, og:image): screens of the line balancing workflow. */
export const GUIDE_IMAGE: Record<GuideSlug, string> = {
  'time-study': `${SITE}/time-study/linebalance-film-poster.jpg`,
  'line-balancing': `${SITE}/time-study/station-balance-chart.webp`,
  'takt-cycle-lead-time': `${SITE}/time-study/gantt-operators.webp`
};
const AUTHOR = {
  '@type': 'Person',
  '@id': `${SITE}/#ives-de-saeger`,
  name: 'Ives De Saeger',
  url: `${SITE}/about`,
  jobTitle: 'Founder of P41',
  worksFor: ORG_REF
};

const abs = (path: string, lang: Lang) => SITE + localizePath(path, lang).replace(/^\/$/, '');

/** Plain text of a Rich value (for word counts or structured data). */
export function richText(r: Rich): string {
  return typeof r === 'string' ? r : r.map(i => (typeof i === 'string' ? i : i.text)).join('');
}

/** Article + FAQPage + BreadcrumbList for one guide. `url` is the absolute canonical URL of the page. */
export function guideJsonLd(slug: GuideSlug, lang: Lang, url: string): object {
  const g = GUIDES[slug][lang];
  const ui = GUIDE_UI[lang];
  const seo = GUIDES_SEO[slug][lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: g.title,
        description: seo.description,
        image: GUIDE_IMAGE[slug],
        author: AUTHOR,
        publisher: PUBLISHER,
        datePublished: GUIDE_DATE,
        dateModified: GUIDE_DATE,
        inLanguage: lang,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        url,
        articleSection: ui.guides,
        isPartOf: { '@type': 'CollectionPage', '@id': `${abs('/guides', lang)}#collection` }
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: lang,
        mainEntity: g.faq.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.home, item: abs('/', lang) },
          { '@type': 'ListItem', position: 2, name: ui.guides, item: abs('/guides', lang) },
          { '@type': 'ListItem', position: 3, name: g.title, item: url }
        ]
      }
    ]
  };
}

/** CollectionPage for /guides, listing the three guides. `url` is the absolute canonical URL of the hub. */
export function hubJsonLd(lang: Lang, url: string): object {
  const ui = GUIDE_UI[lang];
  const seo = GUIDES_SEO.hub[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    name: seo.title.replace(/\s*\|\s*P41$/, ''),
    description: seo.description,
    url,
    inLanguage: lang,
    publisher: ORG_REF,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ui.home, item: abs('/', lang) },
        { '@type': 'ListItem', position: 2, name: ui.guides, item: url }
      ]
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: GUIDE_SLUGS.map((slug, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: abs(`/guides/${slug}`, lang),
        name: GUIDES[slug][lang].title
      }))
    }
  };
}
