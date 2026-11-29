// French page copy (fr / fr-BE) for the pages whose copy lives outside the Ui dictionary.
// Strings use double quotes because French uses many apostrophes.
// Image and video src, sizes, ids, icons and keys are identical to the English versions.
// Never name or show licensed time standards or their code tables.

import type { TsContent } from '../../pages/time-study/time-study.content';
import type { TpContent } from '../../pages/teamplanner/teamplanner.content';

// ---------------------------------------------------------------------------
// Time Study (/fr/time-study)
// ---------------------------------------------------------------------------

export const TIME_STUDY_FR: TsContent = {
  tag: "Logiciel d'étude des temps & d'équilibrage de ligne",
  title1: "Du chronométrage au",
  title2: "coût standard,",
  title3: "dans un seul outil.",
  desc: "Time Study transforme le travail de votre ligne en un seul jeu de données. Vous en tirez le temps takt, la perte d'équilibrage par poste, le prix de revient par pièce et les instructions de travail pour l'opérateur. Modifiez une activité, et tout se met à jour.",
  cta1: "Réserver une démo",
  cta2: "Voir le film de 2 minutes",
  hero_alt: "Graphique d'équilibrage des postes dans Time Study : une barre par poste de travail face à la ligne du takt",
  hero_caption: "Équilibrage des postes : chaque poste face à la ligne du takt.",
  facts: [
    { value: "3", label: "étapes : base de données, élément, étude" },
    { value: "1", label: "jeu de données pour le temps, le coût et les instructions" },
    { value: "2D + 3D", label: "implantation de l'atelier avec trajets de déplacement" }
  ],
  video_tag: "Une histoire P41",
  video_title: "Où passent les secondes ?",
  video_desc: "48 000 feux de vélo, 20 jours ouvrables, sept personnes. Découvrez comment une étude des temps et une ligne équilibrée font passer le temps takt de 11,3 à 7,2 secondes, avec les mêmes personnes et les mêmes tâches.",
  transcript_label: "Lire la transcription",
  film_note: "Voix off en anglais, sous-titres en néerlandais. Simulation illustrative avec une entreprise fictive et des chiffres issus d'une étude de démonstration dans le logiciel.",
  video_note: "Voix off en anglais, sous-titres en néerlandais. Simulation illustrative d'une ligne fictive ; les chiffres proviennent d'une étude de démonstration dans le logiciel.",
  how_tag: "Fonctionnement",
  how_title1: "Trois parties qui",
  how_title2: "s'appuient l'une sur l'autre.",
  how_desc: "Vous les remplissez dans cet ordre. Chaque partie réutilise ce que vous avez saisi dans la précédente : rien n'est tapé deux fois.",
  steps: [
    { n: "01", icon: "database", title: "Base de données", text: "Vos données de base : codes de temps prédéterminés, taux, listes de mots, clients, unités d'activité et utilisateurs." },
    { n: "02", icon: "build", title: "Éléments", text: "Une action, par exemple « visser le circuit imprimé avec 2 vis ». Vous la construisez à partir de codes, et le temps en découle. Vous ne tapez aucun temps." },
    { n: "03", icon: "bar_chart", title: "Étude d'équilibrage & de coût", text: "Les éléments répartis sur les postes de travail, avec temps takt, perte d'équilibrage, prix de revient et instructions de travail." }
  ],
  element_shot_alt: "Éditeur d'éléments dans Time Study : sujet, verbe et objet forment le nom de l'élément",
  element_shot_caption: "Un élément est nommé à partir de mots fixes (sujet, verbe, objet), pour que la même action porte partout le même nom.",
  features_tag: "Ce que vous obtenez",
  features_title1: "Tout ce dont une étude de ligne a besoin,",
  features_title2: "au même endroit.",
  features: [
    {
      id: "balance", icon: "bar_chart", tag: "Équilibrage de ligne",
      title: "Voyez immédiatement si votre ligne est équilibrée",
      text: "Chaque barre représente un poste de travail, la ligne pointillée le temps takt. Dès que vous déplacez une activité vers un autre poste, le graphique, les résultats et le coût sont recalculés.",
      points: ["Une couleur par poste : vert sous 20 % de perte, orange de 20 à 30 %, rouge au-delà de 30 %", "Plusieurs opérateurs sur un même poste ont chacun leur propre barre", "Les postes logistiques et parallèles sont affichés, mais exclus du takt et de la perte d'équilibrage"],
      shot: { src: "/time-study/station-balance-chart.webp", w: 960, h: 675, alt: "Graphique d'équilibrage des postes avec ligne du takt et perte d'équilibrage par poste", caption: "Ligne de démonstration : takt de 7,18 s, perte d'équilibrage par poste." }
    },
    {
      id: "cost", icon: "payments", tag: "Prix de revient",
      title: "Du temps au prix de revient et au prix de vente par pièce",
      text: "Le personnel, les machines et les matières viennent de la même étude. Le coût du personnel est réparti entre temps productif et temps d'attente payé dû à la perte d'équilibrage, pour que le coût corresponde au temps standard.",
      points: ["Majoration pour repos et besoins personnels par activité, évaluée selon la charge physique, la charge mentale et l'environnement", "Frais généraux et marge en plus du coût direct", "Comparez l'étude avec un autre équilibrage avant de décider"],
      shot: { src: "/time-study/cost-price-per-unit.webp", w: 1400, h: 1086, alt: "Prix de revient par pièce : personnel, machines, matières, frais généraux, marge et prix de vente", caption: "Ligne de démonstration : coût direct 0,98 €, prix de vente 1,18 € par pièce." },
      film: { key: "price", src: "/time-study/price-film-720p.mp4", poster: "/time-study/price-film-poster.webp", duration: "2:17", title: "Film : Le prix pour demain", desc: "Un acheteur veut 48 000 feux, dont quatre sur dix avec un câble USB, et un prix pour demain. Découvrez comment l'étude transforme chaque seconde en un prix de 1,17 € par feu, et pourquoi le temps d'attente payé dû à la perte d'équilibrage, c'est de l'argent bien réel : 11 centimes par feu sur la ligne équilibrée, 39 centimes avant." }
    },
    {
      id: "gantt", icon: "view_timeline", tag: "Gantt",
      title: "Qui fait quoi, et dans quel ordre",
      text: "Chaque ligne est un opérateur, le temps s'écoule de gauche à droite et chaque barre est une activité. Vous voyez le temps d'attente et le chemin critique qui détermine le temps du poste, et vous pouvez glisser une barre vers un autre opérateur.",
      points: ["L'attente d'une autre activité apparaît sous forme de barre hachurée", "Le chemin critique est marqué en rouge", "Glissez pour réordonner dans une ligne ou pour confier le travail à un autre opérateur"],
      shot: { src: "/time-study/gantt-operators.webp", w: 1400, h: 594, alt: "Vue Gantt d'un poste de travail avec deux opérateurs, temps d'attente et chemin critique", caption: "Poste 6 avec deux opérateurs : le goulot reste sous le takt." }
    },
    {
      id: "workforms", icon: "compare_arrows", tag: "Formes d'organisation",
      title: "Organisez la même ligne de différentes façons",
      text: "Le travail ne change pas, seulement qui fait quoi et quand. Time Study calcule la ligne pour chaque forme d'organisation du travail, côte à côte, pour comparer la production, l'effectif et la capacité inutilisée avant de changer quoi que ce soit dans l'atelier.",
      points: ["Flux continu, déphasé et bucket brigade à côté des activités actuelles", "Pièces par jour, temps de cycle, effectif et taux d'occupation par forme d'organisation", "Des variantes avec leur propre fréquence, pour un vrai mix de production"],
      shot: { src: "/time-study/workform-comparison.webp", w: 1400, h: 797, alt: "Comparaison des formes d'organisation : pièces par jour, cycle, effectif et taux d'occupation pour chaque façon de travailler", caption: "Ligne de démonstration : 3 027 pièces par jour aujourd'hui, 4 234 en flux continu avec 10 personnes au lieu de 9." }
    },
    {
      id: "layout", icon: "view_in_ar", tag: "Implantation",
      title: "Dessinez la ligne dans l'atelier, en 2D et en 3D",
      text: "Les postes, les machines et les matières viennent de l'étude. Vous les faites glisser à leur place et voyez aussitôt les trajets et le temps de déplacement. Les modifications de l'étude se répercutent dans les deux vues.",
      points: ["Plan d'atelier en 2D et vue d'usine en 3D", "Trajets des opérateurs et des matières entre les postes", "Placez les postes en lignes ou en U en un clic"],
      shot: { src: "/time-study/layout-3d-factory.webp", w: 1400, h: 912, alt: "Implantation 3D de la ligne de démonstration avec postes, opérateurs et trajets de déplacement", caption: "La ligne de démonstration dans la vue d'usine en 3D." }
    },
    {
      id: "instructions", icon: "fact_check", tag: "Instructions de travail",
      title: "L'étude devient l'instruction de travail",
      text: "Chaque poste devient une page avec les étapes dans l'ordre, et de la place pour des photos et des vidéos. L'opérateur la suit sur une tablette ou un écran au bord de la ligne et coche chaque étape réalisée.",
      points: ["Sécurité, points d'apprentissage et remarques qualité pour chaque étape", "Ouvrez un poste par QR code, directement dans l'atelier", "Exportez les instructions en PDF"],
      shot: { src: "/time-study/operator-screen.webp", w: 900, h: 900, alt: "Écran opérateur avec les étapes d'un poste de travail et les remarques sécurité et qualité", caption: "Écran opérateur pour un poste de travail." },
      film: { key: "firstday", src: "/time-study/firstday-film-720p.mp4", poster: "/time-study/firstday-film-poster.webp", duration: "2:08", title: "Film : Premier jour sur la ligne", desc: "Une nouvelle opératrice, le jour de sa prise de poste. Au lieu d'un classeur dépassé, elle scanne un QR code et suit les étapes de l'étude équilibrée, avec une photo de ce qu'est un travail bien fait. Sa remarque arrive directement chez l'ingénieur, et l'instruction se met à jour partout." }
    }
  ],
  more_title: "Et aussi",
  more: [
    { icon: "tune", title: "Analyse de sensibilité", text: "Voyez ce qui se passe si la commande ou un élément change, sans toucher à l'étude." },
    { icon: "groups", title: "Effectifs & pertes d'organisation", text: "Combien de personnes employer pour couvrir congés, maladies et formations, en plus de l'effectif dont la ligne a besoin chaque jour." },
    { icon: "call_split", title: "Variantes & produits", text: "Indiquez quels produits et options existent, et à quelle fréquence ils apparaissent dans le volume total." },
    { icon: "insights", title: "Analyses & plan", text: "Les mêmes chiffres présentés autrement, regroupés par verbes de haut niveau." },
    { icon: "difference", title: "Comparer des études", text: "Mettez deux études d'équilibrage côte à côte avant de déployer un changement." },
    { icon: "admin_panel_settings", title: "Utilisateurs & rôles", text: "Ingénieurs, commerciaux, production et opérateurs voient chacun ce dont ils ont besoin." }
  ],
  example_tag: "Exemple chiffré",
  example_title: "Une ligne de démonstration, du début à la fin",
  example_desc: "Les captures d'écran de cette page proviennent d'une étude de démonstration. L'entreprise, le client, les personnes et les montants sont fictifs.",
  example_facts: [
    { value: "48 000", label: "feux de vélo LED en 20 jours ouvrables" },
    { value: "8", label: "postes de travail (7 sur la ligne, 1 logistique)" },
    { value: "7,18 s", label: "temps takt" },
    { value: "22,2 %", label: "perte d'équilibrage" },
    { value: "1,18 €", label: "prix de vente par pièce" }
  ],
  faq_tag: "FAQ",
  faq_title: "Questions sur l'étude des temps et l'équilibrage de ligne",
  faq: [
    { q: "Qu'est-ce qu'une étude des temps ?", a: "Une étude des temps mesure ou construit la durée d'une tâche. Dans Time Study, vous construisez chaque action (un élément) à partir de codes de temps prédéterminés : le temps découle de la méthode, et non d'une lecture de chronomètre." },
    { q: "Qu'est-ce que le temps takt ?", a: "Le temps takt (takt time) est le temps disponible par pièce pour honorer la commande : le temps de production disponible divisé par le nombre de pièces à produire. Sur la ligne de démonstration, 48 000 pièces en 20 jours ouvrables donnent un temps takt de 7,18 secondes." },
    { q: "Qu'est-ce que la perte d'équilibrage ?", a: "La perte d'équilibrage est le temps d'inactivité sur une ligne, parce que les postes n'ont pas tous besoin du même temps. Time Study l'affiche par poste et pour toute la ligne, et colore les postes en vert (sous 20 %), orange (de 20 à 30 %) ou rouge (au-delà de 30 %)." },
    { q: "Comment Time Study calcule-t-il le prix de revient ?", a: "Il additionne le coût du personnel, des machines et des matières par pièce à partir de la ligne équilibrée, majoration pour repos et besoins personnels et temps d'attente payé compris, puis ajoute les frais généraux et la marge pour obtenir un prix de vente." },
    { q: "Les opérateurs peuvent-ils l'utiliser dans l'atelier ?", a: "Oui. Chaque poste de travail devient une instruction de travail que l'opérateur suit sur une tablette ou un écran, ouverte par QR code, avec des remarques de sécurité, d'apprentissage et de qualité pour chaque étape." },
    { q: "À qui s'adresse Time Study ?", a: "Aux ingénieurs industriels (méthodes), aux responsables de production et aux commerciaux qui ont besoin d'un temps et d'un prix de revient défendables pour leurs lignes d'assemblage et de production." }
  ],
  final_cta_title: "Envie de voir votre propre ligne équilibrée ?",
  final_cta_desc: "Apportez une vraie décomposition du travail : nous vous montrerons le temps takt, la perte d'équilibrage et le coût unitaire sur votre propre ligne.",
  final_cta_button: "Réserver une démo",
  cross_link_text: "Vous cherchez plutôt à planifier des équipes terrain ?",
  cross_link_cta: "Découvrir TeamPlanner"
};

