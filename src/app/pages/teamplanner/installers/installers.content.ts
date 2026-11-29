// Page copy for /teamplanner/installers: a sector landing page for installers, technicians and field crews.
// Only describes what TeamPlanner does according to ../teamplanner.content.ts. No pricing (owner's decision),
// no customer names, no numbers, no integrations, no competitor names. NL uses "u", FR "vous", DE "Sie".
// Screenshots reuse the files (same src, w, h) from the main TeamPlanner page.

import type { Lang } from '../../../core/i18n/lang';
import { localizePath } from '../../../core/i18n/lang';

export interface InstallersShot { src: string; w: number; h: number; alt: string; }

const img = (name: string, w: number, h: number, alt: string): InstallersShot => ({ src: `/teamplanner/${name}.webp`, w, h, alt });

type Alts = Record<Lang, string>;
const shot = (name: string, w: number, h: number, alts: Alts) => (l: Lang) => img(name, w, h, alts[l]);

const SHOTS = {
  day: shot('day-view', 1440, 1420, {
    en: 'TeamPlanner day view: one lane per crew with jobs, crew, vans and a red now-line',
    nl: 'TeamPlanner dagweergave: één baan per ploeg met jobs, ploegleden, bestelwagens en een rode nu-lijn',
    fr: 'Vue journée de TeamPlanner : une ligne par équipe avec interventions, membres, camionnettes et un trait rouge pour l\'heure actuelle',
    de: 'TeamPlanner Tagesansicht: eine Spur pro Team mit Aufträgen, Teammitgliedern, Transportern und einer roten Jetzt-Linie'
  }),
  absent: shot('absent-one-click', 1200, 583, {
    en: 'Marking a crew member absent in one click',
    nl: 'Een ploeglid met één klik afwezig zetten',
    fr: 'Marquer un membre de l\'équipe absent en un clic',
    de: 'Ein Teammitglied mit einem Klick auf abwesend setzen'
  }),
  insert: shot('insert-and-push', 1200, 729, {
    en: 'Insert and push: the job takes the slot and the other job moves after it',
    nl: 'Invoegen en opschuiven: de job neemt de plaats in en de andere job schuift op',
    fr: 'Insérer et décaler : l\'intervention prend la place et l\'autre se décale après elle',
    de: 'Einfügen und verschieben: Der Auftrag übernimmt den Platz, der andere Auftrag rückt nach'
  }),
  problems: shot('problem-box', 700, 525, {
    en: 'Problem box listing every planning issue in the visible period',
    nl: 'Probleemvak met elk planningsprobleem in de zichtbare periode',
    fr: 'Liste de problèmes avec chaque point de planning à régler dans la période visible',
    de: 'Problemliste mit jedem Planungsproblem im sichtbaren Zeitraum'
  }),
  instructions: shot('work-instructions', 1440, 720, {
    en: 'Work instructions per team as PDF',
    nl: 'Werkinstructies per ploeg als PDF',
    fr: 'Instructions de travail par équipe en PDF',
    de: 'Arbeitsanweisungen pro Team als PDF'
  }),
  drag: shot('drag-to-replan', 1200, 1016, {
    en: 'Dragging a job shows the new time live',
    nl: 'Een job slepen toont live het nieuwe uur',
    fr: 'Faire glisser une intervention affiche la nouvelle heure en direct',
    de: 'Beim Ziehen eines Auftrags erscheint die neue Uhrzeit live'
  }),
  partial: shot('partial-shift', 1200, 712, {
    en: 'Assigning a partial shift to someone already booked that day',
    nl: 'Een deelshift toewijzen aan iemand die die dag al ingepland is',
    fr: 'Attribuer une partie de service à une personne déjà planifiée ce jour-là',
    de: 'Eine Teilschicht an jemanden vergeben, der an dem Tag schon eingeplant ist'
  }),
  invoices: shot('draft-invoices', 1440, 640, {
    en: 'Draft invoices created from completed jobs',
    nl: 'Conceptfacturen aangemaakt uit afgewerkte jobs',
    fr: 'Brouillons de facture créés à partir des interventions terminées',
    de: 'Rechnungsentwürfe aus erledigten Aufträgen'
  })
};

const shotsFor = (l: Lang) => ({
  day: SHOTS.day(l), absent: SHOTS.absent(l), insert: SHOTS.insert(l), problems: SHOTS.problems(l),
  instructions: SHOTS.instructions(l), drag: SHOTS.drag(l), partial: SHOTS.partial(l), invoices: SHOTS.invoices(l)
});

export interface InstallersStep { icon: string; title: string; text: string; }
export interface InstallersMoment { time: string; icon: string; title: string; text: string; shot: InstallersShot; }
export interface InstallersFaq { q: string; a: string; }

export interface InstallersContent {
  tag: string;
  h1_line1: string;
  h1_line2: string;
  intro: string;
  cta: string;
  cta_secondary: string;
  hero_shot: InstallersShot;
  hero_caption: string;
  steps_tag: string;
  steps_title: string;
  steps: InstallersStep[];
  day_tag: string;
  day_title: string;
  day_desc: string;
  day: InstallersMoment[];
  compare_tag: string;
  compare_title: string;
  compare_desc: string;
  /** Column headers: [aspect, planning board, spreadsheet, rostering tool]. */
  compare_cols: [string, string, string, string];
  compare: [string, string, string, string][];
  faq_tag: string;
  faq_title: string;
  faq: InstallersFaq[];
  back_text: string;
  back_cta: string;
  final_title: string;
  final_desc: string;
  final_button: string;
  /** Short note about the interface languages, only where the page language is not an interface language. */
  lang_note: string;
}

