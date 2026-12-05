import type { Lang } from '../../core/i18n/lang';
import { TIME_REGISTRATION_FR } from './time-registration.fr';
import { TIME_REGISTRATION_DE } from './time-registration.de';
// Page copy for /time-registration (EN + NL here, FR and DE in their own files).
// Rules: only claim what the product does (source: the Time Registration app and its onboarding guide).
// No prices on this page: the call to action is a demo.
// Screenshots come from a local demo database: company, customers and people are fictional.

export interface TrShot { src: string; w: number; h: number; }
export interface TrShotText extends TrShot { alt: string; caption: string; }
export interface TrFeature { id: string; icon: string; tag: string; title: string; text: string; points: string[]; shot: TrShotText; phone?: boolean; }

const img = (src: string, w: number, h: number): TrShot => ({ src: `/time-registration/${src}.webp`, w, h });

export const TIME_REGISTRATION_SHOTS = {
  board: img('attendance-board-desktop', 1440, 800),
  coach: img('coach-phone-team-view', 600, 1108),
  geofence: img('geofence-location-editor', 1440, 880),
  consent: img('coach-phone-location-consent', 600, 877),
  map: img('customer-sites-map', 1440, 760),
  teams: img('teams-overview', 1440, 560),
  reports: img('reports-and-check-in-rules', 1440, 830)
};
/** Customer logos shown under the hero (real customers, unlike the demo data in the screenshots). */
export const TIME_REGISTRATION_CUSTOMERS = [
  { name: 'Werken Vlaanderen', ...img('werken-vlaanderen', 340, 114) }
];
export const TIME_REGISTRATION_OG = 'https://www.p41.be/time-registration/time-registration-og.jpg';
const S = TIME_REGISTRATION_SHOTS;