// ---------------------------------------------------------------------------
// TeamPlanner (/fr/teamplanner)
// ---------------------------------------------------------------------------

const TP_SHOTS_FR = {
  day: { src: "/teamplanner/day-view.webp", w: 1440, h: 1420, alt: "Vue journalière de TeamPlanner : une ligne par équipe avec interventions, équipe, camionnettes et une ligne rouge pour l'heure actuelle" },
  card: { src: "/teamplanner/job-card.webp", w: 625, h: 525, alt: "Une fiche d'intervention avec équipe, client, tâche, camionnette, heure de début, durée et équipe numérotée" },
  drag: { src: "/teamplanner/drag-to-replan.webp", w: 1200, h: 1016, alt: "En faisant glisser une intervention, la nouvelle heure s'affiche en direct" },
  insert: { src: "/teamplanner/insert-and-push.webp", w: 1200, h: 729, alt: "Insérer et décaler : l'intervention prend le créneau et l'autre intervention passe après" },
  tray: { src: "/teamplanner/tray-undo.webp", w: 1200, h: 686, alt: "Placer une personne depuis le bac des non-affectés, avec un message pour annuler" },
  partial: { src: "/teamplanner/partial-shift.webp", w: 1200, h: 712, alt: "Affecter une partie de journée à une personne déjà planifiée ce jour-là" },
  absent: { src: "/teamplanner/absent-one-click.webp", w: 1200, h: 583, alt: "Marquer un membre de l'équipe absent en un clic" },
  problems: { src: "/teamplanner/problem-box.webp", w: 700, h: 525, alt: "Liste des problèmes reprenant chaque souci de planification sur la période affichée" },
  competence: { src: "/teamplanner/competence-matrix.webp", w: 1440, h: 900, alt: "Matrice de compétences par personne et par tâche : en formation, débutant ou professionnel" },
  conflicts: { src: "/teamplanner/conflict-grid.webp", w: 1440, h: 800, alt: "Grille des conflits et affinités : qui ne doit pas travailler ensemble, qui aime travailler ensemble" },
  rules: { src: "/teamplanner/rule-checks.webp", w: 1440, h: 560, alt: "Les cinq contrôles de règles, avec leur ordre et leur interrupteur marche/arrêt" },
  team: { src: "/teamplanner/team-edit.webp", w: 1440, h: 671, alt: "Paramètres d'équipe : coach, ordre de l'équipe et camionnette" },
  workdays: { src: "/teamplanner/employee-work-days.webp", w: 1440, h: 699, alt: "Jours de travail d'un collaborateur, semaines alternées et périodes d'absence" },
  hr: { src: "/teamplanner/attendance-hr.webp", w: 1440, h: 900, alt: "Onglet des présences avec jours de présence et d'absence" },
  evening: { src: "/teamplanner/evening-close.webp", w: 1440, h: 640, alt: "Clôture du soir : marquer les interventions comme terminées ou non terminées" },
  invoices: { src: "/teamplanner/draft-invoices.webp", w: 1440, h: 640, alt: "Projets de facture créés à partir des interventions terminées" },
  capacity: { src: "/teamplanner/capacity-week.webp", w: 1440, h: 520, alt: "Capacité par jour : planifié par rapport au disponible" },
  map: { src: "/teamplanner/map.webp", w: 1440, h: 760, alt: "Carte avec interventions, équipes et véhicules" },
  instructions: { src: "/teamplanner/work-instructions.webp", w: 1440, h: 720, alt: "Instructions de travail par équipe en PDF" },
  vocab: { src: "/teamplanner/vocabulary-elements.webp", w: 1440, h: 520, alt: "Votre propre vocabulaire : des éléments construits à partir d'un code, d'un verbe et d'un objet" },
  layout: { src: "/teamplanner/board-layout.webp", w: 1440, h: 720, alt: "Disposition du tableau de planning et de l'écran mural" },
  feedback: { src: "/teamplanner/feedback-draw.webp", w: 1440, h: 872, alt: "Feedback : faites une capture d'écran, dessinez dessus et envoyez-la" }
};