const s = { en: shotsFor('en'), nl: shotsFor('nl'), fr: shotsFor('fr'), de: shotsFor('de') };

const en: InstallersContent = {
  tag: 'TeamPlanner for installers',
  h1_line1: '07:45. Someone is ill, a van is down.',
  h1_line2: 'Replan before the crews leave.',
  intro: 'Crew scheduling software for installers, technicians and field crews. TeamPlanner puts people, teams and vans on one card per job, plans the day to the quarter hour and warns you before a mistake reaches the site.',
  cta: 'Request a demo',
  cta_secondary: 'All about TeamPlanner',
  hero_shot: s.en.day,
  hero_caption: 'The day view: one lane per crew, a red line for now.',
  steps_tag: 'How it works',
  steps_title: 'Three steps from crew list to draft invoice',
  steps: [
    { icon: 'groups', title: 'Set up your crews once', text: 'A team is a coach, a fixed crew order and a van with seats. Add work days, alternating weeks, absences and who is trained for which task.' },
    { icon: 'calendar_view_day', title: 'Plan the day to the quarter hour', text: 'Every job is one card on the crew\'s own lane: customer, address, task, van, start time, duration and numbered crew. A whole crew goes on a job in one click.' },
    { icon: 'task_alt', title: 'Adjust, check, close the day', text: 'Drag jobs and people to replan. Warnings appear in one problem list. In the evening you mark jobs completed, and completed jobs can become draft invoices.' }
  ],
  day_tag: 'An installer\'s day',
  day_title: 'Where TeamPlanner helps, hour by hour',
  day_desc: 'The same features as on the TeamPlanner page, placed on the timeline of a day in the field.',
  day: [
    { time: '07:45', icon: 'sick', title: 'Someone calls in sick', text: 'One click marks them absent. They stay on the card, struck through, and the problem list shows which job is now short. Drag a colleague in from the tray of unassigned people, for today only or for good.', shot: s.en.absent },
    { time: '07:50', icon: 'local_shipping', title: 'A van is out of action', text: 'Every job shows its van, and every team has one with a set number of seats. Move the job to a crew whose van is running: drop it with insert & push and the other jobs shift along. The van capacity check warns you when there are more people than seats.', shot: s.en.insert },
    { time: '07:55', icon: 'report', title: 'One last check before departure', text: 'Not trained, two jobs at once, coach absent, a conflict, a full van: every issue in the visible period sits in one list. Click a line to go there. You decide what to change.', shot: s.en.problems },
    { time: '08:00', icon: 'route', title: 'The crews hit the road', text: 'Coaches see their own jobs on their smartphone. Work instructions per team come as a PDF with estimated travel time between jobs, and a read-only view can run on a wall monitor.', shot: s.en.instructions },
    { time: '11:30', icon: 'drag_pan', title: 'A job runs over', text: 'Drag the next job to its new time. The time shows live and snaps to the quarter hour. Tap two crew numbers to swap places, and Ctrl+Z undoes a mistake.', shot: s.en.drag },
    { time: '13:00', icon: 'schedule', title: 'Someone is only free in the afternoon', text: 'Assign part of a shift with hours and a start time, also to someone already booked that day. An absence for part of the day splits the job by itself.', shot: s.en.partial },
    { time: '17:00', icon: 'receipt_long', title: 'The day is done', text: 'Mark each job completed or not completed and pick a new date for what is left. With invoicing switched on, a completed job becomes a draft invoice, priced with your resource and role rates.', shot: s.en.invoices }
  ],
  compare_tag: 'Compare',
  compare_title: 'Planning board, spreadsheet or rostering tool?',
  compare_desc: 'Three common ways to plan field crews, side by side. The spreadsheet and rostering columns describe the category in general, not a specific product.',
  compare_cols: ['', 'Planning board (TeamPlanner)', 'Spreadsheet', 'Rostering tool'],
  compare: [
    ['What you plan', 'Jobs with crew, van, start time and duration, to the quarter hour', 'Rows and cells you lay out yourself', 'Shifts per person'],
    ['Crews and vans', 'A team is a coach, a fixed crew order and a van with seats', 'Typed in by hand, job by job', 'Usually people only; vans are kept elsewhere'],
    ['Someone is ill', 'One click: struck through, and the gap shows in the problem list', 'Search, retype, call around', 'Change the shift, then check the jobs separately'],
    ['Skills and training', 'Competence matrix per person and task, checked on every plan', 'In the planner\'s head', 'Depends on the tool; often not per task'],
    ['Double bookings and full vans', 'A warning before the crew leaves', 'You find out on site', 'Double shifts sometimes, van seats rarely'],
    ['End of the day', 'Evening close, then draft invoices', 'A separate list for invoicing', 'Hours for payroll']
  ],
  faq_tag: 'FAQ',
  faq_title: 'Questions from installers',
  faq: [
    { q: 'Is TeamPlanner suitable for installers and technicians?', a: 'TeamPlanner is day planning software for crews in the field. If your work is jobs at a customer\'s address, done by a crew with a coach and a van, that is exactly what it plans: people, teams and vans, to the quarter hour.' },
    { q: 'What happens when someone calls in sick in the morning?', a: 'You mark them absent in one click. They stay visible, struck through, and the problem list shows the job that is now short. You drag a replacement from the tray or from another crew.' },
    { q: 'Does it check skills and double bookings?', a: 'Yes. Five rule checks look at competence, conflicts, presence, hours and van capacity. You can switch each one on or off and set their order. TeamPlanner warns you; you decide.' },
    { q: 'Can technicians see their planning on their phone?', a: 'Coaches see their own jobs on their smartphone. Work instructions per team are available as a PDF, and a read-only view can run on a wall monitor.' },
    { q: 'Can TeamPlanner create invoices from completed jobs?', a: 'When invoicing is switched on, a job marked completed in the evening close becomes a draft invoice, priced with your resource and role rates.' },
    { q: 'Which languages is TeamPlanner available in?', a: 'Dutch and English. You can also use your own words for tasks, objects and elements.' }
  ],
  back_text: 'Want the full tour of the planning board?',
  back_cta: 'Explore TeamPlanner',
  final_title: 'See your own crews in TeamPlanner.',
  final_desc: 'Bring your crews, your vans and a normal week. We show you how it looks on the planning board.',
  final_button: 'Request a demo',
  lang_note: ''
};