const en = {
  breadcrumb: 'Time Registration',
  tag: 'Time registration software',
  title1: 'Who works where,',
  title2: 'and for how long.',
  title3: 'Recorded at the scan.',
  desc: 'P41 Time Registration records working hours for teams on the shop floor and at customer sites. Workers scan a personal QR badge, the team lead sees the whole crew on one board, and at the end of the month payroll gets an Excel file instead of a pile of paper timesheets.',
  cta1: 'Book a Demo',
  cta2: 'See how it works',
  hero_alt: 'Live attendance board in P41 Time Registration: three customers, each team with workers who are idle, on shift or finished',
  hero_caption: 'The attendance board: every customer, every team, every worker, live.',
  customers_label: 'Used on the shop floor by',
  facts: [
    { value: '1', label: 'QR badge per worker, no app or login' },
    { value: '20–500 m', label: 'check-in zone per customer location' },
    { value: '7', label: 'app languages for multilingual crews' }
  ],
  problem_tag: 'The problem',
  problem_title1: 'Paper timesheets cost more',
  problem_title2: 'than the paper.',
  problem_paras: [
    'In many companies the hours still travel from a clipboard to a spreadsheet to payroll. A team lead writes down who came in, someone types it over at the office, and at the end of the month HR chases the missing lines. Every step adds a small error, and small errors in hours become real money in wages and invoices.',
    'It gets harder when people do not work in one building. Crews that work at a customer site, temporary workers who change teams, night shifts that cross midnight: a punch clock at the gate does not see any of that. And a time registration app that asks every worker for an account, a password and a smartphone is not going to be used on the shop floor.'
  ],
  pains: [
    'Hours typed over from paper, with mistakes nobody can trace back',
    'No view of who is on site right now, per customer or per team',
    'Forgotten check-outs that turn into 20-hour shifts in the report',
    'Monthly reporting that takes HR days instead of minutes'
  ],
  how_tag: 'How it works',
  how_title1: 'Four steps from badge',
  how_title2: 'to payroll file.',
  how_desc: 'The administrator sets it up once. After that, the daily work happens on the team lead\'s phone and on the attendance board.',
  steps: [
    { n: '01', icon: 'location_on', title: 'Add customers and locations', text: 'Every customer gets one or more locations on the map, each with its own check-in zone and its own QR code.' },
    { n: '02', icon: 'badge', title: 'Print badges, build teams', text: 'Import workers from Excel, print their personal QR badges and put them in the team of a coach.' },
    { n: '03', icon: 'qr_code_scanner', title: 'Scan in and out', text: 'The coach scans a badge or taps a name. The shift starts, the card turns green and the hours run.' },
    { n: '04', icon: 'download', title: 'Check and export', text: 'HR closes forgotten shifts, reviews the exceptions and downloads the month as an Excel file.' }
  ],
  features_tag: 'What you get',
  features_title1: 'Built for crews,',
  features_title2: 'not for office desks.',
  features: [
    {
      id: 'coach', icon: 'smartphone', tag: 'Team lead on the phone', phone: true,
      title: 'The coach registers the whole team from one phone',
      text: 'Workers do not need a login, an app or even a smartphone. Each person has a personal QR badge. The coach opens the team screen, scans the badge or taps the name, and the shift starts. Tap again or scan again to check someone out.',
      points: ['Big scan button and name cards that work with gloves on', 'Search all active workers by name or ID, also people outside the usual team', '"Scan all out" closes every running shift of the team at the end of the day'],
      shot: { ...S.coach, alt: 'Coach view on a phone: scan badge button and the team as name cards, green for workers on shift', caption: 'The coach view: green cards are workers on shift.' }
    },
    {
      id: 'geofence', icon: 'my_location', tag: 'Geofence per location',
      title: 'A scan only counts at the right place',
      text: 'Each customer location sits on a map with a check-in radius. When a coach scans, the phone checks its position against that zone. A scan from the car park down the road, or from home, does not start a shift.',
      points: ['Search an address or drop the pin, then set the radius from 20 to 500 metres', 'Several locations per customer, each with its own label', 'A default radius in Settings for customers that have none of their own'],
      shot: { ...S.geofence, alt: 'Customer location editor with a map pin in the port of Antwerp, latitude, longitude and a 150 metre scan zone', caption: 'A customer location with a 150 m scan zone.' }
    },
    {
      id: 'board', icon: 'dashboard', tag: 'Attendance board',
      title: 'One board for every customer and every team',
      text: 'The office sees the day as it happens. Each customer is a column, each coach\'s team a block, each worker a card. Grey means not started, green means on shift, purple means finished, red means absent or to be reviewed.',
      points: ['Drag a worker to another team for today\'s roster, without changing the permanent team', 'Mark all present, clear, or complete the day for everyone', 'Look back at any earlier day with the date picker'],
      shot: { ...S.board, alt: 'Attendance board with idle, active and finished workers per customer and team', caption: 'Demo data: three customers with a team each.' }
    },
    {
      id: 'map', icon: 'map', tag: 'Sites on the map',
      title: 'See where your people are working today',
      text: 'The map shows every customer site with the number of people on shift there right now. Useful when crews are spread over several customers in the region.',
      points: ['Live count of people on site per location', 'The total number on site at a glance', 'Same data as the board, shown by place'],
      shot: { ...S.map, alt: 'Map of Flanders with customer sites in Antwerp, Ghent and Mechelen and the number of people on site at each', caption: 'Customer sites with the number of people on site.' }
    },
    {
      id: 'teams', icon: 'groups', tag: 'Teams and coaches',
      title: 'Teams follow the way you really work',
      text: 'A team belongs to a coach and gets the coach\'s name. Workers can sit in more than one team, and each customer location gets the teams that work there. The roster of the day starts from those teams, and the office can still move people around.',
      points: ['Coaches are linked to their own employee record and badge', 'Unassigned workers are shown apart, so nobody gets lost', 'A worker scanned by another coach joins that coach\'s team for the day'],
      shot: { ...S.teams, alt: 'Teams overview with three coaches and their team members as chips', caption: 'Teams per coach, with their members.' }
    },
    {
      id: 'reports', icon: 'table_view', tag: 'Reports for payroll',
      title: 'From scans to an Excel file for payroll',
      text: 'Download the month as an Excel file with worker, customer, date, check-in, check-out and total hours, plus a summary. Or export the shifts of one customer for today or a date range, with one line per shift and a totals sheet per worker.',
      points: ['Open or review-pending time stays out of confirmed hours', 'CSV export next to Excel', 'Check-in rules in one place: default radius, secure daily QR, coach rights'],
      shot: { ...S.reports, alt: 'Reports and check-in rules: month picker, Excel and CSV download, default geofence radius and switches', caption: 'Reports and check-in rules for the whole organisation.' }
    },
    {
      id: 'privacy', icon: 'shield_person', tag: 'Privacy by design', phone: true,
      title: 'Location at the scan, never in between',
      text: 'The location is read only at the moment someone scans or is marked present, and it is stored with that scan. The app explains this once per account, with the legal basis, before the phone asks for permission. There is no tracking during the shift.',
      points: ['Clear notice in plain language, shown once per browser', 'Location used to verify the work place, nothing else', 'Workers can ask HR for access or deletion at any time'],
      shot: { ...S.consent, alt: 'Location notice on a phone explaining that the location is only read at the scan, with the GDPR legal basis', caption: 'The location notice, shown once before the first scan.' }
    }
  ] as TrFeature[],
  more_title: 'And the details that save time',
  more: [
    { icon: 'bedtime', title: 'Night shifts', text: 'A shift from 23:00 to 07:00 stays one shift across midnight and counts on its start date.' },
    { icon: 'running_with_errors', title: 'Forgotten check-outs', text: 'Long open shifts are flagged for review. The administrator corrects the time with a reason; the system never invents a finish time.' },
    { icon: 'person_add', title: 'Extra people', text: 'Someone without a badge on day one? Register them as EXTRA and link them to a worker record later.' },
    { icon: 'notifications_active', title: 'Notifications', text: 'Administrators can get a push message when a worker starts or finishes.' },
    { icon: 'upload_file', title: 'Excel import', text: 'Load your workers from an Excel file and print all badges as one PDF.' },
    { icon: 'translate', title: 'Seven languages', text: 'The app speaks English, Dutch, Turkish, Romanian, Bulgarian, Russian and Arabic.' }
  ],
  who_tag: 'Who it is for',
  who_title: 'For companies whose people work in teams, on site',
  who_desc: 'Time Registration fits wherever a team lead knows who is there, but the office does not.',
  who: [
    { icon: 'factory', title: 'Manufacturing with shifts', text: 'Early, late and night shifts, with hours that need to be right for every person on the line.' },
    { icon: 'warehouse', title: 'Logistics and warehousing', text: 'Crews spread over several halls or customer warehouses, often with temporary workers.' },
    { icon: 'engineering', title: 'Service and staffing companies', text: 'People who work at a customer\'s site, where the hours must match per customer for the invoice.' },
    { icon: 'cleaning_services', title: 'Cleaning, facility and site crews', text: 'Teams that move between locations during the week and have no fixed punch clock.' }
  ],
  example_note: 'The screenshots on this page come from a demo environment. The company, customers and people are fictional.',
  faq_tag: 'FAQ',
  faq_title: 'Questions about time registration',
  faq: [
    { q: 'What is time registration?', a: 'Time registration is recording when each employee starts and stops working, so that the hours worked are known per person, per day and per customer. P41 Time Registration does this with a QR badge scan instead of a paper timesheet or a punch clock at the gate.' },
    { q: 'Do workers need a smartphone or an account?', a: 'No. Workers only carry a personal QR badge. The coach or team lead signs in on a phone and scans the badges, or taps the names. Workers can also scan the QR code of the customer location to start and stop themselves.' },
    { q: 'How does the geofence work?', a: 'Each customer location has a position on the map and a radius, for example 150 metres. A scan is only accepted when the phone is inside that zone. Locations without their own radius use the default radius from Settings.' },
    { q: 'What happens when someone forgets to check out?', a: 'Shifts that stay open too long, more than 12 hours across midnight or more than 16 hours in total, are flagged for review. The administrator enters the correct time with a reason. Open or review-pending time is kept out of confirmed hours.' },
    { q: 'Is the location tracking GDPR-compliant?', a: 'The location is read only at the moment of a scan, to check the work place, and is stored with that scan. There is no tracking during the shift. The app shows a notice with the legal basis before the first scan, and workers can ask HR for access or deletion.' },
    { q: 'Can we export the hours to payroll?', a: 'Yes. The month export is an Excel file with worker, customer, date, check-in, check-out and total hours plus a summary, and a CSV file is also available. Per customer you can export the shifts of today or a date range, with a totals sheet per worker.' }
  ],
  final_cta_title: 'See your own crews on the board',
  final_cta_desc: 'Book a demo and we set up one of your customers, a team and a few badges, so you can see a real day before you decide.',
  final_cta_button: 'Book a Demo',
  cross_title: 'Other P41 tools',
  cross: [
    { href: '/teamplanner', icon: 'calendar_month', title: 'TeamPlanner', text: 'Plan field crews, vans and jobs to the quarter hour.' },
    { href: '/time-study', icon: 'timer', title: 'Time Study', text: 'Measure the work and balance your line.' }
  ]
};