export const TEAMPLANNER_FR: TpContent = {
  tag: "TeamPlanner",
  title1: "Planifiez des personnes,",
  title2: "pas des blocs.",
  desc: "Un planning journalier au quart d'heure pour les équipes terrain : qui, où, quelle camionnette, formé ou non, présent aujourd'hui ou non. Le tout sur une seule fiche.",
  cta1: "Réserver une démo avec vos propres équipes",
  cta2: "Voir le film de 3 minutes",
  hero_shot: TP_SHOTS_FR.day,
  hero_caption: "La vue journalière : une ligne par équipe, une ligne rouge pour l'heure actuelle.",
  film_tag: "Le film",
  film_title: "3 minutes : du chaos de 07h42 à une matinée sereine.",
  film_note: "Voix off en anglais, sous-titres en néerlandais. Toutes les personnes, tous les clients et toutes les données du film sont fictifs.",
  contrast_tag: "La différence",
  contrast_title1: "La plupart des outils planifient des blocs.",
  contrast_title2: "TeamPlanner planifie des personnes.",
  contrast_left: "Un outil de planification classique",
  contrast_right: "TeamPlanner",
  contrast: [
    ["Des blocs sur une ligne du temps", "Des personnes, des équipes et des camionnettes, au quart d'heure"],
    ["Faire glisser un bloc", "Faire glisser interventions et personnes : insérer et décaler, parties de journée, échanger, annuler"],
    ["Les erreurs apparaissent sur le terrain", "Alerte en amont : formation, conflits, absences, double réservation, camionnette pleine"],
    ["Le même produit pour tout le monde", "Vos tâches, vos règles, votre disposition et votre langue"],
    ["La planification s'arrête au planning", "Clôture du soir → projet de facture"]
  ],
  card_tag: "Une seule fiche",
  card_title: "Une seule fiche raconte toute l'histoire",
  card_desc: "Chaque intervention est une fiche sur la ligne propre à l'équipe, au même endroit chaque jour.",
  card_shot: TP_SHOTS_FR.card,
  card_points: [
    "L'équipe et son coach, le client et l'adresse",
    "La tâche, la camionnette, l'heure de début et la durée",
    "Équipe numérotée : la position 0 est le coach",
    "Une personne absente est barrée, mais reste visible",
    "Un point vert quand l'intervention est entièrement pourvue",
    "Une ligne de liaison quand une équipe passe à l'intervention suivante"
  ],
  drag_tag: "Glisser, déposer, c'est fait",
  drag_title: "Replanifier, c'est faire glisser",
  drag_desc: "Modifiez la journée comme vous y pensez : déplacez l'intervention, déplacez la personne.",
  drag: [
    { icon: "drag_pan", title: "Glisser pour replanifier", text: "La nouvelle heure s'affiche en direct et se cale au quart d'heure.", shot: TP_SHOTS_FR.drag },
    { icon: "vertical_align_bottom", title: "Insérer & décaler", text: "Maintenez ↑ et déposez une intervention sur une autre : elle prend ce créneau et l'autre intervention passe après.", shot: TP_SHOTS_FR.insert },
    { icon: "inbox", title: "Depuis le bac", text: "Les personnes non affectées attendent dans un bac. Faites-les glisser sur une équipe, pour ce jour seulement ou définitivement. L'annulation se trouve dans le message.", shot: TP_SHOTS_FR.tray },
    { icon: "schedule", title: "Parties de journée", text: "Déjà planifié ? Affectez une partie de la journée avec un nombre d'heures et une heure de début. Ctrl + glisser ajoute quelqu'un à une deuxième intervention.", shot: TP_SHOTS_FR.partial },
    { icon: "person_off", title: "Présent / absent", text: "Un clic retire quelqu'un de l'intervention. La personne reste visible, barrée.", shot: TP_SHOTS_FR.absent },
    { icon: "swap_horiz", title: "Échanger & annuler", text: "Touchez deux numéros d'équipe pour échanger les places. Ctrl+Z ou Annuler en cas d'erreur.", shot: TP_SHOTS_FR.card }
  ],
  warn_tag: "Avant que le terrain ne s'en aperçoive",
  warn_title: "Il vous alerte. Vous décidez.",
  warn_desc: "TeamPlanner vérifie chaque planning et vous montre ce qui demande votre attention, avant que l'équipe ne prenne la route.",
  warn: [
    { icon: "report", title: "Une seule liste de problèmes", text: "Tous les problèmes de la période affichée dans une seule liste : personne non formée, deux interventions en même temps, coach absent, conflit, camionnette pleine. Cliquez sur une ligne pour y aller. Les problèmes résolus disparaissent.", shot: TP_SHOTS_FR.problems },
    { icon: "school", title: "Matrice de compétences", text: "Par personne et par tâche : en formation, débutant ou professionnel. Elle met en évidence les personnes qui maîtrisent moins de trois tâches au niveau professionnel.", shot: TP_SHOTS_FR.competence },
    { icon: "diversity_3", title: "Conflits & affinités", text: "Indiquez qui ne doit pas travailler ensemble, et qui aime travailler ensemble.", shot: TP_SHOTS_FR.conflicts },
    { icon: "rule", title: "Cinq contrôles de règles", text: "Compétence, conflit, présence, heures et capacité de la camionnette. Activez ou désactivez chacun, fixez leur ordre et choisissez un contrôle séquentiel ou parallèle.", shot: TP_SHOTS_FR.rules }
  ],
  crews_tag: "Conçu pour de vraies équipes",
  crews_title: "Pour des équipes avec un coach, un ordre fixe et une camionnette",
  crews: [
    { icon: "groups", title: "Équipes", text: "Une équipe, c'est un coach, un ordre d'équipe fixe et une camionnette avec ses places assises : toute l'équipe est affectée à une intervention en un clic.", shot: TP_SHOTS_FR.team },
    { icon: "event_available", title: "Jours de travail & absences", text: "Jours de travail par personne, semaines alternées et périodes d'absence, y compris pour une partie de journée : l'intervention se scinde d'elle-même.", shot: TP_SHOTS_FR.workdays },
    { icon: "badge", title: "Présences pour les RH", text: "Les jours de présence et d'absence et le taux de présence par personne.", shot: TP_SHOTS_FR.hr }
  ],
  crews_extra: "Et aussi : une équipe de réserve, l'alternance entre équipes par jour, par semaine ou par mois, et des stagiaires avec une date de début et de fin.",
  invoice_tag: "Du planning à la facture",
  invoice_title: "La journée se termine par un projet de facture",
  invoice: [
    { icon: "nightlight", title: "Clôture du soir", text: "Marquez chaque intervention comme terminée ou non terminée, et choisissez tout de suite une nouvelle date pour ce qui reste.", shot: TP_SHOTS_FR.evening },
    { icon: "receipt_long", title: "Projets de facture", text: "Lorsque la facturation est activée, une intervention terminée devient un projet de facture, valorisé avec vos tarifs par ressource et par rôle.", shot: TP_SHOTS_FR.invoices },
    { icon: "monitoring", title: "Capacité", text: "Le planifié par rapport au disponible, par jour, en pourcentage. L'idéal se situe autour de 80 à 85 %.", shot: TP_SHOTS_FR.capacity },
    { icon: "map", title: "Carte & instructions de travail", text: "Les interventions, les équipes et les véhicules sur une carte, et les instructions de travail par équipe en PDF, avec le temps de trajet estimé entre les interventions.", shot: TP_SHOTS_FR.map }
  ],
  you_tag: "Conçu autour de vous",
  you_title: "Nous nous adaptons à vous. Pas l'inverse.",
  you: [
    { icon: "translate", title: "Vos mots, vos règles", text: "Vos tâches, objets, éléments et saisons, vos règles, votre marge de capacité, en néerlandais ou en anglais.", shot: TP_SHOTS_FR.vocab },
    { icon: "dashboard_customize", title: "Votre tableau", text: "La disposition de votre tableau de planning, qui pilote aussi l'écran mural.", shot: TP_SHOTS_FR.layout },
    { icon: "rate_review", title: "Votre feedback", text: "Faites une capture d'écran, dessinez dessus et envoyez-la. Votre feedback devient de nouvelles fonctionnalités.", shot: TP_SHOTS_FR.feedback }
  ],
  roles_title: "Rôles",
  roles: [
    ["Admin", "Accès complet"],
    ["Planner", "Planifie les interventions, les personnes et les camionnettes"],
    ["Coach", "Voit ses propres interventions sur son smartphone"],
    ["HR", "Présences, sans les prix, ne peut pas déplacer d'interventions"],
    ["Monitor", "Écran mural en lecture seule"]
  ],
  timeline_title: "Mises à jour récentes",
  timeline: [
    ["sept. 2026", "Mise à jour suite aux retours clients : tableau des présences, rôle RH, filtres d'interventions"],
    ["oct. 2026", "Nouvelle planification et nouvelles présences : places numérotées dans l'équipe, tableau des présences"],
    ["nov. 2026", "Manuel NL/EN et aide intégrée à l'application"]
  ],
  faq_tag: "FAQ",
  faq_title: "Questions sur TeamPlanner",
  faq: [
    { q: "Qu'est-ce que TeamPlanner ?", a: "TeamPlanner est un logiciel de planification journalière des équipes terrain. Il planifie les personnes, les équipes et les camionnettes au quart d'heure, et montre sur une seule fiche qui travaille où, avec quelle camionnette, si la personne est formée et si elle est présente aujourd'hui." },
    { q: "À qui s'adresse TeamPlanner ?", a: "Aux planificateurs et dispatchers, aux coordinateurs d'entreprises de travail adapté, aux entreprises d'entretien des espaces verts et de nettoyage, ainsi qu'aux directions, services financiers et RH qui travaillent avec eux." },
    { q: "TeamPlanner empêche-t-il les erreurs de planification ?", a: "Il vous alerte avant qu'elles n'atteignent le terrain : formation manquante, conflits, absences, doubles réservations et camionnettes pleines apparaissent dans une seule liste de problèmes. C'est vous qui décidez de la suite." },
    { q: "Les coachs peuvent-ils l'utiliser sur leur téléphone ?", a: "Oui. Les coachs voient leurs propres interventions sur leur smartphone. Les planificateurs travaillent sur le tableau complet, et une vue en lecture seule peut tourner sur un écran mural." },
    { q: "TeamPlanner peut-il créer des factures ?", a: "Lorsque la facturation est activée, une intervention marquée comme terminée lors de la clôture du soir devient un projet de facture, valorisé avec vos tarifs par ressource et par rôle." },
    { q: "Quelles langues sont prises en charge ?", a: "Le néerlandais et l'anglais." }
  ],
  final_cta_title: "Réservez une démo avec vos propres équipes.",
  final_cta_desc: "Apportez vos équipes, vos camionnettes et votre semaine. Nous vous montrons à quoi cela ressemble dans TeamPlanner.",
  final_cta_button: "Réserver une démo",
  contact_line: "Ives De Saeger · ives@p41.be · +32 496/16.65.54",
  cross_link_text: "Vous cherchez plutôt à équilibrer une ligne d'assemblage ?",
  cross_link_cta: "Découvrir Time Study"
};