const nl: InstallersContent = {
  tag: 'TeamPlanner voor installateurs',
  h1_line1: '07:45. Iemand is ziek, een bestelwagen valt uit.',
  h1_line2: 'Herplan voor de ploegen vertrekken.',
  intro: 'Planningssoftware voor installateurs, technici en monteurs in de buitendienst. TeamPlanner zet mensen, ploegen en bestelwagens op één kaart per job, plant de dag tot op het kwartier en waarschuwt u voor een fout de werf bereikt.',
  cta: 'Vraag een demo',
  cta_secondary: 'Alles over TeamPlanner',
  hero_shot: s.nl.day,
  hero_caption: 'De dagweergave: één baan per ploeg, een rode lijn voor nu.',
  steps_tag: 'Zo werkt het',
  steps_title: 'Ploegplanning in drie stappen: van ploeglijst tot conceptfactuur',
  steps: [
    { icon: 'groups', title: 'Stel uw ploegen één keer in', text: 'Een ploeg is een coach, een vaste volgorde en een bestelwagen met zitplaatsen. Voeg werkdagen, wisselende weken, afwezigheden en opleidingen per taak toe.' },
    { icon: 'calendar_view_day', title: 'Plan de dag tot op het kwartier', text: 'Elke job is één kaart op de eigen baan van de ploeg: klant, adres, taak, bestelwagen, startuur, duur en genummerde ploegleden. Een hele ploeg staat met één klik op een job.' },
    { icon: 'task_alt', title: 'Bijsturen, controleren, afsluiten', text: 'Sleep jobs en mensen om te herplannen. Waarschuwingen verschijnen in één probleemlijst. \'s Avonds markeert u jobs als afgewerkt, en afgewerkte jobs kunnen conceptfacturen worden.' }
  ],
  day_tag: 'Een dag in de buitendienst',
  day_title: 'Werfplanning uur per uur: waar TeamPlanner helpt',
  day_desc: 'Dezelfde functies als op de TeamPlanner-pagina, op de tijdlijn van een werfdag gezet.',
  day: [
    { time: '07:45', icon: 'sick', title: 'Iemand meldt zich ziek', text: 'Eén klik zet die persoon afwezig. De naam blijft op de kaart, doorstreept, en de probleemlijst toont welke job nu iemand tekortkomt. Sleep een collega uit de lade met niet-ingeplande mensen, voor vandaag of voorgoed.', shot: s.nl.absent },
    { time: '07:50', icon: 'local_shipping', title: 'Een bestelwagen valt uit', text: 'Elke job toont zijn bestelwagen, en elke ploeg heeft er een met een vast aantal zitplaatsen. Verplaats de job naar een ploeg waarvan de wagen wel rijdt: met invoegen & opschuiven schuiven de andere jobs mee. De controle op de capaciteit van de wagen waarschuwt u als er meer mensen dan zitplaatsen zijn.', shot: s.nl.insert },
    { time: '07:55', icon: 'report', title: 'Laatste controle voor vertrek', text: 'Niet opgeleid, twee jobs tegelijk, coach afwezig, een conflict, een volle wagen: elk probleem in de zichtbare periode staat in één lijst. Klik op een lijn om erheen te gaan. U beslist wat u aanpast.', shot: s.nl.problems },
    { time: '08:00', icon: 'route', title: 'De ploegen vertrekken', text: 'Coaches zien hun eigen jobs op hun smartphone. Werkinstructies per ploeg krijgt u als PDF met geschatte reistijd tussen jobs, en een alleen-lezen weergave kan op een wandmonitor draaien.', shot: s.nl.instructions },
    { time: '11:30', icon: 'drag_pan', title: 'Een job loopt uit', text: 'Sleep de volgende job naar zijn nieuwe uur. Het uur verschijnt live en klikt vast op het kwartier. Tik op twee ploegnummers om van plaats te wisselen, en Ctrl+Z maakt een fout ongedaan.', shot: s.nl.drag },
    { time: '13:00', icon: 'schedule', title: 'Iemand is pas in de namiddag vrij', text: 'Wijs een deel van de shift toe met uren en een startuur, ook aan iemand die die dag al ingepland is. Een afwezigheid voor een deel van de dag splitst de job vanzelf.', shot: s.nl.partial },
    { time: '17:00', icon: 'receipt_long', title: 'De dag zit erop', text: 'Markeer elke job als afgewerkt of niet afgewerkt en kies meteen een nieuwe datum voor wat overblijft. Staat facturatie aan, dan wordt een afgewerkte job een conceptfactuur, geprijsd met uw tarieven per middel en rol.', shot: s.nl.invoices }
  ],
  compare_tag: 'Vergelijking',
  compare_title: 'Planbord, spreadsheet of roostertool?',
  compare_desc: 'Drie gangbare manieren om ploegen in de buitendienst te plannen, naast elkaar. De kolommen spreadsheet en roostertool beschrijven de categorie in het algemeen, geen specifiek product.',
  compare_cols: ['', 'Planbord (TeamPlanner)', 'Spreadsheet', 'Roostertool'],
  compare: [
    ['Wat u plant', 'Jobs met ploeg, bestelwagen, startuur en duur, tot op het kwartier', 'Rijen en cellen die u zelf indeelt', 'Shifts per persoon'],
    ['Ploegen en wagens', 'Een ploeg is een coach, een vaste volgorde en een wagen met zitplaatsen', 'Met de hand ingetypt, job per job', 'Meestal alleen mensen; wagens staan elders'],
    ['Iemand is ziek', 'Eén klik: doorstreept, en het gat staat in de probleemlijst', 'Zoeken, overtypen, rondbellen', 'Shift aanpassen, daarna de jobs apart nakijken'],
    ['Vaardigheden en opleiding', 'Competentiematrix per persoon en taak, bij elke planning gecontroleerd', 'In het hoofd van de planner', 'Hangt af van de tool; vaak niet per taak'],
    ['Dubbele boekingen en volle wagens', 'Een waarschuwing voor de ploeg vertrekt', 'U merkt het op de werf', 'Soms dubbele shifts, zelden zitplaatsen'],
    ['Einde van de dag', 'Avondafsluiting, daarna conceptfacturen', 'Een aparte lijst voor de facturatie', 'Uren voor de loonadministratie']
  ],
  faq_tag: 'FAQ',
  faq_title: 'Vragen van installateurs',
  faq: [
    { q: 'Is TeamPlanner geschikt als planningssoftware voor installateurs?', a: 'TeamPlanner is software voor dagplanning van ploegen op het terrein. Bestaat uw werk uit jobs op het adres van een klant, uitgevoerd door een ploeg met een coach en een bestelwagen, dan is dat precies wat het plant: mensen, ploegen en wagens, tot op het kwartier.' },
    { q: 'Wat gebeurt er als iemand zich \'s ochtends ziek meldt?', a: 'U zet die persoon met één klik afwezig. Die blijft zichtbaar, doorstreept, en de probleemlijst toont de job die nu iemand tekortkomt. U sleept een vervanger uit de lade of uit een andere ploeg.' },
    { q: 'Controleert het opleidingen en dubbele boekingen?', a: 'Ja. Vijf regelcontroles kijken naar competentie, conflicten, aanwezigheid, uren en de capaciteit van de wagen. U zet elke controle aan of uit en kiest de volgorde. TeamPlanner waarschuwt u; u beslist.' },
    { q: 'Zien monteurs hun planning op hun gsm?', a: 'Coaches zien hun eigen jobs op hun smartphone. Werkinstructies per ploeg zijn beschikbaar als PDF, en een alleen-lezen weergave kan op een wandmonitor draaien.' },
    { q: 'Maakt TeamPlanner facturen van afgewerkte jobs?', a: 'Als facturatie aan staat, wordt een job die bij de avondafsluiting als afgewerkt is gemarkeerd een conceptfactuur, geprijsd met uw tarieven per middel en rol.' },
    { q: 'In welke talen is TeamPlanner beschikbaar?', a: 'In het Nederlands en het Engels. U kunt ook uw eigen woorden gebruiken voor taken, objecten en elementen.' }
  ],
  back_text: 'Wilt u het volledige planbord zien?',
  back_cta: 'Ontdek TeamPlanner',
  final_title: 'Bekijk uw eigen ploegen in TeamPlanner.',
  final_desc: 'Breng uw ploegen, uw bestelwagens en een gewone week mee. Wij tonen hoe het eruitziet op het planbord.',
  final_button: 'Vraag een demo',
  lang_note: ''
};

