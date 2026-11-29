// German page copy (Germany, formal "Sie") for pages whose copy lives outside the Ui object.
// Image/video src, sizes, ids, icons and keys are identical to the English versions.
// Never name or show licensed time standards or their code tables.
import type { TsContent } from '../../pages/time-study/time-study.content';
import type { TpContent } from '../../pages/teamplanner/teamplanner.content';

/* ---------------------------------------------------------------- Time Study */

export const TIME_STUDY_DE: TsContent = {
  tag: 'Software für Zeitstudie & Austaktung',
  title1: 'Von der Stoppuhr',
  title2: 'zu den Standardkosten,',
  title3: 'in einer einzigen Software.',
  desc: 'Time Study macht aus der Arbeit an Ihrer Linie einen einzigen Datensatz. Daraus ergeben sich die Taktzeit, der Abtaktverlust je Station, die Stückkosten und die Arbeitsanweisungen für den Werker. Ändern Sie eine Tätigkeit, und alles wird mit aktualisiert.',
  cta1: 'Demo buchen',
  cta2: 'Den 2-Minuten-Film ansehen',
  hero_alt: 'Stationsauslastung in Time Study: Balken je Arbeitsstation gegenüber der Taktlinie',
  hero_caption: 'Stationsauslastung: jede Station gegenüber der Taktlinie.',
  facts: [
    { value: '3', label: 'Schritte: Datenbank, Element, Studie' },
    { value: '1', label: 'Datensatz für Zeit, Kosten und Anweisungen' },
    { value: '2D + 3D', label: 'Hallenlayout mit Laufwegen' }
  ],
  video_tag: 'Eine P41-Geschichte',
  video_title: 'Wo bleiben die Sekunden?',
  video_desc: '48.000 Fahrradleuchten, 20 Arbeitstage, sieben Mitarbeiter. Sehen Sie, wie eine Zeitstudie und eine ausgetaktete Linie die Taktzeit von 11,3 auf 7,2 Sekunden senken, mit denselben Mitarbeitern und denselben Aufgaben.',
  transcript_label: 'Transkript lesen',
  film_note: 'Englischer Sprecher mit niederländischen Untertiteln. Veranschaulichende Simulation mit einem fiktiven Unternehmen und Zahlen aus einer Demo-Studie in der Software.',
  video_note: 'Englischer Sprecher mit niederländischen Untertiteln. Veranschaulichende Simulation einer fiktiven Linie; die Zahlen stammen aus einer Demo-Studie in der Software.',
  how_tag: 'So funktioniert es',
  how_title1: 'Drei Teile, die',
  how_title2: 'aufeinander aufbauen.',
  how_desc: 'Sie füllen sie in dieser Reihenfolge aus. Jeder Teil nutzt, was Sie im vorherigen eingegeben haben, so wird nichts doppelt erfasst.',
  steps: [
    { n: '01', icon: 'database', title: 'Datenbank', text: 'Ihre Stammdaten: vorbestimmte Zeitcodes, Kostensätze, Wortlisten, Kunden, Geschäftsbereiche und Benutzer.' },
    { n: '02', icon: 'build', title: 'Elemente', text: 'Ein Arbeitsschritt, zum Beispiel „Leiterplatte mit 2 Schrauben festschrauben“. Sie bauen ihn aus Codes auf, und die Zeit ergibt sich daraus. Sie tippen keine Zeit ein.' },
    { n: '03', icon: 'bar_chart', title: 'Austaktungs- & Kostenstudie', text: 'Elemente verteilt auf Arbeitsstationen, mit Taktzeit, Abtaktverlust, Stückkosten und Arbeitsanweisungen.' }
  ],
  element_shot_alt: 'Element-Editor in Time Study: Subjekt, Verb und Objekt bilden den Namen des Elements',
  element_shot_caption: 'Ein Element wird aus festen Wörtern benannt (Subjekt, Verb, Objekt), damit derselbe Arbeitsschritt überall denselben Namen trägt.',
  features_tag: 'Was Sie erhalten',
  features_title1: 'Alles, was eine Linienstudie braucht,',
  features_title2: 'an einem Ort.',
  features: [
    {
      id: 'balance', icon: 'bar_chart', tag: 'Linienabtaktung',
      title: 'Sehen Sie auf einen Blick, ob Ihre Linie ausgetaktet ist',
      text: 'Jeder Balken ist eine Arbeitsstation, die gestrichelte Linie ist die Taktzeit. Sobald Sie eine Tätigkeit auf eine andere Station verschieben, werden Diagramm, Ergebnisse und Kosten neu berechnet.',
      points: ['Farbe je Station: grün unter 20 % Verlust, orange 20 bis 30 %, rot über 30 %', 'Mehrere Werker an einer Station erhalten jeweils einen eigenen Balken', 'Logistik- und Parallelstationen werden angezeigt, zählen aber nicht zu Takt und Abtaktverlust'],
      shot: { src: '/time-study/station-balance-chart.webp', w: 960, h: 675, alt: 'Stationsauslastung mit Taktlinie und Abtaktverlust je Station', caption: 'Demo-Linie: Takt 7,18 s, Abtaktverlust je Station.' }
    },
    {
      id: 'cost', icon: 'payments', tag: 'Stückkosten',
      title: 'Von der Zeit zu Herstellkosten und Verkaufspreis pro Stück',
      text: 'Personal, Maschinen und Material stammen aus derselben Studie. Die Personalkosten werden in produktive Zeit und bezahlte Wartezeit aus dem Abtaktverlust aufgeteilt, damit die Kosten zur Vorgabezeit passen.',
      points: ['Erholungs- und persönlicher Verteilzeitzuschlag je Tätigkeit, bewertet nach körperlicher Belastung, geistiger Belastung und Umgebung', 'Gemeinkosten und Marge auf die direkten Kosten', 'Vergleichen Sie die Studie mit einer anderen Austaktung, bevor Sie entscheiden'],
      shot: { src: '/time-study/cost-price-per-unit.webp', w: 1400, h: 1086, alt: 'Kosten pro Stück: Personal, Maschinen, Material, Gemeinkosten, Marge und Verkaufspreis', caption: 'Demo-Linie: direkte Kosten 0,98 €, Verkaufspreis 1,18 € pro Stück.' },
      film: { key: 'price', src: '/time-study/price-film-720p.mp4', poster: '/time-study/price-film-poster.webp', duration: '2:17', title: 'Film: Der Preis bis morgen', desc: 'Ein Einkäufer will 48.000 Leuchten, vier von zehn mit USB-Kabel, und einen Preis bis morgen. Sehen Sie, wie die Studie jede Sekunde in einen Preis von 1,17 € pro Leuchte umrechnet, und warum bezahlte Wartezeit aus dem Abtaktverlust echtes Geld ist: 11 Cent pro Leuchte auf der ausgetakteten Linie, 39 Cent vorher.' }
    },
    {
      id: 'gantt', icon: 'view_timeline', tag: 'Gantt',
      title: 'Wer macht was, und in welcher Reihenfolge',
      text: 'Jede Zeile ist ein Werker, die Zeit läuft von links nach rechts, und jeder Balken ist eine Tätigkeit. Sie sehen Wartezeiten und den kritischen Pfad, der die Stationszeit bestimmt, und können einen Balken zu einem anderen Werker ziehen.',
      points: ['Warten auf eine andere Tätigkeit erscheint als schraffierter Balken', 'Der kritische Pfad ist rot markiert', 'Ziehen, um die Reihenfolge zu ändern oder Arbeit an einen anderen Werker zu übergeben'],
      shot: { src: '/time-study/gantt-operators.webp', w: 1400, h: 594, alt: 'Gantt-Ansicht einer Arbeitsstation mit zwei Werkern, Wartezeit und kritischem Pfad', caption: 'Station 6 mit zwei Werkern: Der Engpass bleibt unter dem Takt.' }
    },
    {
      id: 'workforms', icon: 'compare_arrows', tag: 'Arbeitsformen',
      title: 'Organisieren Sie dieselbe Linie auf verschiedene Arten',
      text: 'Die Arbeit ändert sich nicht, nur wer was wann macht. Time Study berechnet die Linie für jede Arbeitsform nebeneinander, damit Sie Ausbringung, Personal und ungenutzte Kapazität vergleichen, bevor Sie in der Halle etwas ändern.',
      points: ['Kontinuierlich, phasenversetzt und Bucket Brigade neben den aktuellen Tätigkeiten', 'Stück pro Tag, Zykluszeit, Personal und Auslastung je Arbeitsform', 'Varianten mit eigener Häufigkeit für einen realen Produktionsmix'],
      shot: { src: '/time-study/workform-comparison.webp', w: 1400, h: 797, alt: 'Vergleich der Arbeitsformen: Stück pro Tag, Zyklus, Personal und Auslastung je Arbeitsweise', caption: 'Demo-Linie: heute 3.027 Stück pro Tag, 4.234 mit kontinuierlicher Arbeitsform und 10 statt 9 Mitarbeitern.' }
    },
    {
      id: 'layout', icon: 'view_in_ar', tag: 'Layout',
      title: 'Zeichnen Sie die Linie in die Halle, in 2D und 3D',
      text: 'Stationen, Maschinen und Material stammen aus der Studie. Sie ziehen sie an ihren Platz und sehen sofort die Laufwege und Wegzeiten. Änderungen in der Studie wirken sich auf beide Ansichten aus.',
      points: ['2D-Hallenplan und 3D-Fabrikansicht', 'Wege für Werker und Material zwischen den Stationen', 'Stationen mit einem Klick in Reihe oder in U-Form anordnen'],
      shot: { src: '/time-study/layout-3d-factory.webp', w: 1400, h: 912, alt: '3D-Fabriklayout der Demo-Linie mit Stationen, Werkern und Laufwegen', caption: 'Die Demo-Linie in der 3D-Fabrikansicht.' }
    },
    {
      id: 'instructions', icon: 'fact_check', tag: 'Arbeitsanweisungen',
      title: 'Aus der Studie wird die Arbeitsanweisung',
      text: 'Jede Station wird zu einer Seite mit den Schritten in der richtigen Reihenfolge, mit Platz für Fotos und Videos. Der Werker folgt ihr auf einem Tablet oder Bildschirm an der Linie und hakt jeden Schritt ab.',
      points: ['Hinweise zu Sicherheit, Lernpunkten und Qualität je Schritt', 'Station per QR-Code in der Fertigung öffnen', 'Anweisungen als PDF exportieren'],
      shot: { src: '/time-study/operator-screen.webp', w: 900, h: 900, alt: 'Werkerbildschirm mit den Schritten einer Arbeitsstation und Hinweisen zu Sicherheit und Qualität', caption: 'Werkerführung für eine Arbeitsstation.' },
      film: { key: 'firstday', src: '/time-study/firstday-film-720p.mp4', poster: '/time-study/firstday-film-poster.webp', duration: '2:08', title: 'Film: Erster Tag an der Linie', desc: 'Eine neue Mitarbeiterin an ihrem ersten Tag. Statt eines veralteten Ordners scannt sie einen QR-Code und folgt den Schritten aus der ausgetakteten Studie, mit einem Foto, wie es richtig aussieht. Ihr Hinweis geht direkt an den Arbeitsplaner, und die Anweisung wird überall aktualisiert.' }
    }
  ],
  more_title: 'Und mehr',
  more: [
    { icon: 'tune', title: 'Sensitivitätsanalyse', text: 'Sehen Sie, was passiert, wenn sich der Auftrag oder ein Element ändert, ohne die Studie anzufassen.' },
    { icon: 'groups', title: 'Personal & organisatorische Verluste', text: 'Wie viele Mitarbeiter Sie für Urlaub, Krankheit und Schulung zusätzlich zu dem Personal brauchen, das die Linie jeden Tag benötigt.' },
    { icon: 'call_split', title: 'Varianten & Produkte', text: 'Erfassen Sie, welche Produkte und Optionen es gibt und wie oft sie im Gesamtvolumen vorkommen.' },
    { icon: 'insights', title: 'Auswertungen & Planung', text: 'Dieselben Zahlen anders dargestellt, gruppiert nach übergeordneten Verben.' },
    { icon: 'difference', title: 'Studien vergleichen', text: 'Stellen Sie zwei Austaktungsstudien nebeneinander, bevor Sie eine Änderung einführen.' },
    { icon: 'admin_panel_settings', title: 'Benutzer & Rollen', text: 'Arbeitsplaner, Vertrieb, Produktion und Werker sehen jeweils, was sie brauchen.' }
  ],
  example_tag: 'Rechenbeispiel',
  example_title: 'Eine Demo-Linie, von Anfang bis Ende',
  example_desc: 'Die Screenshots auf dieser Seite stammen aus einer Demo-Studie. Unternehmen, Kunde, Personen und Beträge sind fiktiv.',
  example_facts: [
    { value: '48.000', label: 'LED-Fahrradleuchten in 20 Arbeitstagen' },
    { value: '8', label: 'Arbeitsstationen (7 in der Linie, 1 Logistik)' },
    { value: '7,18 s', label: 'Taktzeit' },
    { value: '22,2 %', label: 'Abtaktverlust' },
    { value: '1,18 €', label: 'Verkaufspreis pro Stück' }
  ],
  faq_tag: 'FAQ',
  faq_title: 'Fragen zu Zeitstudie und Linienabtaktung',
  faq: [
    { q: 'Was ist eine Zeitstudie?', a: 'Eine Zeitstudie ermittelt durch Messung oder Aufbau, wie lange eine Aufgabe dauert. In Time Study bauen Sie jeden Arbeitsschritt (ein Element) aus vorbestimmten Zeitcodes auf, sodass sich die Zeit aus der Methode ergibt und nicht aus einer Stoppuhrmessung.' },
    { q: 'Was ist die Taktzeit?', a: 'Die Taktzeit ist die verfügbare Zeit pro Stück, um den Auftrag zu erfüllen: die verfügbare Produktionszeit geteilt durch die benötigte Stückzahl. In der Demo-Linie ergeben 48.000 Stück in 20 Arbeitstagen eine Taktzeit von 7,18 Sekunden.' },
    { q: 'Was ist Abtaktverlust?', a: 'Abtaktverlust ist die Wartezeit auf einer Linie, weil nicht alle Stationen gleich lange brauchen. Time Study zeigt ihn je Station und für die gesamte Linie und färbt Stationen grün (unter 20 %), orange (20 bis 30 %) oder rot (über 30 %).' },
    { q: 'Wie berechnet Time Study die Stückkosten?', a: 'Die Software addiert Personal-, Maschinen- und Materialkosten pro Stück aus der ausgetakteten Linie, einschließlich Erholungs- und Verteilzeitzuschlag und bezahlter Wartezeit, und schlägt dann Gemeinkosten und Marge auf, um einen Verkaufspreis zu erhalten.' },
    { q: 'Können Werker die Software in der Fertigung nutzen?', a: 'Ja. Jede Arbeitsstation wird zu einer Arbeitsanweisung, der der Werker auf einem Tablet oder Bildschirm folgt, geöffnet per QR-Code, mit Hinweisen zu Sicherheit, Lernpunkten und Qualität je Schritt.' },
    { q: 'Für wen ist Time Study gedacht?', a: 'Für Industrial Engineers und Arbeitsplaner, Produktionsleiter und Vertriebsmitarbeiter, die eine belastbare Zeit und Kalkulation für Montage- und Produktionslinien brauchen.' }
  ],
  final_cta_title: 'Möchten Sie Ihre eigene Linie ausgetaktet sehen?',
  final_cta_desc: 'Bringen Sie eine echte Arbeitsablaufzerlegung mit, und wir zeigen Ihnen Taktzeit, Abtaktverlust und Stückkosten auf Ihrer eigenen Linie.',
  final_cta_button: 'Demo buchen',
  cross_link_text: 'Suchen Sie eher eine Einsatzplanung für Kolonnen?',
  cross_link_cta: 'TeamPlanner entdecken'
};