// ---------------------------------------------------------------------------
// About page: "The Customer's Truffle" book block (shape of BOOK.en in about.ts)
// ---------------------------------------------------------------------------

export const FILM_TRANSCRIPTS_FR = {
  linebalance: "Quarante-huit mille feux de vélo. Vingt jours ouvrables. Sept personnes sur la ligne. Sur le papier, ça passe. Mais les chiffres ne collent pas. Les feux s'accumulent devant l'emballage, et plus loin, quelqu'un attend du travail. À ce rythme, au vingtième jour, il manquera encore dix mille feux. Tout le monde est occupé. Personne n'est lent. Alors, où passent les secondes ? On ne devine pas. On mesure. Chaque tâche est décomposée en mouvements de base : prendre la boîte à plat, plier les rabats. Chaque mouvement a un temps standard. Plier une boîte prend donc 3,78 secondes. Un temps que l'on peut défendre, sans débat autour d'un chronomètre. Placez chaque tâche sur son poste, et la ligne se dessine d'elle-même. Le voilà : l'emballage a besoin de près de onze secondes par feu. Les autres l'attendent. Près de la moitié du temps payé part en attente, et le logiciel vous prévient : vingt-cinq jours, pour une commande de vingt. Une seule longue barre impose le rythme à toute la ligne. Alors déplacez le travail, pas l'échéance. Les tâches de suremballage passent à l'emballage. Pendant un instant, l'emballage va encore plus mal. Puis l'emballage reçoit une deuxième paire de mains : la personne qui attendait en bout de ligne. Une tâche est encore du mauvais côté. Faites-la glisser vers l'autre opérateur, jusqu'à ce que les deux terminent ensemble. Chaque barre sous la ligne du takt. Seize jours, au lieu de vingt-cinq. Les mêmes sept personnes. Les mêmes tâches. Le takt passe de 11,3 à 7,2 secondes, et la production par jour augmente de plus de moitié. Retour dans l'atelier. La septième personne n'a jamais été le problème. Elle était simplement au mauvais endroit. Le stock a disparu, et les quarante-huit mille feux sont terminés en un peu plus de seize jours. Presque quatre jours de marge. Mesurez les secondes. Équilibrez la ligne. Livrez à temps. Envie de voir cela sur votre propre ligne ? Parlez-en à P41.",
  price: "La même ligne, les mêmes sept personnes. Cette fois, un acheteur veut quarante-huit mille feux, dont quatre sur dix en version Plus, avec un câble USB. Et le prix pour demain. D'habitude, c'est un tableur et une intuition. Trop cher, et la commande est perdue. Trop bas, et vous perdez de l'argent sur chaque feu. Dans le logiciel, chaque tâche a déjà son temps, issu de l'étude des temps. La Plus reçoit une étape de plus : le câble USB. Le logiciel la compte pour exactement ces quarante pour cent des boîtes. Mais voilà le piège. Cette petite étape tombe sur l'emballage, et désormais toute la ligne tourne à huit secondes par feu. Chaque poste l'attend. Les machines et les matières viennent de la base de données, avec leurs taux. Le câble compte pour zéro virgule quatre par feu, car seule la Plus en reçoit un. Puis le coût se construit, ligne par ligne. Le travail lui-même : quarante centimes par feu. Mais les personnes aux postes plus rapides attendent le plus lent, et cette attente est payée elle aussi : onze centimes par feu. Un tableur l'oublie. Ajoutez les majorations, les machines, les matières, les frais généraux et la marge : un euro dix-sept par feu. Sur la ligne telle qu'elle était avant l'équilibrage, l'attente seule coûterait trente-neuf centimes par feu, et le prix serait d'un euro cinquante-huit. La perte d'équilibrage n'est pas un pourcentage. C'est de l'argent. Et si l'acheteur ajoute dix mille feux ? Cent vingt-deux heures de travail en plus. Une tâche plus lente d'une seconde ? Deux virgule trois pour cent de plus, sur chaque feu. Et chacun voit sa part. L'ingénieur qui chronomètre le travail ne voit jamais un taux horaire. Le commercial voit le prix, mais ne peut pas modifier une seule seconde. Le prix, pour demain. Et chaque centime expliqué. Envie de chiffrer votre prochaine commande de cette façon ? Parlez-en à P41.",
  firstday: "Lundi, premier jour au poste deux. Une collègue lui montre comment monter le connecteur, et la regarde essayer. Quelques cycles plus tard, elle travaille seule. Elle prend le classeur pour vérifier l'étape suivante. La photo montre encore l'ancien montage. Mais le connecteur n'est pas tout à fait enfoncé. Deux postes plus loin, le test passe au rouge. La ligne équilibrée connaît déjà chaque étape, dans le bon ordre. Alors pourquoi l'instruction est-elle sur papier ? Dans le logiciel, l'étude équilibrée est l'instruction de travail. Chaque poste devient une page : les étapes dans l'ordre, avec la sécurité, la qualité et une photo. Un clic crée un QR code pour la ligne. Elle scanne le code à son propre poste. Étape par étape, avec une photo de ce qu'est un travail bien fait. Sécurité, point d'apprentissage et qualité, toujours au même endroit. Le connecteur doit faire clic, et une légère traction le vérifie. Terminé, et on passe à la suite. Cette fois, le connecteur s'enclenche. Au banc de test : vert. Vers dix heures, elle remarque quelque chose que personne n'avait noté : le câble se coince derrière la nervure. Elle l'entoure sur la photo et l'envoie. Sa remarque arrive chez l'ingénieur, dessin compris. Un point d'apprentissage est ajouté à l'élément, et la remarque est marquée comme appliquée. Sur sa tablette, l'instruction change aussi, tout comme chaque étude qui utilise cet élément. Plus tard dans la matinée, la ligne tourne à son rythme. Le classeur reste fermé. Une seule source. Chaque poste. Toujours à jour. Envie de cela sur votre propre ligne ? Parlez-en à P41."
};