export type TrContent = typeof en;

const nl: TrContent = {
  breadcrumb: 'Tijdsregistratie',
  tag: 'Software voor tijdsregistratie',
  title1: 'Wie werkt waar,',
  title2: 'en hoe lang.',
  title3: 'Vastgelegd bij de scan.',
  desc: 'P41 Time Registration houdt de gewerkte uren bij van ploegen op de werkvloer en bij klanten. Medewerkers scannen een persoonlijke QR-badge, de ploegleider ziet de hele ploeg op één bord en op het einde van de maand krijgt de loonadministratie een Excel-bestand in plaats van een stapel urenbriefjes.',
  cta1: 'Boek een Demo',
  cta2: 'Bekijk hoe het werkt',
  hero_alt: 'Live aanwezigheidsbord in P41 Time Registration: drie klanten, elk met een ploeg waarvan de medewerkers nog niet gestart, aan het werk of klaar zijn',
  hero_caption: 'Het aanwezigheidsbord: elke klant, elke ploeg, elke medewerker, live.',
  customers_label: 'Op de werkvloer gebruikt door',
  facts: [
    { value: '1', label: 'QR-badge per medewerker, zonder app of login' },
    { value: '20–500 m', label: 'incheckzone per klantlocatie' },
    { value: '7', label: 'talen in de app voor meertalige ploegen' }
  ],
  problem_tag: 'Het probleem',
  problem_title1: 'Urenbriefjes kosten meer',
  problem_title2: 'dan het papier.',
  problem_paras: [
    'In veel bedrijven reizen de uren nog altijd van een klembord naar een Excel-blad naar de loonadministratie. De ploegleider noteert wie er is, iemand op kantoor typt het over en op het einde van de maand zoekt HR de ontbrekende lijnen bij elkaar. Elke stap voegt een kleine fout toe, en kleine fouten in de urenregistratie worden echt geld in lonen en facturen.',
    'Het wordt moeilijker als mensen niet in één gebouw werken. Ploegen die bij een klant aan de slag zijn, uitzendkrachten die van ploeg wisselen, nachtshiften over middernacht: een prikklok aan de poort ziet dat allemaal niet. En een app voor tijdsregistratie die van elke medewerker een account, een wachtwoord en een smartphone vraagt, wordt op de werkvloer niet gebruikt.'
  ],
  pains: [
    'Uren overgetypt van papier, met fouten die niemand nog kan terugvinden',
    'Geen zicht op wie er nu aanwezig is, per klant of per ploeg',
    'Vergeten uitchecks die in het rapport shiften van 20 uur worden',
    'Een maandrapportage die HR dagen kost in plaats van minuten'
  ],
  how_tag: 'Hoe het werkt',
  how_title1: 'Vier stappen van badge',
  how_title2: 'tot loonbestand.',
  how_desc: 'De beheerder zet alles één keer op. Daarna gebeurt het dagelijkse werk op de gsm van de ploegleider en op het aanwezigheidsbord.',
  steps: [
    { n: '01', icon: 'location_on', title: 'Klanten en locaties toevoegen', text: 'Elke klant krijgt één of meer locaties op de kaart, elk met een eigen incheckzone en een eigen QR-code.' },
    { n: '02', icon: 'badge', title: 'Badges afdrukken, ploegen maken', text: 'Importeer medewerkers uit Excel, druk hun persoonlijke QR-badges af en zet ze in de ploeg van een coach.' },
    { n: '03', icon: 'qr_code_scanner', title: 'In- en uitscannen', text: 'De coach scant een badge of tikt een naam aan. De shift start, de kaart wordt groen en de uren lopen.' },
    { n: '04', icon: 'download', title: 'Controleren en exporteren', text: 'HR sluit vergeten shiften af, bekijkt de uitzonderingen en downloadt de maand als Excel-bestand.' }
  ],
  features_tag: 'Wat u krijgt',
  features_title1: 'Gemaakt voor ploegen,',
  features_title2: 'niet voor bureaus.',
  features: [
    {
      id: 'coach', icon: 'smartphone', tag: 'Ploegleider op de gsm', phone: true,
      title: 'De coach registreert de hele ploeg vanaf één gsm',
      text: 'Medewerkers hebben geen login, geen app en zelfs geen smartphone nodig. Iedereen heeft een persoonlijke QR-badge. De coach opent het ploegscherm, scant de badge of tikt de naam aan, en de shift begint. Nog eens tikken of scannen checkt iemand uit.',
      points: ['Grote scanknop en naamkaarten die ook met handschoenen werken', 'Zoek alle actieve medewerkers op naam of ID, ook mensen buiten de vaste ploeg', '"Alles uitscannen" sluit op het einde van de dag alle lopende shiften van de ploeg'],
      shot: { ...S.coach, alt: 'Coachscherm op een gsm: knop om een badge te scannen en de ploeg als naamkaarten, groen voor wie aan het werk is', caption: 'Het coachscherm: groene kaarten zijn medewerkers aan het werk.' }
    },
    {
      id: 'geofence', icon: 'my_location', tag: 'Geofence per locatie',
      title: 'Een scan telt alleen op de juiste plek',
      text: 'Elke klantlocatie staat op de kaart met een incheckstraal. Bij het scannen vergelijkt de gsm zijn positie met die zone. Een scan vanop de parking verderop of van thuis start geen shift.',
      points: ['Zoek een adres of zet de pin, en kies een straal van 20 tot 500 meter', 'Meerdere locaties per klant, elk met een eigen naam', 'Een standaardstraal in de instellingen voor klanten zonder eigen straal'],
      shot: { ...S.geofence, alt: 'Locatie-editor van een klant met een pin in de haven van Antwerpen, breedte- en lengtegraad en een scanzone van 150 meter', caption: 'Een klantlocatie met een scanzone van 150 m.' }
    },
    {
      id: 'board', icon: 'dashboard', tag: 'Aanwezigheidsbord',
      title: 'Eén bord voor elke klant en elke ploeg',
      text: 'Het kantoor volgt de dag terwijl hij bezig is. Elke klant is een kolom, elke ploeg van een coach een blok, elke medewerker een kaart. Grijs is nog niet gestart, groen is aan het werk, paars is klaar, rood is afwezig of na te kijken.',
      points: ['Sleep een medewerker naar een andere ploeg voor de planning van vandaag, zonder de vaste ploeg te wijzigen', 'Iedereen aanwezig zetten, wissen of de dag voor iedereen afsluiten', 'Blader terug naar eender welke vorige dag'],
      shot: { ...S.board, alt: 'Aanwezigheidsbord met medewerkers die nog niet gestart, aan het werk of klaar zijn, per klant en ploeg', caption: 'Demogegevens: drie klanten met elk een ploeg.' }
    },
    {
      id: 'map', icon: 'map', tag: 'Locaties op de kaart',
      title: 'Zie waar uw mensen vandaag werken',
      text: 'De kaart toont elke klantlocatie met het aantal mensen dat er op dit moment aan het werk is. Handig als ploegen verspreid zijn over verschillende klanten in de regio.',
      points: ['Live aantal aanwezigen per locatie', 'Het totaal aantal aanwezigen in één oogopslag', 'Dezelfde gegevens als het bord, maar per plaats'],
      shot: { ...S.map, alt: 'Kaart van Vlaanderen met klantlocaties in Antwerpen, Gent en Mechelen en het aantal aanwezigen per locatie', caption: 'Klantlocaties met het aantal aanwezigen.' }
    },
    {
      id: 'teams', icon: 'groups', tag: 'Ploegen en coaches',
      title: 'Ploegen volgen hoe u echt werkt',
      text: 'Een ploeg hoort bij een coach en krijgt de naam van die coach. Medewerkers kunnen in meer dan één ploeg zitten, en elke klantlocatie krijgt de ploegen die er werken. De planning van de dag vertrekt van die ploegen, en het kantoor kan nog altijd mensen verschuiven.',
      points: ['Coaches zijn gekoppeld aan hun eigen medewerkersfiche en badge', 'Niet-toegewezen medewerkers staan apart, zodat niemand verloren gaat', 'Wie door een andere coach gescand wordt, schuift die dag bij diens ploeg aan'],
      shot: { ...S.teams, alt: 'Overzicht van de ploegen met drie coaches en hun ploegleden als labels', caption: 'Ploegen per coach, met hun leden.' }
    },
    {
      id: 'reports', icon: 'table_view', tag: 'Rapporten voor de loonadministratie',
      title: 'Van scans naar een Excel-bestand voor de lonen',
      text: 'Download de maand als Excel-bestand met medewerker, klant, datum, in- en uitcheck en totaal aantal uren, plus een samenvatting. Of exporteer de shiften van één klant voor vandaag of een periode, met één lijn per shift en een totaalblad per medewerker.',
      points: ['Open tijd of tijd die nog nagekeken moet worden, telt niet mee in de bevestigde uren', 'CSV-export naast Excel', 'Incheckregels op één plek: standaardstraal, beveiligde dag-QR, rechten van coaches'],
      shot: { ...S.reports, alt: 'Rapporten en incheckregels: maandkeuze, download in Excel en CSV, standaardstraal van de geofence en schakelaars', caption: 'Rapporten en incheckregels voor de hele organisatie.' }
    },
    {
      id: 'privacy', icon: 'shield_person', tag: 'Privacy vanaf het ontwerp', phone: true,
      title: 'Locatie bij de scan, nooit daartussen',
      text: 'De locatie wordt alleen gelezen op het moment dat iemand scant of aanwezig wordt gezet, en wordt bij die scan bewaard. De app legt dat één keer per account uit, met de rechtsgrond, voor de gsm om toestemming vraagt. Tijdens de shift wordt er niets gevolgd.',
      points: ['Duidelijke uitleg in gewone taal, één keer per browser', 'Locatie dient alleen om de werkplek te controleren', 'Medewerkers kunnen HR altijd om inzage of verwijdering vragen'],
      shot: { ...S.consent, alt: 'Locatiemelding op een gsm die uitlegt dat de locatie alleen bij de scan gelezen wordt, met de rechtsgrond volgens de AVG', caption: 'De locatiemelding, één keer voor de eerste scan.' }
    }
  ],
  more_title: 'En de details die tijd besparen',
  more: [
    { icon: 'bedtime', title: 'Nachtshiften', text: 'Een shift van 23:00 tot 07:00 blijft één shift over middernacht en telt op de startdatum.' },
    { icon: 'running_with_errors', title: 'Vergeten uitchecks', text: 'Lang openstaande shiften worden gemarkeerd. De beheerder corrigeert de tijd met een reden; het systeem verzint nooit zelf een eindtijd.' },
    { icon: 'person_add', title: 'Extra mensen', text: 'Iemand zonder badge op de eerste dag? Registreer die persoon als EXTRA en koppel later een medewerkersfiche.' },
    { icon: 'notifications_active', title: 'Meldingen', text: 'Beheerders kunnen een pushmelding krijgen als een medewerker start of stopt.' },
    { icon: 'upload_file', title: 'Import uit Excel', text: 'Laad uw medewerkers uit een Excel-bestand en druk alle badges af als één pdf.' },
    { icon: 'translate', title: 'Zeven talen', text: 'De app spreekt Nederlands, Engels, Turks, Roemeens, Bulgaars, Russisch en Arabisch.' }
  ],
  who_tag: 'Voor wie',
  who_title: 'Voor bedrijven waar mensen in ploegen werken, ter plaatse',
  who_desc: 'Tijdsregistratie past overal waar de ploegleider weet wie er is, maar het kantoor niet.',
  who: [
    { icon: 'factory', title: 'Productie in ploegen', text: 'Vroege, late en nachtploegen, met uren die voor iedereen aan de lijn moeten kloppen.' },
    { icon: 'warehouse', title: 'Logistiek en magazijnen', text: 'Ploegen verspreid over verschillende hallen of magazijnen van klanten, vaak met uitzendkrachten.' },
    { icon: 'engineering', title: 'Dienstverleners en uitzendbureaus', text: 'Mensen die bij de klant werken, waar de uren per klant moeten kloppen voor de factuur.' },
    { icon: 'cleaning_services', title: 'Schoonmaak, facility en werfploegen', text: 'Ploegen die tijdens de week van locatie wisselen en geen vaste prikklok hebben.' }
  ],
  example_note: 'De schermafbeeldingen op deze pagina komen uit een demo-omgeving. Bedrijf, klanten en personen zijn fictief.',
  faq_tag: 'FAQ',
  faq_title: 'Vragen over tijdsregistratie en urenregistratie',
  faq: [
    { q: 'Wat is tijdsregistratie?', a: 'Tijdsregistratie is het vastleggen van wanneer elke medewerker begint en stopt met werken, zodat de gewerkte uren gekend zijn per persoon, per dag en per klant. P41 Time Registration doet dat met een scan van een QR-badge in plaats van met urenbriefjes of een prikklok aan de poort.' },
    { q: 'Hebben medewerkers een smartphone of een account nodig?', a: 'Nee. Medewerkers hebben alleen een persoonlijke QR-badge. De coach of ploegleider meldt zich aan op een gsm en scant de badges, of tikt de namen aan. Medewerkers kunnen ook zelf de QR-code van de klantlocatie scannen om te starten en te stoppen.' },
    { q: 'Hoe werkt de geofence?', a: 'Elke klantlocatie heeft een positie op de kaart en een straal, bijvoorbeeld 150 meter. Een scan wordt alleen aanvaard als de gsm binnen die zone is. Locaties zonder eigen straal gebruiken de standaardstraal uit de instellingen.' },
    { q: 'Wat als iemand vergeet uit te checken?', a: 'Shiften die te lang openstaan, meer dan 12 uur over middernacht of meer dan 16 uur in totaal, worden gemarkeerd om na te kijken. De beheerder vult de juiste tijd in met een reden. Open tijd of tijd die nog nagekeken moet worden, telt niet mee in de bevestigde uren.' },
    { q: 'Is de locatiebepaling in orde met de AVG (GDPR)?', a: 'De locatie wordt alleen gelezen op het moment van een scan, om de werkplek te controleren, en bij die scan bewaard. Tijdens de shift wordt niets gevolgd. De app toont voor de eerste scan een melding met de rechtsgrond, en medewerkers kunnen HR om inzage of verwijdering vragen.' },
    { q: 'Kunnen we de uren doorgeven aan de loonadministratie?', a: 'Ja. De maandexport is een Excel-bestand met medewerker, klant, datum, in- en uitcheck en totaal aantal uren plus een samenvatting, en er is ook een CSV-bestand. Per klant exporteert u de shiften van vandaag of een periode, met een totaalblad per medewerker.' }
  ],
  final_cta_title: 'Zie uw eigen ploegen op het bord',
  final_cta_desc: 'Boek een demo en wij zetten één van uw klanten, een ploeg en een paar badges klaar, zodat u een echte werkdag ziet voor u beslist.',
  final_cta_button: 'Boek een Demo',
  cross_title: 'Andere tools van P41',
  cross: [
    { href: '/teamplanner', icon: 'calendar_month', title: 'TeamPlanner', text: 'Plan veldploegen, bestelwagens en opdrachten tot op het kwartier.' },
    { href: '/time-study', icon: 'timer', title: 'Time Study', text: 'Meet het werk en balanceer uw lijn.' }
  ]
};

export const TIME_REGISTRATION_CONTENT: Record<Lang, TrContent> = { en, nl, fr: TIME_REGISTRATION_FR, de: TIME_REGISTRATION_DE };