/* ---------------------------------------------------------------- TeamPlanner */

const tpCard = { src: '/teamplanner/job-card.webp', w: 625, h: 525, alt: 'Eine Auftragskarte mit Team, Kunde, Aufgabe, Transporter, Startzeit, Dauer und nummerierter Kolonne' };

export const TEAMPLANNER_DE: TpContent = {
  tag: 'TeamPlanner',
  title1: 'Planen Sie Menschen,',
  title2: 'keine Blöcke.',
  desc: 'Tagesplanung auf die Viertelstunde für Kolonnen im Außendienst: wer, wo, welcher Transporter, eingearbeitet oder nicht, heute da oder nicht. Alles auf einer Karte.',
  cta1: 'Demo mit Ihren eigenen Teams buchen',
  cta2: 'Den 3-Minuten-Film ansehen',
  hero_shot: { src: '/teamplanner/day-view.webp', w: 1440, h: 1420, alt: 'Tagesansicht in TeamPlanner: eine Spur pro Team mit Aufträgen, Kolonne, Transportern und einer roten Jetzt-Linie' },
  hero_caption: 'Die Tagesansicht: eine Spur pro Team, eine rote Linie für jetzt.',
  film_tag: 'Der Film',
  film_title: '3 Minuten: vom Chaos um 07:42 zum ruhigen Morgen.',
  film_note: 'Englischer Sprecher mit niederländischen Untertiteln. Alle Personen, Kunden und Daten im Film sind fiktiv.',
  contrast_tag: 'Der Unterschied',
  contrast_title1: 'Die meisten Tools planen Blöcke.',
  contrast_title2: 'TeamPlanner plant Menschen.',
  contrast_left: 'Ein typisches Planungstool',
  contrast_right: 'TeamPlanner',
  contrast: [
    ['Blöcke auf einer Zeitachse', 'Menschen, Teams und Transporter, auf die Viertelstunde'],
    ['Einen Block verschieben', 'Aufträge und Menschen ziehen: einfügen & nachschieben, Teilschichten, tauschen, rückgängig'],
    ['Fehler zeigen sich erst vor Ort', 'Warnt vorab: Einarbeitung, Konflikte, Abwesenheit, Doppelbuchung, voller Transporter'],
    ['Dasselbe Produkt für alle', 'Ihre Aufgaben, Regeln, Ansicht und Begriffe'],
    ['Die Planung endet bei der Planung', 'Tagesabschluss → Rechnungsentwurf']
  ],
  card_tag: 'Eine Karte',
  card_title: 'Eine Karte erzählt die ganze Geschichte',
  card_desc: 'Jeder Auftrag ist eine Karte auf der eigenen Spur des Teams, jeden Tag an derselben Stelle.',
  card_shot: tpCard,
  card_points: [
    'Team und Vorarbeiter, Kunde und Adresse',
    'Die Aufgabe, der Transporter, die Startzeit und die Dauer',
    'Nummerierte Kolonne: Position 0 ist der Vorarbeiter',
    'Wer abwesend ist, wird durchgestrichen, bleibt aber sichtbar',
    'Ein grüner Punkt, wenn der Auftrag voll besetzt ist',
    'Eine Verbindungslinie, wenn eine Kolonne zum nächsten Auftrag weiterzieht'
  ],
  drag_tag: 'Ziehen, ablegen, fertig',
  drag_title: 'Umplanen heißt ziehen',
  drag_desc: 'Ändern Sie den Tag so, wie Sie darüber denken: Auftrag verschieben, Person verschieben.',
  drag: [
    { icon: 'drag_pan', title: 'Ziehen zum Umplanen', text: 'Die neue Uhrzeit erscheint live und rastet auf die Viertelstunde ein.', shot: { src: '/teamplanner/drag-to-replan.webp', w: 1200, h: 1016, alt: 'Beim Ziehen eines Auftrags erscheint die neue Uhrzeit live' } },
    { icon: 'vertical_align_bottom', title: 'Einfügen & nachschieben', text: 'Halten Sie ↑ gedrückt und legen Sie einen Auftrag auf einen anderen: Er übernimmt dessen Platz, und der andere Auftrag rückt dahinter.', shot: { src: '/teamplanner/insert-and-push.webp', w: 1200, h: 729, alt: 'Einfügen und nachschieben: Der Auftrag übernimmt den Platz, der andere rückt dahinter' } },
    { icon: 'inbox', title: 'Aus der Ablage', text: 'Nicht eingeplante Mitarbeiter warten in einer Ablage. Ziehen Sie sie auf eine Kolonne, nur für diesen Tag oder dauerhaft. Rückgängig steht direkt in der Meldung.', shot: { src: '/teamplanner/tray-undo.webp', w: 1200, h: 686, alt: 'Eine Person aus der Ablage einplanen, mit Meldung zum Rückgängigmachen' } },
    { icon: 'schedule', title: 'Teilschichten', text: 'Schon eingeplant? Weisen Sie einen Teil der Schicht mit Stunden und Startzeit zu. Mit Strg-Ziehen setzen Sie jemanden zusätzlich auf einen zweiten Auftrag.', shot: { src: '/teamplanner/partial-shift.webp', w: 1200, h: 712, alt: 'Eine Teilschicht an jemanden vergeben, der an diesem Tag schon eingeplant ist' } },
    { icon: 'person_off', title: 'Anwesend / abwesend', text: 'Ein Klick nimmt jemanden vom Auftrag. Die Person bleibt sichtbar, durchgestrichen.', shot: { src: '/teamplanner/absent-one-click.webp', w: 1200, h: 583, alt: 'Ein Kolonnenmitglied mit einem Klick abwesend melden' } },
    { icon: 'swap_horiz', title: 'Tauschen & rückgängig', text: 'Tippen Sie auf zwei Positionsnummern, um die Plätze zu tauschen. Strg+Z oder Rückgängig bei Fehlern.', shot: tpCard }
  ],
  warn_tag: 'Bevor es vor Ort auffällt',
  warn_title: 'Es warnt Sie. Sie entscheiden.',
  warn_desc: 'TeamPlanner prüft jede Planung und zeigt Ihnen, was Aufmerksamkeit braucht, bevor die Kolonne losfährt.',
  warn: [
    { icon: 'report', title: 'Eine Problemliste', text: 'Jedes Problem im sichtbaren Zeitraum in einer Liste: nicht eingearbeitet, zwei Aufträge gleichzeitig, Vorarbeiter abwesend, Konflikt, Transporter voll. Ein Klick auf eine Zeile führt direkt dorthin. Gelöste Probleme verschwinden.', shot: { src: '/teamplanner/problem-box.webp', w: 700, h: 525, alt: 'Problemliste mit jedem Planungsproblem im sichtbaren Zeitraum' } },
    { icon: 'school', title: 'Qualifikationsmatrix', text: 'Pro Person und pro Aufgabe: in Einarbeitung, Einsteiger oder Profi. Sie hebt hervor, wer weniger als drei Aufgaben auf Profi-Niveau beherrscht.', shot: { src: '/teamplanner/competence-matrix.webp', w: 1440, h: 900, alt: 'Qualifikationsmatrix pro Person und Aufgabe: Einarbeitung, Einsteiger oder Profi' } },
    { icon: 'diversity_3', title: 'Konflikte & Vorlieben', text: 'Halten Sie fest, wer nicht zusammenarbeiten sollte und wer gerne zusammenarbeitet.', shot: { src: '/teamplanner/conflict-grid.webp', w: 1440, h: 800, alt: 'Raster für Konflikte und Vorlieben: wer nicht oder gerne zusammenarbeitet' } },
    { icon: 'rule', title: 'Fünf Regelprüfungen', text: 'Qualifikation, Konflikt, Anwesenheit, Stunden und Kapazität des Transporters. Schalten Sie jede Regel ein oder aus, legen Sie die Reihenfolge fest und wählen Sie nacheinander oder parallel.', shot: { src: '/teamplanner/rule-checks.webp', w: 1440, h: 560, alt: 'Die fünf Regelprüfungen mit Reihenfolge und Ein/Aus-Schalter' } }
  ],
  crews_tag: 'Für echte Kolonnen gebaut',
  crews_title: 'Für Kolonnen mit Vorarbeiter, fester Reihenfolge und Transporter',
  crews: [
    { icon: 'groups', title: 'Teams', text: 'Ein Team besteht aus einem Vorarbeiter, einer festen Reihenfolge der Kolonne und einem Transporter mit Sitzplätzen, sodass eine ganze Kolonne mit einem Klick auf einem Auftrag steht.', shot: { src: '/teamplanner/team-edit.webp', w: 1440, h: 671, alt: 'Team-Einstellungen: Vorarbeiter, Reihenfolge der Kolonne und Transporter' } },
    { icon: 'event_available', title: 'Arbeitstage & Abwesenheiten', text: 'Arbeitstage pro Person, wechselnde Wochen und Abwesenheiten, auch für einen Teil des Tages: Der Auftrag teilt sich von selbst.', shot: { src: '/teamplanner/employee-work-days.webp', w: 1440, h: 699, alt: 'Arbeitstage, wechselnde Wochen und Abwesenheiten eines Mitarbeiters' } },
    { icon: 'badge', title: 'Anwesenheit für die Personalabteilung', text: 'Anwesenheits- und Abwesenheitstage sowie die Anwesenheitsquote pro Person.', shot: { src: '/teamplanner/attendance-hr.webp', w: 1440, h: 900, alt: 'Registerkarte Anwesenheit mit Anwesenheits- und Abwesenheitstagen' } }
  ],
  crews_extra: 'Außerdem: eine Reservekolonne, Wechsel zwischen Teams pro Tag, Woche oder Monat und Praktikanten mit Start- und Enddatum.',
  invoice_tag: 'Vom Plan zur Rechnung',
  invoice_title: 'Der Tag endet mit einem Rechnungsentwurf',
  invoice: [
    { icon: 'nightlight', title: 'Tagesabschluss', text: 'Markieren Sie jeden Auftrag als erledigt oder nicht erledigt, und wählen Sie für den Rest gleich einen neuen Termin.', shot: { src: '/teamplanner/evening-close.webp', w: 1440, h: 640, alt: 'Tagesabschluss: Aufträge als erledigt oder nicht erledigt markieren' } },
    { icon: 'receipt_long', title: 'Rechnungsentwürfe', text: 'Ein erledigter Auftrag wird zum Rechnungsentwurf, wenn die Abrechnung aktiviert ist, kalkuliert mit Ihren Sätzen für Ressourcen und Rollen.', shot: { src: '/teamplanner/draft-invoices.webp', w: 1440, h: 640, alt: 'Rechnungsentwürfe aus erledigten Aufträgen' } },
    { icon: 'monitoring', title: 'Kapazität', text: 'Geplant gegenüber verfügbar pro Tag, in Prozent. Rund 80 bis 85 % sind ideal.', shot: { src: '/teamplanner/capacity-week.webp', w: 1440, h: 520, alt: 'Kapazität pro Tag: geplant gegenüber verfügbar' } },
    { icon: 'map', title: 'Karte & Arbeitsanweisungen', text: 'Aufträge, Kolonnen und Fahrzeuge auf einer Karte, dazu Arbeitsanweisungen pro Team als PDF mit geschätzter Fahrzeit zwischen den Aufträgen.', shot: { src: '/teamplanner/map.webp', w: 1440, h: 760, alt: 'Karte mit Aufträgen, Kolonnen und Fahrzeugen' } }
  ],
  you_tag: 'Rund um Sie gebaut',
  you_title: 'Wir passen uns Ihnen an. Nicht umgekehrt.',
  you: [
    { icon: 'translate', title: 'Ihre Begriffe, Ihre Regeln', text: 'Ihre Aufgaben, Objekte, Elemente und Saisons, Ihre Regeln, Ihr Kapazitätspuffer, auf Niederländisch oder Englisch.', shot: { src: '/teamplanner/vocabulary-elements.webp', w: 1440, h: 520, alt: 'Ihr eigenes Vokabular: Elemente aus Code, Verb und Objekt' } },
    { icon: 'dashboard_customize', title: 'Ihre Plantafel', text: 'Ihr Layout der Plantafel, das auch den Wandmonitor steuert.', shot: { src: '/teamplanner/board-layout.webp', w: 1440, h: 720, alt: 'Layout der Plantafel und des Wandmonitors' } },
    { icon: 'rate_review', title: 'Ihr Feedback', text: 'Machen Sie einen Screenshot, zeichnen Sie darauf und senden Sie ihn ab. Aus Ihrem Feedback werden neue Funktionen.', shot: { src: '/teamplanner/feedback-draw.webp', w: 1440, h: 872, alt: 'Feedback: Screenshot aufnehmen, darauf zeichnen und senden' } }
  ],
  roles_title: 'Rollen',
  roles: [
    ['Admin', 'Voller Zugriff'],
    ['Planer', 'Plant Aufträge, Mitarbeiter und Transporter'],
    ['Coach (Vorarbeiter)', 'Sieht die eigenen Aufträge auf dem Smartphone'],
    ['Personal', 'Anwesenheit, ohne Preise, kann keine Aufträge verschieben'],
    ['Monitor', 'Wandbildschirm, nur Lesezugriff']
  ],
  timeline_title: 'Neueste Updates',
  timeline: [
    ['Sept. 2026', 'Update nach Kundenfeedback: Anwesenheitstafel, Rolle Personal, Auftragsfilter'],
    ['Okt. 2026', 'Neue Planung und Anwesenheit: nummerierte Plätze in der Kolonne, Anwesenheitstafel'],
    ['Nov. 2026', 'Handbuch NL/EN und Hilfe in der App']
  ],
  faq_tag: 'FAQ',
  faq_title: 'Fragen zu TeamPlanner',
  faq: [
    { q: 'Was ist TeamPlanner?', a: 'TeamPlanner ist eine Software für die Tagesplanung von Kolonnen im Außendienst. Sie plant Mitarbeiter, Teams und Transporter auf die Viertelstunde und zeigt auf einer Karte, wer wo arbeitet, mit welchem Transporter, ob die Person eingearbeitet ist und ob sie heute da ist.' },
    { q: 'Für wen ist TeamPlanner gedacht?', a: 'Für Planer und Disponenten, Koordinatoren von Inklusionsbetrieben und Werkstätten, Betriebe für Grünpflege und Gebäudereinigung sowie die Geschäftsführung, Buchhaltung und Personalabteilung, die mit ihnen zusammenarbeiten.' },
    { q: 'Verhindert TeamPlanner Planungsfehler?', a: 'Die Software warnt Sie, bevor Fehler vor Ort ankommen: fehlende Einarbeitung, Konflikte, Abwesenheiten, Doppelbuchungen und volle Transporter erscheinen in einer Problemliste. Sie entscheiden, was zu tun ist.' },
    { q: 'Können Vorarbeiter die Software auf dem Handy nutzen?', a: 'Ja. Vorarbeiter sehen ihre eigenen Aufträge auf dem Smartphone. Planer arbeiten auf der vollständigen Plantafel, und eine Ansicht mit reinem Lesezugriff kann auf einem Wandmonitor laufen.' },
    { q: 'Kann TeamPlanner Rechnungen erstellen?', a: 'Wenn die Abrechnung aktiviert ist, wird ein Auftrag, der im Tagesabschluss als erledigt markiert wurde, zum Rechnungsentwurf, kalkuliert mit Ihren Sätzen für Ressourcen und Rollen.' },
    { q: 'Welche Sprachen werden unterstützt?', a: 'Niederländisch und Englisch.' }
  ],
  final_cta_title: 'Buchen Sie eine Demo mit Ihren eigenen Teams.',
  final_cta_desc: 'Bringen Sie Ihre Kolonnen, Ihre Transporter und Ihre Woche mit. Wir zeigen Ihnen, wie das in TeamPlanner aussieht.',
  final_cta_button: 'Demo buchen',
  contact_line: 'Ives De Saeger · ives@p41.be · +32 496/16.65.54',
  cross_link_text: 'Möchten Sie stattdessen eine Montagelinie austakten?',
  cross_link_cta: 'Time Study entdecken'
};