export const TEAMPLANNER_TRANSCRIPT_FR = "Huit heures moins le quart. Quelqu'un est malade, une camionnette est en panne, et toutes les équipes doivent être parties à huit heures. La plupart des outils de planification vous montrent des blocs. Une couleur, un nom, une barre sur une ligne du temps. Mais un bloc ne sait pas qui est malade. Ni qui est formé. Ni si la camionnette est pleine. TeamPlanner ne planifie pas des blocs. TeamPlanner planifie des personnes. Chaque équipe a sa propre ligne, au même endroit chaque jour. Au quart d'heure près. Une seule fiche dit tout : quelle équipe, quel client, où, ce qu'il faut faire, quelle camionnette, à quelle heure, pour combien de temps. Et qui n'est pas là aujourd'hui. Vert : l'équipe est complète. Rose : il faut y regarder. Et la ligne montre l'équipe qui passe au client suivant après le déjeuner. Quelque chose bouge ? Faites glisser l'intervention. Vous voyez aussitôt la nouvelle heure, calée au quart d'heure. Déposez-la sur une autre intervention, et le reste se décale proprement. Quelqu'un n'a pas encore de travail ? Faites-le glisser du bac vers une équipe. Une demi-journée ici, une demi-journée là ? Maintenez Ctrl et choisissez les heures. Changer l'ordre ? Deux touches. Une erreur ? Un clic pour revenir en arrière. Vous placez quelqu'un sur une tâche pour laquelle il n'est pas formé ? TeamPlanner le voit immédiatement. Parce que vous indiquez ce que chacun sait faire : en formation, débutant ou professionnel. Et vous voyez tout de suite qui a encore de la marge pour progresser. Et qui ferait mieux de ne pas travailler ensemble, ou qui travaille le mieux ensemble. Tout ce qui ne va pas figure dans une seule liste. TeamPlanner alerte, mais ne bloque jamais. C'est vous qui décidez. Quelqu'un est malade ? Un clic. La personne reste visible, mais elle est retirée de l'intervention. Une équipe, c'est un coach, une équipe fixe et une camionnette. Les personnes qui tournent entre équipes, vous les paramétrez une seule fois. Jours de travail, semaines alternées, une demi-journée de congé : le planning s'adapte de lui-même. Dix-sept heures. Vous clôturez la journée. Pas terminé ? Choisissez tout de suite un nouveau jour. Chaque intervention terminée devient immédiatement un projet de facture, valorisé avec vos propres tarifs par ressource et par rôle. Et vous voyez d'un coup d'œil si la semaine est trop chargée, et où vos équipes roulent aujourd'hui. Vos mots, vos tâches, vos règles, votre disposition. TeamPlanner parle votre langue, au sens propre. Il vous manque quelque chose ? Cliquez sur feedback, dessinez dessus, envoyez. Nous écoutons, et nous l'intégrons. Pas un produit figé, mais un partenaire qui grandit avec vous. La différence ? Les autres outils planifient du temps. TeamPlanner planifie vos personnes. Demain à huit heures moins le quart ? Le calme. Demandez une démo, avec vos propres équipes.";