const fr: InstallersContent = {
  tag: 'TeamPlanner pour installateurs',
  h1_line1: '7 h 45. Un technicien est malade, une camionnette est en panne.',
  h1_line2: 'Replanifiez avant le départ des équipes.',
  intro: 'Logiciel de planification pour équipes terrain : installateurs, techniciens et équipes d\'intervention. TeamPlanner réunit les personnes, les équipes et les camionnettes sur une seule carte par intervention, planifie la journée au quart d\'heure et vous avertit avant qu\'une erreur n\'arrive sur le chantier.',
  cta: 'Demander une démo',
  cta_secondary: 'Tout sur TeamPlanner',
  hero_shot: s.fr.day,
  hero_caption: 'La vue journée : une ligne par équipe, un trait rouge pour l\'heure actuelle.',
  steps_tag: 'Comment ça marche',
  steps_title: 'Trois étapes, de la liste des équipes au brouillon de facture',
  steps: [
    { icon: 'groups', title: 'Configurez vos équipes une seule fois', text: 'Une équipe, c\'est un chef d\'équipe, un ordre fixe et une camionnette avec un nombre de places. Ajoutez les jours de travail, les semaines alternées, les absences et les formations par tâche.' },
    { icon: 'calendar_view_day', title: 'Planifiez la journée au quart d\'heure', text: 'Chaque intervention est une carte sur la ligne de l\'équipe : client, adresse, tâche, camionnette, heure de début, durée et membres numérotés. Une équipe entière est affectée en un clic.' },
    { icon: 'task_alt', title: 'Ajustez, vérifiez, clôturez', text: 'Faites glisser interventions et personnes pour replanifier. Les avertissements apparaissent dans une seule liste de problèmes. Le soir, vous marquez les interventions terminées, qui peuvent devenir des brouillons de facture.' }
  ],
  day_tag: 'Une journée sur le terrain',
  day_title: 'Le planning des installateurs, heure par heure',
  day_desc: 'Les mêmes fonctions que sur la page TeamPlanner, placées sur la ligne du temps d\'une journée d\'intervention.',
  day: [
    { time: '7 h 45', icon: 'sick', title: 'Un technicien se déclare malade', text: 'Un clic le marque absent. Son nom reste sur la carte, barré, et la liste de problèmes indique l\'intervention où il manque quelqu\'un. Faites glisser un collègue depuis le bac des personnes non affectées, pour aujourd\'hui ou définitivement.', shot: s.fr.absent },
    { time: '7 h 50', icon: 'local_shipping', title: 'Une camionnette est immobilisée', text: 'Chaque intervention affiche sa camionnette, et chaque équipe en a une avec un nombre de places fixe. Déplacez l\'intervention vers une équipe dont le véhicule roule : avec « insérer et décaler », les autres interventions se décalent. Le contrôle de capacité vous avertit s\'il y a plus de personnes que de places.', shot: s.fr.insert },
    { time: '7 h 55', icon: 'report', title: 'Dernière vérification avant le départ', text: 'Pas formé, deux interventions en même temps, chef d\'équipe absent, un conflit, une camionnette pleine : chaque problème de la période visible figure dans une seule liste. Cliquez sur une ligne pour y aller. C\'est vous qui décidez.', shot: s.fr.problems },
    { time: '8 h 00', icon: 'route', title: 'Les équipes prennent la route', text: 'Les chefs d\'équipe voient leurs propres interventions sur leur smartphone. Les instructions de travail par équipe sont disponibles en PDF avec le temps de trajet estimé entre les interventions, et une vue en lecture seule peut s\'afficher sur un écran mural.', shot: s.fr.instructions },
    { time: '11 h 30', icon: 'drag_pan', title: 'Une intervention prend du retard', text: 'Faites glisser l\'intervention suivante vers sa nouvelle heure. L\'heure s\'affiche en direct et se cale sur le quart d\'heure. Touchez deux numéros pour échanger deux membres de l\'équipe, et Ctrl+Z annule une erreur.', shot: s.fr.drag },
    { time: '13 h 00', icon: 'schedule', title: 'Quelqu\'un n\'est libre que l\'après-midi', text: 'Attribuez une partie du service avec des heures et une heure de début, même à une personne déjà planifiée ce jour-là. Une absence sur une partie de la journée scinde l\'intervention d\'elle-même.', shot: s.fr.partial },
    { time: '17 h 00', icon: 'receipt_long', title: 'La journée est finie', text: 'Marquez chaque intervention comme terminée ou non terminée et choisissez tout de suite une nouvelle date pour le reste. Si la facturation est activée, une intervention terminée devient un brouillon de facture, calculé avec vos tarifs par ressource et par rôle.', shot: s.fr.invoices }
  ],
  compare_tag: 'Comparatif',
  compare_title: 'Tableau de planning, tableur ou logiciel d\'horaires ?',
  compare_desc: 'Trois façons courantes de planifier des équipes terrain, côte à côte. Les colonnes tableur et logiciel d\'horaires décrivent la catégorie en général, pas un produit précis.',
  compare_cols: ['', 'Tableau de planning (TeamPlanner)', 'Tableur', 'Logiciel d\'horaires'],
  compare: [
    ['Ce que vous planifiez', 'Des interventions avec équipe, camionnette, heure de début et durée, au quart d\'heure', 'Des lignes et des cellules que vous organisez vous-même', 'Des horaires par personne'],
    ['Équipes et véhicules', 'Une équipe : un chef d\'équipe, un ordre fixe et une camionnette avec des places', 'Saisis à la main, intervention par intervention', 'Souvent uniquement les personnes ; les véhicules sont gérés ailleurs'],
    ['Quelqu\'un est malade', 'Un clic : nom barré, et le manque apparaît dans la liste de problèmes', 'Chercher, ressaisir, téléphoner', 'Modifier l\'horaire, puis vérifier les interventions à part'],
    ['Compétences et formation', 'Matrice de compétences par personne et par tâche, vérifiée à chaque planning', 'Dans la tête du planificateur', 'Selon l\'outil ; souvent pas par tâche'],
    ['Doubles réservations et camionnettes pleines', 'Un avertissement avant le départ de l\'équipe', 'Vous le découvrez sur le chantier', 'Parfois les doubles horaires, rarement les places'],
    ['Fin de journée', 'Clôture du soir, puis brouillons de facture', 'Une liste à part pour la facturation', 'Des heures pour la paie']
  ],
  faq_tag: 'FAQ',
  faq_title: 'Questions d\'installateurs',
  faq: [
    { q: 'TeamPlanner convient-il aux installateurs et aux techniciens ?', a: 'TeamPlanner est un logiciel de planification journalière pour les équipes terrain. Si votre travail consiste en interventions chez le client, réalisées par une équipe avec un chef d\'équipe et une camionnette, c\'est exactement ce qu\'il planifie : personnes, équipes et véhicules, au quart d\'heure.' },
    { q: 'Que se passe-t-il quand quelqu\'un se déclare malade le matin ?', a: 'Vous le marquez absent en un clic. Il reste visible, barré, et la liste de problèmes montre l\'intervention où il manque quelqu\'un. Vous faites glisser un remplaçant depuis le bac ou depuis une autre équipe.' },
    { q: 'Le logiciel vérifie-t-il les compétences et les doubles réservations ?', a: 'Oui. Cinq contrôles portent sur les compétences, les conflits, la présence, les heures et la capacité de la camionnette. Vous activez ou désactivez chacun d\'eux et choisissez leur ordre. TeamPlanner vous avertit ; vous décidez.' },
    { q: 'Les techniciens voient-ils leur planning sur leur téléphone ?', a: 'Les chefs d\'équipe voient leurs propres interventions sur leur smartphone. Les instructions de travail par équipe existent en PDF, et une vue en lecture seule peut s\'afficher sur un écran mural.' },
    { q: 'TeamPlanner peut-il créer des factures à partir des interventions terminées ?', a: 'Si la facturation est activée, une intervention marquée terminée lors de la clôture du soir devient un brouillon de facture, calculé avec vos tarifs par ressource et par rôle.' },
    { q: 'Dans quelles langues TeamPlanner est-il disponible ?', a: 'En néerlandais et en anglais. Vous pouvez aussi utiliser vos propres termes pour les tâches, les objets et les éléments.' }
  ],
  back_text: 'Vous voulez voir tout le tableau de planning ?',
  back_cta: 'Découvrir TeamPlanner',
  final_title: 'Voyez vos propres équipes dans TeamPlanner.',
  final_desc: 'Venez avec vos équipes, vos camionnettes et une semaine normale. Nous vous montrons ce que cela donne sur le tableau de planning.',
  final_button: 'Demander une démo',
  lang_note: 'L\'interface de TeamPlanner est disponible en néerlandais et en anglais.'
};

