import type { TrContent, TrFeature } from './time-registration.content';
// German copy for /time-registration. Search terms: Zeiterfassung, Arbeitszeiterfassung.
const img = (src: string, w: number, h: number) => ({ src: `/time-registration/${src}.webp`, w, h });

export const TIME_REGISTRATION_DE: TrContent = {
  breadcrumb: 'Zeiterfassung',
  tag: 'Software für Zeiterfassung',
  title1: 'Wer arbeitet wo,',
  title2: 'und wie lange.',
  title3: 'Erfasst beim Scan.',
  desc: 'P41 Time Registration erfasst die Arbeitszeit von Teams in der Produktion und beim Kunden. Mitarbeitende scannen ihren persönlichen QR-Badge, der Teamleiter sieht das ganze Team auf einer Übersicht, und am Monatsende bekommt die Lohnabrechnung eine Excel-Datei statt eines Stapels Stundenzettel.',
  cta1: 'Demo buchen',
  cta2: 'So funktioniert es',
  hero_alt: 'Live-Anwesenheitsübersicht in P41 Time Registration: drei Kunden mit je einem Team, dessen Mitarbeitende noch nicht begonnen haben, arbeiten oder fertig sind',
  hero_caption: 'Die Anwesenheitsübersicht: jeder Kunde, jedes Team, jede Person, live.',
  customers_label: 'Im Einsatz bei',
  facts: [
    { value: '1', label: 'QR-Badge pro Person, ohne App oder Login' },
    { value: '20–500 m', label: 'Check-in-Zone pro Kundenstandort' },
    { value: '7', label: 'Sprachen in der App für mehrsprachige Teams' }
  ],
  problem_tag: 'Das Problem',
  problem_title1: 'Stundenzettel kosten mehr',
  problem_title2: 'als das Papier.',
  problem_paras: [
    'In vielen Betrieben wandern die Stunden noch vom Klemmbrett in eine Tabelle und von dort in die Lohnabrechnung. Der Teamleiter notiert, wer da ist, im Büro tippt jemand alles ab, und am Monatsende sucht die Personalabteilung die fehlenden Zeilen zusammen. Jeder Schritt bringt einen kleinen Fehler mit, und kleine Fehler in der Arbeitszeiterfassung werden zu echtem Geld bei Löhnen und Rechnungen.',
    'Noch schwieriger wird es, wenn nicht alle im selben Gebäude arbeiten. Teams im Einsatz beim Kunden, Leiharbeitskräfte, die das Team wechseln, Nachtschichten über Mitternacht: Eine Stempeluhr am Tor sieht davon nichts. Und eine Zeiterfassungs-App, die von jeder Person ein Konto, ein Passwort und ein Smartphone verlangt, wird in der Halle nicht genutzt.'
  ],
  pains: [
    'Stunden von Papier abgetippt, mit Fehlern, die niemand mehr nachvollziehen kann',
    'Kein Überblick, wer gerade da ist, pro Kunde oder pro Team',
    'Vergessene Abmeldungen, die im Bericht zu 20-Stunden-Schichten werden',
    'Monatsauswertungen, die die Personalabteilung Tage statt Minuten kosten'
  ],
  how_tag: 'So funktioniert es',
  how_title1: 'Vier Schritte vom Badge',
  how_title2: 'zur Lohndatei.',
  how_desc: 'Der Administrator richtet alles einmal ein. Danach läuft die tägliche Arbeit über das Handy des Teamleiters und die Anwesenheitsübersicht.',
  steps: [
    { n: '01', icon: 'location_on', title: 'Kunden und Standorte anlegen', text: 'Jeder Kunde bekommt einen oder mehrere Standorte auf der Karte, jeweils mit eigener Check-in-Zone und eigenem QR-Code.' },
    { n: '02', icon: 'badge', title: 'Badges drucken, Teams bilden', text: 'Mitarbeitende aus Excel importieren, ihre persönlichen QR-Badges drucken und dem Team eines Coaches zuordnen.' },
    { n: '03', icon: 'qr_code_scanner', title: 'Ein- und ausscannen', text: 'Der Coach scannt einen Badge oder tippt einen Namen an. Die Schicht beginnt, die Karte wird grün, die Stunden laufen.' },
    { n: '04', icon: 'download', title: 'Prüfen und exportieren', text: 'Die Personalabteilung schließt vergessene Schichten, prüft die Ausnahmen und lädt den Monat als Excel-Datei herunter.' }
  ],
  features_tag: 'Was Sie bekommen',
  features_title1: 'Gemacht für Teams,',
  features_title2: 'nicht für Schreibtische.',
  features: [
    {
      id: 'coach', icon: 'smartphone', tag: 'Teamleiter am Handy', phone: true,
      title: 'Der Coach erfasst das ganze Team mit einem Handy',
      text: 'Mitarbeitende brauchen kein Login, keine App und nicht einmal ein Smartphone. Jede Person hat einen persönlichen QR-Badge. Der Coach öffnet die Teamansicht, scannt den Badge oder tippt den Namen an, und die Schicht beginnt. Erneut tippen oder scannen meldet die Person ab.',
      points: ['Große Scan-Taste und Namenskarten, die auch mit Handschuhen funktionieren', 'Alle aktiven Mitarbeitenden nach Name oder ID suchen, auch außerhalb des eigenen Teams', '„Alle ausscannen“ schließt am Tagesende alle laufenden Schichten des Teams'],
      shot: { ...img('coach-phone-team-view', 600, 1108), alt: 'Coach-Ansicht auf einem Handy: Taste zum Badge-Scannen und das Team als Namenskarten, grün für Personen in der Schicht', caption: 'Die Coach-Ansicht: grüne Karten sind Personen in der Schicht.' }
    },
    {
      id: 'geofence', icon: 'my_location', tag: 'Geofence pro Standort',
      title: 'Ein Scan zählt nur am richtigen Ort',
      text: 'Jeder Kundenstandort liegt auf der Karte mit einem Check-in-Radius. Beim Scannen vergleicht das Handy seine Position mit dieser Zone. Ein Scan vom Parkplatz nebenan oder von zu Hause startet keine Schicht.',
      points: ['Adresse suchen oder Pin setzen, dann einen Radius von 20 bis 500 Metern wählen', 'Mehrere Standorte pro Kunde, jeweils mit eigenem Namen', 'Ein Standardradius in den Einstellungen für Kunden ohne eigenen Radius'],
      shot: { ...img('geofence-location-editor', 1440, 880), alt: 'Standort-Editor eines Kunden mit Pin im Antwerpener Hafen, Breiten- und Längengrad und einer Scan-Zone von 150 Metern', caption: 'Ein Kundenstandort mit einer Scan-Zone von 150 m.' }
    },
    {
      id: 'board', icon: 'dashboard', tag: 'Anwesenheitsübersicht',
      title: 'Eine Übersicht für jeden Kunden und jedes Team',
      text: 'Das Büro verfolgt den Tag, während er läuft. Jeder Kunde ist eine Spalte, jedes Team eines Coaches ein Block, jede Person eine Karte. Grau heißt noch nicht begonnen, grün in der Schicht, lila fertig, rot abwesend oder zu prüfen.',
      points: ['Personen für den heutigen Einsatzplan in ein anderes Team ziehen, ohne das feste Team zu ändern', 'Alle anwesend setzen, zurücksetzen oder den Tag für alle abschließen', 'Zu jedem früheren Tag zurückblättern'],
      shot: { ...img('attendance-board-desktop', 1440, 800), alt: 'Anwesenheitsübersicht mit Personen, die noch nicht begonnen haben, arbeiten oder fertig sind, pro Kunde und Team', caption: 'Demodaten: drei Kunden mit je einem Team.' }
    },
    {
      id: 'map', icon: 'map', tag: 'Standorte auf der Karte',
      title: 'Sehen Sie, wo Ihre Leute heute arbeiten',
      text: 'Die Karte zeigt jeden Kundenstandort mit der Zahl der Personen, die dort gerade in der Schicht sind. Praktisch, wenn Teams über mehrere Kunden in der Region verteilt sind.',
      points: ['Live-Zahl der Anwesenden pro Standort', 'Die Gesamtzahl der Anwesenden auf einen Blick', 'Dieselben Daten wie die Übersicht, nach Ort sortiert'],
      shot: { ...img('customer-sites-map', 1440, 760), alt: 'Karte von Flandern mit Kundenstandorten in Antwerpen, Gent und Mechelen und der Zahl der Anwesenden an jedem Standort', caption: 'Kundenstandorte mit der Zahl der Anwesenden.' }
    },
    {
      id: 'teams', icon: 'groups', tag: 'Teams und Coaches',
      title: 'Teams, die Ihrer echten Organisation folgen',
      text: 'Ein Team gehört zu einem Coach und trägt dessen Namen. Mitarbeitende können in mehreren Teams sein, und jeder Kundenstandort bekommt die Teams, die dort arbeiten. Der Tagesplan beginnt mit diesen Teams, und das Büro kann trotzdem Personen verschieben.',
      points: ['Coaches sind mit ihrem eigenen Mitarbeiterdatensatz und Badge verknüpft', 'Nicht zugeordnete Personen werden getrennt angezeigt, niemand geht verloren', 'Wer von einem anderen Coach gescannt wird, gehört an diesem Tag zu dessen Team'],
      shot: { ...img('teams-overview', 1440, 560), alt: 'Teamübersicht mit drei Coaches und ihren Teammitgliedern', caption: 'Teams pro Coach, mit ihren Mitgliedern.' }
    },
    {
      id: 'reports', icon: 'table_view', tag: 'Berichte für die Lohnabrechnung',
      title: 'Von Scans zur Excel-Datei für die Lohnabrechnung',
      text: 'Laden Sie den Monat als Excel-Datei herunter, mit Person, Kunde, Datum, Kommen, Gehen und Gesamtstunden plus Zusammenfassung. Oder exportieren Sie die Schichten eines Kunden für heute oder einen Zeitraum, mit einer Zeile pro Schicht und einem Summenblatt pro Person.',
      points: ['Offene oder noch zu prüfende Zeit zählt nicht zu den bestätigten Stunden', 'CSV-Export zusätzlich zu Excel', 'Check-in-Regeln an einem Ort: Standardradius, sicherer Tages-QR, Rechte der Coaches'],
      shot: { ...img('reports-and-check-in-rules', 1440, 830), alt: 'Berichte und Check-in-Regeln: Monatsauswahl, Download als Excel und CSV, Standardradius des Geofence und Schalter', caption: 'Berichte und Check-in-Regeln für die ganze Organisation.' }
    },
    {
      id: 'privacy', icon: 'shield_person', tag: 'Datenschutz von Anfang an', phone: true,
      title: 'Standort beim Scan, nie dazwischen',
      text: 'Der Standort wird nur in dem Moment gelesen, in dem jemand scannt oder anwesend gesetzt wird, und mit diesem Scan gespeichert. Die App erklärt das einmal pro Konto, mit Rechtsgrundlage, bevor das Handy um Erlaubnis fragt. Während der Schicht wird nichts verfolgt.',
      points: ['Klare Erklärung in einfacher Sprache, einmal pro Browser', 'Der Standort dient nur zur Prüfung des Arbeitsorts', 'Mitarbeitende können jederzeit bei der Personalabteilung Auskunft oder Löschung verlangen'],
      shot: { ...img('coach-phone-location-consent', 600, 877), alt: 'Standorthinweis auf einem Handy: Der Standort wird nur beim Scan gelesen, mit Rechtsgrundlage nach DSGVO', caption: 'Der Standorthinweis, einmal vor dem ersten Scan.' }
    }
  ] as TrFeature[],
  more_title: 'Und die Details, die Zeit sparen',
  more: [
    { icon: 'bedtime', title: 'Nachtschichten', text: 'Eine Schicht von 23:00 bis 07:00 bleibt über Mitternacht eine Schicht und zählt am Starttag.' },
    { icon: 'running_with_errors', title: 'Vergessene Abmeldungen', text: 'Zu lange offene Schichten werden markiert. Der Administrator korrigiert die Zeit mit Begründung; das System erfindet nie eine Endzeit.' },
    { icon: 'person_add', title: 'Zusätzliche Personen', text: 'Jemand ohne Badge am ersten Tag? Als EXTRA erfassen und später mit einem Mitarbeiterdatensatz verknüpfen.' },
    { icon: 'notifications_active', title: 'Benachrichtigungen', text: 'Administratoren können eine Push-Nachricht erhalten, wenn jemand beginnt oder aufhört.' },
    { icon: 'upload_file', title: 'Excel-Import', text: 'Mitarbeitende aus einer Excel-Datei laden und alle Badges als ein PDF drucken.' },
    { icon: 'translate', title: 'Sieben Sprachen', text: 'Die App gibt es auf Englisch, Niederländisch, Türkisch, Rumänisch, Bulgarisch, Russisch und Arabisch.' }
  ],
  who_tag: 'Für wen',
  who_title: 'Für Betriebe, deren Leute in Teams vor Ort arbeiten',
  who_desc: 'Die Zeiterfassung per QR-Badge passt überall dort, wo der Teamleiter weiß, wer da ist, das Büro aber nicht.',
  who: [
    { icon: 'factory', title: 'Produktion im Schichtbetrieb', text: 'Früh-, Spät- und Nachtschicht, mit Stunden, die für jede Person an der Linie stimmen müssen.' },
    { icon: 'warehouse', title: 'Logistik und Lager', text: 'Teams verteilt auf mehrere Hallen oder Kundenlager, oft mit Leiharbeitskräften.' },
    { icon: 'engineering', title: 'Dienstleister und Personaldienstleister', text: 'Personen im Einsatz beim Kunden, wo die Stunden pro Kunde für die Rechnung stimmen müssen.' },
    { icon: 'cleaning_services', title: 'Reinigung, Facility und Baustellen', text: 'Teams, die unter der Woche den Standort wechseln und keine feste Stempeluhr haben.' }
  ],
  example_note: 'Die Screenshots auf dieser Seite stammen aus einer Demo-Umgebung. Firma, Kunden und Personen sind frei erfunden.',
  faq_tag: 'FAQ',
  faq_title: 'Fragen zur Zeiterfassung und Arbeitszeiterfassung',
  faq: [
    { q: 'Was ist Zeiterfassung?', a: 'Zeiterfassung heißt festhalten, wann jede Person zu arbeiten beginnt und aufhört, damit die gearbeiteten Stunden pro Person, pro Tag und pro Kunde bekannt sind. P41 Time Registration macht das mit einem Scan des QR-Badges statt mit Stundenzetteln oder einer Stempeluhr am Tor.' },
    { q: 'Brauchen Mitarbeitende ein Smartphone oder ein Konto?', a: 'Nein. Mitarbeitende haben nur einen persönlichen QR-Badge. Der Coach oder Teamleiter meldet sich am Handy an und scannt die Badges oder tippt die Namen an. Mitarbeitende können auch selbst den QR-Code des Kundenstandorts scannen, um zu beginnen und aufzuhören.' },
    { q: 'Wie funktioniert der Geofence?', a: 'Jeder Kundenstandort hat eine Position auf der Karte und einen Radius, zum Beispiel 150 Meter. Ein Scan wird nur angenommen, wenn das Handy in dieser Zone ist. Standorte ohne eigenen Radius verwenden den Standardradius aus den Einstellungen.' },
    { q: 'Was passiert, wenn jemand das Abmelden vergisst?', a: 'Schichten, die zu lange offen bleiben, mehr als 12 Stunden über Mitternacht oder mehr als 16 Stunden insgesamt, werden zur Prüfung markiert. Der Administrator trägt die richtige Zeit mit Begründung ein. Offene oder noch zu prüfende Zeit zählt nicht zu den bestätigten Stunden.' },
    { q: 'Ist die Standortabfrage DSGVO-konform?', a: 'Der Standort wird nur beim Scan gelesen, um den Arbeitsort zu prüfen, und mit diesem Scan gespeichert. Während der Schicht wird nichts verfolgt. Vor dem ersten Scan zeigt die App einen Hinweis mit der Rechtsgrundlage, und Mitarbeitende können bei der Personalabteilung Auskunft oder Löschung verlangen.' },
    { q: 'Können wir die Stunden an die Lohnabrechnung weitergeben?', a: 'Ja. Der Monatsexport ist eine Excel-Datei mit Person, Kunde, Datum, Kommen, Gehen und Gesamtstunden plus Zusammenfassung; eine CSV-Datei gibt es auch. Pro Kunde exportieren Sie die Schichten von heute oder einem Zeitraum, mit einem Summenblatt pro Person.' }
  ],
  final_cta_title: 'Sehen Sie Ihre eigenen Teams auf der Übersicht',
  final_cta_desc: 'Buchen Sie eine Demo: Wir richten einen Ihrer Kunden, ein Team und ein paar Badges ein, damit Sie einen echten Arbeitstag sehen, bevor Sie entscheiden.',
  final_cta_button: 'Demo buchen',
  cross_title: 'Weitere Tools von P41',
  cross: [
    { href: '/teamplanner', icon: 'calendar_month', title: 'TeamPlanner', text: 'Teams, Transporter und Aufträge auf die Viertelstunde planen.' },
    { href: '/time-study', icon: 'timer', title: 'Time Study', text: 'Arbeit messen und Ihre Linie austakten.' }
  ]
};