/* ---------------------------------------------------------------- About: book */

export const FILM_TRANSCRIPTS_DE = {
  linebalance: 'Achtundvierzigtausend Fahrradleuchten. Zwanzig Arbeitstage. Sieben Mitarbeiter an der Linie. Auf dem Papier passt es. Aber die Zahlen gehen nicht auf. Vor der Verpackung stauen sich die Leuchten, und weiter hinten wartet jemand auf Arbeit. In diesem Tempo fehlen am zwanzigsten Tag noch zehntausend Leuchten. Alle sind beschäftigt. Niemand ist langsam. Wo bleiben also die Sekunden? Sie raten nicht. Sie messen. Jede Aufgabe wird in Grundbewegungen zerlegt: flachen Karton nehmen, Laschen falten. Jede Bewegung hat eine Standardzeit. Einen Karton zu falten dauert also 3,78 Sekunden. Eine Zeit, die Sie vertreten können, ohne Streit über eine Stoppuhr. Ordnen Sie jede Aufgabe ihrer Station zu, und die Linie zeichnet sich von selbst. Da ist es: Die Verpackung braucht fast elf Sekunden pro Leuchte. Die anderen warten darauf. Fast die Hälfte der bezahlten Zeit geht mit Warten verloren, und die Software warnt: fünfundzwanzig Tage für einen Auftrag von zwanzig. Eine lange Reihe bestimmt das Tempo der ganzen Linie. Verschieben Sie also die Arbeit, nicht den Liefertermin. Die Aufgaben am Umkarton gehen zur Verpackung. Für einen Moment wird es dort noch schlimmer. Dann bekommt die Verpackung ein zweites Paar Hände: die Person, die am Ende der Linie gewartet hat. Eine Aufgabe liegt noch auf der falschen Seite. Ziehen Sie sie zum anderen Werker, bis beide gleichzeitig fertig sind. Jeder Balken unter der Taktlinie. Sechzehn Tage statt fünfundzwanzig. Dieselben sieben Mitarbeiter. Dieselben Aufgaben. Die Taktzeit sinkt von 11,3 auf 7,2 Sekunden, und die Ausbringung pro Tag steigt um mehr als die Hälfte. Zurück in der Halle. Die siebte Person war nie das Problem. Sie stand einfach am falschen Platz. Der Stau ist weg, und alle achtundvierzigtausend Leuchten sind in gut sechzehn Tagen fertig. Fast vier Tage Puffer. Messen Sie die Sekunden. Takten Sie die Linie aus. Liefern Sie pünktlich. Möchten Sie das an Ihrer eigenen Linie sehen? Sprechen Sie mit P41.',
  price: 'Dieselbe Linie, dieselben sieben Mitarbeiter. Jetzt will ein Einkäufer achtundvierzigtausend Leuchten, vier von zehn davon als Plus-Version mit USB-Kabel. Und den Preis bis morgen. Normalerweise heißt das: eine Tabellenkalkulation und ein Bauchgefühl. Zu hoch, und der Auftrag ist weg. Zu niedrig, und Sie verlieren an jeder Leuchte Geld. In der Software hat jede Aufgabe bereits ihre Zeit aus der Zeitstudie. Die Plus-Version bekommt einen zusätzlichen Schritt: das USB-Kabel. Die Software rechnet ihn für genau diese vierzig Prozent der Kartons. Und hier liegt der Haken. Dieser kleine Schritt landet bei der Verpackung, und nun läuft die ganze Linie mit acht Sekunden pro Leuchte. Jede Station wartet darauf. Maschinen und Material kommen aus der Datenbank, mit ihren Sätzen. Das Kabel geht mit null Komma vier pro Leuchte ein, weil nur die Plus-Version eines bekommt. Dann bauen sich die Kosten Zeile für Zeile auf. Die Arbeit selbst: vierzig Cent pro Leuchte. Aber wer an den schnelleren Stationen steht, wartet auf die langsamste, und auch dieses Warten wird bezahlt: elf Cent pro Leuchte. Eine Tabellenkalkulation vergisst das. Zuschläge, Maschinen, Material, Gemeinkosten und Marge dazu: ein Euro siebzehn pro Leuchte. Auf der Linie, wie sie vor der Austaktung war, würde allein das Warten neununddreißig Cent pro Leuchte kosten, und der Preis läge bei einem Euro achtundfünfzig. Abtaktverlust ist kein Prozentsatz. Er ist Geld. Und wenn der Einkäufer zehntausend Leuchten mehr möchte? Hundertzweiundzwanzig Stunden mehr Arbeit. Eine Aufgabe eine Sekunde langsamer? Zwei Komma drei Prozent mehr, auf jede Leuchte. Und jeder sieht seinen Teil. Der Arbeitsplaner, der die Arbeit bewertet, sieht nie einen Lohnsatz. Der Vertrieb sieht den Preis, kann aber keine einzige Sekunde ändern. Der Preis, bis morgen. Und jeder Cent erklärt. Möchten Sie Ihren nächsten Auftrag so kalkulieren? Sprechen Sie mit P41.',
  firstday: 'Montag, erster Tag an Station zwei. Eine Kollegin zeigt ihr, wie der Stecker eingesetzt wird, und schaut zu, wie sie es selbst versucht. Ein paar Zyklen später arbeitet sie allein. Sie greift zum Ordner, um den nächsten Schritt nachzusehen. Das Foto zeigt noch den alten Aufbau. Aber der Stecker sitzt nicht ganz. Zwei Stationen weiter wird der Test rot. Die ausgetaktete Linie kennt jeden Schritt bereits, in der richtigen Reihenfolge. Warum steht die Anweisung dann auf Papier? In der Software ist die ausgetaktete Studie die Arbeitsanweisung. Jede Station wird zu einer Seite: die Schritte in Reihenfolge, mit Sicherheit, Qualität und einem Foto. Ein Klick erzeugt einen QR-Code für die Linie. Sie scannt den Code an ihrer eigenen Station. Schritt für Schritt, mit einem Bild, wie es richtig aussieht. Sicherheit, Lernpunkt und Qualität, immer an derselben Stelle. Der Stecker muss einrasten, und ein leichter Zug prüft es. Fertig, weiter zum nächsten. Diesmal rastet der Stecker ein. Am Prüfstand: grün. Gegen zehn Uhr bemerkt sie etwas, das niemand aufgeschrieben hatte: Das Kabel klemmt hinter der Rippe. Sie kreist es auf dem Foto ein und sendet es ab. Ihr Hinweis landet beim Arbeitsplaner, samt Zeichnung. Ein Lernpunkt kommt zum Element hinzu, und der Hinweis wird als umgesetzt markiert. Auf ihrem Tablet ändert sich die Anweisung mit, ebenso in jeder Studie, die dieses Element verwendet. Später am Vormittag läuft die Linie in ihrem Takt. Der Ordner bleibt zu. Eine Quelle. Jede Station. Immer aktuell. Möchten Sie das an Ihrer eigenen Linie? Sprechen Sie mit P41.'
};