const de: InstallersContent = {
  tag: 'TeamPlanner für Monteure',
  h1_line1: '7:45 Uhr. Ein Monteur ist krank, ein Transporter fällt aus.',
  h1_line2: 'Planen Sie um, bevor die Teams losfahren.',
  intro: 'Software für die Personaleinsatzplanung von Monteuren, Technikern und Außendienst-Teams. TeamPlanner bringt Personen, Teams und Transporter auf eine Karte pro Auftrag, plant den Tag auf die Viertelstunde und warnt Sie, bevor ein Fehler auf der Baustelle ankommt.',
  cta: 'Demo anfragen',
  cta_secondary: 'Alles über TeamPlanner',
  hero_shot: s.de.day,
  hero_caption: 'Die Tagesansicht: eine Spur pro Team, eine rote Linie für jetzt.',
  steps_tag: 'So funktioniert es',
  steps_title: 'In drei Schritten von der Teamliste zum Rechnungsentwurf',
  steps: [
    { icon: 'groups', title: 'Teams einmal einrichten', text: 'Ein Team besteht aus einem Teamleiter, einer festen Reihenfolge und einem Transporter mit Sitzplätzen. Ergänzen Sie Arbeitstage, wechselnde Wochen, Abwesenheiten und Schulungen pro Aufgabe.' },
    { icon: 'calendar_view_day', title: 'Den Tag auf die Viertelstunde planen', text: 'Jeder Auftrag ist eine Karte auf der Spur des Teams: Kunde, Adresse, Aufgabe, Transporter, Startzeit, Dauer und nummerierte Teammitglieder. Ein ganzes Team ist mit einem Klick eingeplant.' },
    { icon: 'task_alt', title: 'Anpassen, prüfen, abschließen', text: 'Ziehen Sie Aufträge und Personen, um umzuplanen. Warnungen erscheinen in einer einzigen Problemliste. Abends markieren Sie Aufträge als erledigt, und erledigte Aufträge können zu Rechnungsentwürfen werden.' }
  ],
  day_tag: 'Ein Tag im Außendienst',
  day_title: 'Einsatzplanung für Monteure, Stunde für Stunde',
  day_desc: 'Dieselben Funktionen wie auf der TeamPlanner-Seite, auf die Zeitachse eines Einsatztages gelegt.',
  day: [
    { time: '7:45', icon: 'sick', title: 'Jemand meldet sich krank', text: 'Ein Klick setzt die Person auf abwesend. Sie bleibt durchgestrichen auf der Karte, und die Problemliste zeigt, welchem Auftrag jetzt jemand fehlt. Ziehen Sie einen Kollegen aus der Ablage der nicht eingeplanten Personen, nur für heute oder dauerhaft.', shot: s.de.absent },
    { time: '7:50', icon: 'local_shipping', title: 'Ein Transporter fällt aus', text: 'Jeder Auftrag zeigt seinen Transporter, und jedes Team hat einen mit einer festen Zahl an Sitzplätzen. Verschieben Sie den Auftrag zu einem Team, dessen Fahrzeug fährt: Mit „Einfügen und verschieben“ rücken die anderen Aufträge nach. Die Prüfung der Fahrzeugkapazität warnt Sie, wenn mehr Personen als Sitzplätze eingeplant sind.', shot: s.de.insert },
    { time: '7:55', icon: 'report', title: 'Letzte Prüfung vor der Abfahrt', text: 'Nicht geschult, zwei Aufträge gleichzeitig, Teamleiter abwesend, ein Konflikt, ein voller Transporter: Jedes Problem im sichtbaren Zeitraum steht in einer Liste. Ein Klick auf eine Zeile führt Sie hin. Sie entscheiden, was Sie ändern.', shot: s.de.problems },
    { time: '8:00', icon: 'route', title: 'Die Teams fahren los', text: 'Teamleiter sehen ihre eigenen Aufträge auf dem Smartphone. Arbeitsanweisungen pro Team gibt es als PDF mit geschätzter Fahrzeit zwischen den Aufträgen, und eine Nur-Lese-Ansicht kann auf einem Wandmonitor laufen.', shot: s.de.instructions },
    { time: '11:30', icon: 'drag_pan', title: 'Ein Auftrag dauert länger', text: 'Ziehen Sie den nächsten Auftrag auf seine neue Uhrzeit. Die Zeit erscheint live und rastet auf der Viertelstunde ein. Tippen Sie auf zwei Teamnummern, um die Plätze zu tauschen; Strg+Z macht einen Fehler rückgängig.', shot: s.de.drag },
    { time: '13:00', icon: 'schedule', title: 'Jemand ist erst am Nachmittag frei', text: 'Weisen Sie einen Teil der Schicht mit Stunden und Startzeit zu, auch einer Person, die an dem Tag schon eingeplant ist. Eine Abwesenheit für einen Teil des Tages teilt den Auftrag von selbst.', shot: s.de.partial },
    { time: '17:00', icon: 'receipt_long', title: 'Feierabend', text: 'Markieren Sie jeden Auftrag als erledigt oder nicht erledigt und wählen Sie gleich ein neues Datum für den Rest. Ist die Fakturierung aktiviert, wird ein erledigter Auftrag zum Rechnungsentwurf, berechnet mit Ihren Sätzen pro Ressource und Rolle.', shot: s.de.invoices }
  ],
  compare_tag: 'Vergleich',
  compare_title: 'Plantafel fürs Handwerk, Tabelle oder Dienstplan-Software?',
  compare_desc: 'Drei gängige Wege, Außendienst-Teams zu planen, nebeneinander. Die Spalten Tabelle und Dienstplan-Software beschreiben die Kategorie allgemein, kein bestimmtes Produkt.',
  compare_cols: ['', 'Plantafel (TeamPlanner)', 'Tabelle', 'Dienstplan-Software'],
  compare: [
    ['Was Sie planen', 'Aufträge mit Team, Transporter, Startzeit und Dauer, auf die Viertelstunde', 'Zeilen und Zellen, die Sie selbst anlegen', 'Schichten pro Person'],
    ['Teams und Fahrzeuge', 'Ein Team ist ein Teamleiter, eine feste Reihenfolge und ein Transporter mit Sitzplätzen', 'Von Hand eingetippt, Auftrag für Auftrag', 'Meist nur Personen; Fahrzeuge werden anderswo geführt'],
    ['Jemand ist krank', 'Ein Klick: durchgestrichen, und die Lücke steht in der Problemliste', 'Suchen, neu tippen, herumtelefonieren', 'Schicht ändern, dann die Aufträge separat prüfen'],
    ['Qualifikation und Schulung', 'Kompetenzmatrix pro Person und Aufgabe, bei jeder Planung geprüft', 'Im Kopf des Disponenten', 'Je nach Tool; oft nicht pro Aufgabe'],
    ['Doppelbuchungen und volle Transporter', 'Eine Warnung, bevor das Team losfährt', 'Sie merken es auf der Baustelle', 'Manchmal doppelte Schichten, selten Sitzplätze'],
    ['Tagesende', 'Abendabschluss, dann Rechnungsentwürfe', 'Eine separate Liste für die Abrechnung', 'Stunden für die Lohnabrechnung']
  ],
  faq_tag: 'FAQ',
  faq_title: 'Fragen von Monteuren und Disponenten',
  faq: [
    { q: 'Eignet sich TeamPlanner für Monteure und Techniker?', a: 'TeamPlanner ist Software für die Tagesplanung von Teams im Außendienst. Besteht Ihre Arbeit aus Aufträgen beim Kunden, ausgeführt von einem Team mit Teamleiter und Transporter, dann plant es genau das: Personen, Teams und Fahrzeuge, auf die Viertelstunde.' },
    { q: 'Was passiert, wenn sich morgens jemand krank meldet?', a: 'Sie setzen die Person mit einem Klick auf abwesend. Sie bleibt sichtbar, durchgestrichen, und die Problemliste zeigt den Auftrag, dem jetzt jemand fehlt. Einen Ersatz ziehen Sie aus der Ablage oder aus einem anderen Team.' },
    { q: 'Prüft die Software Qualifikationen und Doppelbuchungen?', a: 'Ja. Fünf Regelprüfungen betreffen Kompetenz, Konflikte, Anwesenheit, Stunden und Fahrzeugkapazität. Sie schalten jede Prüfung ein oder aus und legen die Reihenfolge fest. TeamPlanner warnt Sie; Sie entscheiden.' },
    { q: 'Sehen Monteure ihre Planung auf dem Handy?', a: 'Teamleiter sehen ihre eigenen Aufträge auf dem Smartphone. Arbeitsanweisungen pro Team gibt es als PDF, und eine Nur-Lese-Ansicht kann auf einem Wandmonitor laufen.' },
    { q: 'Kann TeamPlanner aus erledigten Aufträgen Rechnungen erstellen?', a: 'Ist die Fakturierung aktiviert, wird ein Auftrag, der beim Abendabschluss als erledigt markiert wird, zum Rechnungsentwurf, berechnet mit Ihren Sätzen pro Ressource und Rolle.' },
    { q: 'In welchen Sprachen ist TeamPlanner verfügbar?', a: 'Auf Niederländisch und Englisch. Für Aufgaben, Objekte und Elemente können Sie Ihre eigenen Begriffe verwenden.' }
  ],
  back_text: 'Möchten Sie die ganze Plantafel sehen?',
  back_cta: 'TeamPlanner entdecken',
  final_title: 'Sehen Sie Ihre eigenen Teams in TeamPlanner.',
  final_desc: 'Bringen Sie Ihre Teams, Ihre Transporter und eine normale Woche mit. Wir zeigen Ihnen, wie das auf der Plantafel aussieht.',
  final_button: 'Demo anfragen',
  lang_note: 'Die Oberfläche von TeamPlanner ist auf Niederländisch und Englisch verfügbar.'
};

export const INSTALLERS_CONTENT: Record<Lang, InstallersContent> = { en, nl, fr, de };

export const INSTALLERS_SEO: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Crew Scheduling Software for Installers | P41',
    description: 'Crew scheduling software for installers and field technicians: people, teams and vans on one card, quarter-hour planning and warnings before crews leave.'
  },
  nl: {
    title: 'Planningssoftware voor installateurs | P41',
    description: 'Planningssoftware voor installateurs en buitendienstmonteurs: mensen, ploegen en bestelwagens op één kaart, planning per kwartier en tijdige waarschuwingen.'
  },
  fr: {
    title: 'Planning installateurs : équipes terrain | P41',
    description: 'Logiciel de planification pour équipes terrain et installateurs : personnes, équipes et camionnettes sur une carte, planning au quart d\'heure et alertes.'
  },
  de: {
    title: 'Einsatzplanung für Monteure & Handwerk | P41',
    description: 'Einsatzplanung für Monteure: Personen, Teams und Transporter auf einer Karte, Planung auf die Viertelstunde und Warnungen, bevor das Team zur Baustelle fährt.'
  }
};

const SITE = 'https://www.p41.be';

const BREADCRUMB_NAMES: Record<Lang, [string, string, string]> = {
  en: ['Home', 'TeamPlanner', 'Installers'],
  nl: ['Home', 'TeamPlanner', 'Installateurs'],
  fr: ['Accueil', 'TeamPlanner', 'Installateurs'],
  de: ['Startseite', 'TeamPlanner', 'Monteure']
};

/** WebPage + FAQPage + BreadcrumbList for /teamplanner/installers in `lang`. `url` is the absolute page URL. */
export function installersJsonLd(lang: Lang, url: string): object {
  const c = INSTALLERS_CONTENT[lang];
  const seo = INSTALLERS_SEO[lang];
  const names = BREADCRUMB_NAMES[lang];
  const crumbs = [
    SITE + localizePath('/', lang),
    SITE + localizePath('/teamplanner', lang),
    url
  ];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: seo.title,
        description: seo.description,
        inLanguage: lang,
        about: { '@id': 'https://www.p41.be/teamplanner#software' },
        primaryImageOfPage: { '@type': 'ImageObject', url: SITE + c.hero_shot.src, width: c.hero_shot.w, height: c.hero_shot.h },
        breadcrumb: { '@id': url + '#breadcrumb' }
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
        url,
        inLanguage: lang,
        mainEntity: c.faq.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: names.map((name, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item: crumbs[i]
        }))
      }
    ]
  };
}