export const TEAMPLANNER_TRANSCRIPT_DE = 'Viertel vor acht. Jemand ist krank, ein Transporter fällt aus, und jede Kolonne muss um acht unterwegs sein. Die meisten Planungstools zeigen Ihnen Blöcke. Eine Farbe, ein Name, ein Balken auf einer Zeitachse. Aber ein Block weiß nicht, wer krank ist. Oder wer eingearbeitet ist. Oder ob der Transporter voll ist. TeamPlanner plant keine Blöcke. TeamPlanner plant Menschen. Jedes Team hat seine eigene Spur, jeden Tag an derselben Stelle. Auf die Viertelstunde genau. Eine Karte sagt alles: welches Team, welcher Kunde, wo, was zu tun ist, welcher Transporter, welche Uhrzeit, wie lange. Und wer heute nicht da ist. Grün heißt voll besetzt. Rosa braucht Aufmerksamkeit. Und die Linie zeigt, wie die Kolonne nach der Mittagspause zum nächsten Kunden weiterzieht. Etwas verschiebt sich? Ziehen Sie den Auftrag. Sie sehen sofort die neue Uhrzeit, und sie rastet auf die Viertelstunde ein. Legen Sie ihn auf einen anderen Auftrag, und der Rest rückt sauber nach. Jemand hat noch keine Arbeit? Ziehen Sie ihn aus der Ablage auf eine Kolonne. Einen halben Tag hier, einen halben Tag dort? Halten Sie Strg gedrückt und wählen Sie die Stunden. Reihenfolge tauschen? Zweimal tippen. Fehler gemacht? Ein Klick zurück. Jemanden für eine Aufgabe eingeplant, für die er nicht eingearbeitet ist? TeamPlanner erkennt es sofort. Denn Sie halten fest, was jede Person kann: in Einarbeitung, Einsteiger oder Profi. Und Sie sehen sofort, wer noch Entwicklungspotenzial hat. Und wer besser nicht zusammenarbeitet, oder wer am besten zusammenarbeitet. Alles, was nicht passt, steht in einer Liste. TeamPlanner warnt, blockiert aber nie. Sie entscheiden. Jemand krank? Ein Klick. Die Person bleibt sichtbar, ist aber vom Auftrag genommen. Ein Team besteht aus einem Vorarbeiter, einer festen Kolonne und einem Transporter. Mitarbeiter, die zwischen Teams wechseln, richten Sie einmal ein. Arbeitstage, wechselnde Wochen, ein halber Tag frei: Die Planung passt sich selbst an. Siebzehn Uhr. Sie schließen den Tag ab. Nicht fertig geworden? Wählen Sie gleich einen neuen Tag. Jeder erledigte Auftrag wird sofort zum Rechnungsentwurf, kalkuliert mit Ihren eigenen Sätzen für Ressourcen und Rollen. Und Sie sehen auf einen Blick, ob die Woche zu voll ist und wo Ihre Teams heute unterwegs sind. Ihre Begriffe, Ihre Aufgaben, Ihre Regeln, Ihr Layout. TeamPlanner spricht Ihre Sprache: Ihre eigenen Begriffe, Ihre eigene Arbeitsweise. Fehlt Ihnen etwas? Klicken Sie auf Feedback, zeichnen Sie darauf, senden Sie ab. Wir hören zu und bauen es ein. Kein Produkt, das stillsteht, sondern ein Partner, der mit Ihnen wächst. Der Unterschied? Andere Tools planen Zeit. TeamPlanner plant Ihre Mitarbeiter. Morgen um Viertel vor acht? Ruhe. Fragen Sie eine Demo an, mit Ihren eigenen Teams.';
