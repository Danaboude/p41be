import type { TrContent, TrFeature } from './time-registration.content';
// French copy for /time-registration. Written for French and Belgian readers ("pointage", "suivi du temps de travail").
const img = (src: string, w: number, h: number) => ({ src: `/time-registration/${src}.webp`, w, h });

export const TIME_REGISTRATION_FR: TrContent = {
  breadcrumb: 'Pointage',
  tag: 'Logiciel de pointage',
  title1: 'Qui travaille où,',
  title2: 'et combien de temps.',
  title3: 'Enregistré au scan.',
  desc: "P41 Time Registration enregistre les heures de travail des équipes en atelier et chez vos clients. Chaque travailleur scanne son badge QR personnel, le chef d'équipe voit toute son équipe sur un seul tableau et, en fin de mois, le service paie reçoit un fichier Excel au lieu d'une pile de feuilles d'heures.",
  cta1: 'Réserver une démo',
  cta2: 'Voir comment ça marche',
  hero_alt: "Tableau de présence en direct dans P41 Time Registration : trois clients, chacun avec une équipe dont les travailleurs n'ont pas commencé, sont au travail ou ont terminé",
  hero_caption: 'Le tableau de présence : chaque client, chaque équipe, chaque travailleur, en direct.',
  customers_label: 'Utilisé sur le terrain par',
  facts: [
    { value: '1', label: 'badge QR par travailleur, sans appli ni identifiant' },
    { value: '20–500 m', label: 'zone de pointage par site client' },
    { value: '7', label: "langues dans l'appli pour des équipes multilingues" }
  ],
  problem_tag: 'Le problème',
  problem_title1: 'Les feuilles d\'heures coûtent',
  problem_title2: 'plus cher que le papier.',
  problem_paras: [
    "Dans beaucoup d'entreprises, les heures passent encore d'un bloc-notes à un tableur, puis au secrétariat social. Le chef d'équipe note qui est là, quelqu'un au bureau recopie tout et, en fin de mois, les RH courent après les lignes manquantes. Chaque étape ajoute une petite erreur, et une petite erreur dans le suivi du temps de travail devient de l'argent bien réel sur les salaires et les factures.",
    "C'est encore plus compliqué quand le personnel ne travaille pas dans un seul bâtiment. Des équipes détachées chez un client, des intérimaires qui changent d'équipe, des postes de nuit qui passent minuit : une pointeuse à l'entrée ne voit rien de tout cela. Et une application qui demande à chaque travailleur un compte, un mot de passe et un smartphone ne sera pas utilisée sur le terrain."
  ],
  pains: [
    "Des heures recopiées depuis le papier, avec des erreurs qu'on ne retrouve plus",
    "Aucune vue sur qui est présent en ce moment, par client ou par équipe",
    'Des oublis de dépointage qui deviennent des postes de 20 heures dans le rapport',
    'Un rapport mensuel qui prend des jours aux RH au lieu de quelques minutes'
  ],
  how_tag: 'Comment ça marche',
  how_title1: 'Quatre étapes du badge',
  how_title2: 'au fichier de paie.',
  how_desc: "L'administrateur configure tout une seule fois. Ensuite, le travail de tous les jours se fait sur le téléphone du chef d'équipe et sur le tableau de présence.",
  steps: [
    { n: '01', icon: 'location_on', title: 'Ajouter clients et sites', text: 'Chaque client reçoit un ou plusieurs sites sur la carte, chacun avec sa zone de pointage et son propre code QR.' },
    { n: '02', icon: 'badge', title: 'Imprimer les badges, créer les équipes', text: "Importez vos travailleurs depuis Excel, imprimez leurs badges QR et placez-les dans l'équipe d'un coach." },
    { n: '03', icon: 'qr_code_scanner', title: 'Pointer à l\'arrivée et au départ', text: 'Le coach scanne un badge ou touche un nom. Le poste démarre, la carte devient verte et les heures tournent.' },
    { n: '04', icon: 'download', title: 'Contrôler et exporter', text: 'Les RH clôturent les postes oubliés, vérifient les exceptions et téléchargent le mois en fichier Excel.' }
  ],
  features_tag: 'Ce que vous obtenez',
  features_title1: 'Pensé pour les équipes,',
  features_title2: 'pas pour les bureaux.',
  features: [
    {
      id: 'coach', icon: 'smartphone', tag: "Le chef d'équipe sur son téléphone", phone: true,
      title: "Le coach pointe toute l'équipe depuis un seul téléphone",
      text: "Les travailleurs n'ont besoin ni d'identifiant, ni d'application, ni même de smartphone. Chacun a un badge QR personnel. Le coach ouvre l'écran d'équipe, scanne le badge ou touche le nom, et le poste commence. Un nouveau scan ou un nouveau toucher enregistre le départ.",
      points: ['Grand bouton de scan et cartes nominatives utilisables avec des gants', "Recherche de tous les travailleurs actifs par nom ou par ID, même en dehors de l'équipe habituelle", "« Tout dépointer » clôture en fin de journée tous les postes en cours de l'équipe"],
      shot: { ...img('coach-phone-team-view', 600, 1108), alt: "Écran du coach sur un téléphone : bouton pour scanner un badge et l'équipe en cartes nominatives, vertes pour les travailleurs en poste", caption: "L'écran du coach : les cartes vertes sont les travailleurs en poste." }
    },
    {
      id: 'geofence', icon: 'my_location', tag: 'Zone GPS par site',
      title: 'Un pointage ne compte qu\'au bon endroit',
      text: "Chaque site client est placé sur la carte avec un rayon de pointage. Au moment du scan, le téléphone compare sa position avec cette zone. Un scan depuis le parking d'à côté ou depuis la maison ne démarre aucun poste.",
      points: ["Cherchez une adresse ou placez l'épingle, puis choisissez un rayon de 20 à 500 mètres", 'Plusieurs sites par client, chacun avec son propre nom', "Un rayon par défaut dans les paramètres pour les clients qui n'en ont pas"],
      shot: { ...img('geofence-location-editor', 1440, 880), alt: "Éditeur de site client avec une épingle dans le port d'Anvers, latitude, longitude et une zone de scan de 150 mètres", caption: 'Un site client avec une zone de scan de 150 m.' }
    },
    {
      id: 'board', icon: 'dashboard', tag: 'Tableau de présence',
      title: 'Un seul tableau pour chaque client et chaque équipe',
      text: "Le bureau suit la journée en temps réel. Chaque client est une colonne, chaque équipe de coach un bloc, chaque travailleur une carte. Gris : pas encore commencé ; vert : en poste ; violet : terminé ; rouge : absent ou à vérifier.",
      points: ["Glissez un travailleur vers une autre équipe pour le planning du jour, sans changer son équipe fixe", 'Tout le monde présent, tout effacer ou clôturer la journée pour tous', "Revenez sur n'importe quel jour précédent"],
      shot: { ...img('attendance-board-desktop', 1440, 800), alt: "Tableau de présence avec des travailleurs pas encore commencés, en poste ou terminés, par client et par équipe", caption: 'Données de démo : trois clients avec chacun une équipe.' }
    },
    {
      id: 'map', icon: 'map', tag: 'Les sites sur la carte',
      title: "Voyez où travaillent vos équipes aujourd'hui",
      text: "La carte affiche chaque site client avec le nombre de personnes en poste à cet instant. Pratique quand les équipes sont réparties chez plusieurs clients de la région.",
      points: ['Nombre de présents par site, en direct', "Le total des présents d'un coup d'œil", 'Les mêmes données que le tableau, présentées par lieu'],
      shot: { ...img('customer-sites-map', 1440, 760), alt: 'Carte de la Flandre avec des sites clients à Anvers, Gand et Malines et le nombre de présents sur chaque site', caption: 'Les sites clients avec le nombre de présents.' }
    },
    {
      id: 'teams', icon: 'groups', tag: 'Équipes et coaches',
      title: 'Des équipes qui suivent votre organisation réelle',
      text: "Une équipe appartient à un coach et porte son nom. Un travailleur peut faire partie de plusieurs équipes, et chaque site client reçoit les équipes qui y travaillent. Le planning du jour part de ces équipes, et le bureau peut toujours déplacer des personnes.",
      points: ['Chaque coach est lié à sa propre fiche et à son badge', 'Les travailleurs non affectés sont affichés à part, personne ne se perd', "Un travailleur pointé par un autre coach rejoint l'équipe de ce coach pour la journée"],
      shot: { ...img('teams-overview', 1440, 560), alt: 'Vue des équipes avec trois coaches et les membres de leur équipe', caption: 'Les équipes par coach, avec leurs membres.' }
    },
    {
      id: 'reports', icon: 'table_view', tag: 'Rapports pour la paie',
      title: 'Des scans à un fichier Excel pour la paie',
      text: "Téléchargez le mois en fichier Excel avec travailleur, client, date, heure d'arrivée, heure de départ et total des heures, plus un récapitulatif. Ou exportez les postes d'un client pour aujourd'hui ou une période, avec une ligne par poste et une feuille de totaux par travailleur.",
      points: ['Le temps ouvert ou à vérifier ne compte pas dans les heures confirmées', "Export CSV en plus d'Excel", 'Règles de pointage au même endroit : rayon par défaut, QR du jour sécurisé, droits des coaches'],
      shot: { ...img('reports-and-check-in-rules', 1440, 830), alt: 'Rapports et règles de pointage : choix du mois, téléchargement Excel et CSV, rayon par défaut et interrupteurs', caption: "Rapports et règles de pointage pour toute l'organisation." }
    },
    {
      id: 'privacy', icon: 'shield_person', tag: 'Vie privée dès la conception', phone: true,
      title: 'La position au scan, jamais entre deux',
      text: "La position n'est lue qu'au moment où quelqu'un scanne ou est marqué présent, et elle est conservée avec ce pointage. L'application l'explique une fois par compte, avec la base légale, avant que le téléphone ne demande l'autorisation. Rien n'est suivi pendant le poste.",
      points: ['Une explication claire, en langage simple, affichée une seule fois', 'La position sert uniquement à vérifier le lieu de travail', "Les travailleurs peuvent demander l'accès ou l'effacement aux RH à tout moment"],
      shot: { ...img('coach-phone-location-consent', 600, 877), alt: "Message sur un téléphone expliquant que la position n'est lue qu'au scan, avec la base légale RGPD", caption: 'Le message de localisation, affiché une fois avant le premier scan.' }
    }
  ] as TrFeature[],
  more_title: 'Et les détails qui font gagner du temps',
  more: [
    { icon: 'bedtime', title: 'Postes de nuit', text: "Un poste de 23:00 à 07:00 reste un seul poste après minuit et compte à sa date de début." },
    { icon: 'running_with_errors', title: 'Dépointages oubliés', text: "Les postes ouverts trop longtemps sont signalés. L'administrateur corrige l'heure avec un motif ; le système n'invente jamais d'heure de fin." },
    { icon: 'person_add', title: 'Personnes en extra', text: "Quelqu'un sans badge le premier jour ? Enregistrez la personne comme EXTRA et liez-la plus tard à une fiche." },
    { icon: 'notifications_active', title: 'Notifications', text: "Les administrateurs peuvent recevoir une notification quand un travailleur commence ou termine." },
    { icon: 'upload_file', title: 'Import Excel', text: 'Chargez vos travailleurs depuis un fichier Excel et imprimez tous les badges en un seul PDF.' },
    { icon: 'translate', title: 'Sept langues', text: "L'appli existe en anglais, néerlandais, turc, roumain, bulgare, russe et arabe." }
  ],
  who_tag: 'Pour qui',
  who_title: 'Pour les entreprises dont le personnel travaille en équipe, sur site',
  who_desc: "Le pointage par badge QR convient partout où le chef d'équipe sait qui est là, mais pas le bureau.",
  who: [
    { icon: 'factory', title: 'Industrie en équipes', text: "Équipes du matin, de l'après-midi et de nuit, avec des heures justes pour chaque personne sur la ligne." },
    { icon: 'warehouse', title: 'Logistique et entrepôts', text: "Des équipes réparties sur plusieurs halls ou entrepôts clients, souvent avec des intérimaires." },
    { icon: 'engineering', title: 'Prestataires de services et intérim', text: "Du personnel qui travaille chez le client, où les heures doivent être justes par client pour la facture." },
    { icon: 'cleaning_services', title: 'Nettoyage, facility et chantiers', text: 'Des équipes qui changent de site dans la semaine et n\'ont pas de pointeuse fixe.' }
  ],
  example_note: "Les captures d'écran de cette page proviennent d'un environnement de démonstration. L'entreprise, les clients et les personnes sont fictifs.",
  faq_tag: 'FAQ',
  faq_title: 'Questions sur le pointage et le suivi du temps de travail',
  faq: [
    { q: "Qu'est-ce que le pointage ?", a: "Le pointage consiste à enregistrer l'heure à laquelle chaque travailleur commence et termine sa journée, pour connaître les heures prestées par personne, par jour et par client. P41 Time Registration le fait par un scan de badge QR au lieu de feuilles d'heures ou d'une pointeuse à l'entrée." },
    { q: 'Les travailleurs ont-ils besoin d\'un smartphone ou d\'un compte ?', a: "Non. Les travailleurs ont seulement un badge QR personnel. Le coach ou chef d'équipe se connecte sur un téléphone et scanne les badges, ou touche les noms. Les travailleurs peuvent aussi scanner eux-mêmes le code QR du site client pour commencer et terminer." },
    { q: 'Comment fonctionne la zone GPS ?', a: "Chaque site client a une position sur la carte et un rayon, par exemple 150 mètres. Un scan n'est accepté que si le téléphone se trouve dans cette zone. Les sites sans rayon propre utilisent le rayon par défaut défini dans les paramètres." },
    { q: "Que se passe-t-il quand quelqu'un oublie de dépointer ?", a: "Les postes restés ouverts trop longtemps, plus de 12 heures en passant minuit ou plus de 16 heures au total, sont signalés pour vérification. L'administrateur saisit l'heure correcte avec un motif. Le temps ouvert ou à vérifier n'est pas compté dans les heures confirmées." },
    { q: 'La localisation est-elle conforme au RGPD ?', a: "La position n'est lue qu'au moment du scan, pour vérifier le lieu de travail, et elle est conservée avec ce pointage. Rien n'est suivi pendant le poste. Avant le premier scan, l'application affiche un message avec la base légale, et les travailleurs peuvent demander l'accès ou l'effacement aux RH." },
    { q: 'Peut-on transmettre les heures au secrétariat social ?', a: "Oui. L'export mensuel est un fichier Excel avec travailleur, client, date, arrivée, départ et total des heures, plus un récapitulatif ; un fichier CSV est aussi disponible. Par client, vous exportez les postes du jour ou d'une période, avec une feuille de totaux par travailleur." }
  ],
  final_cta_title: 'Voyez vos propres équipes sur le tableau',
  final_cta_desc: "Réservez une démo : nous préparons un de vos clients, une équipe et quelques badges, pour que vous voyiez une vraie journée avant de décider.",
  final_cta_button: 'Réserver une démo',
  cross_title: 'Autres outils P41',
  cross: [
    { href: '/teamplanner', icon: 'calendar_month', title: 'TeamPlanner', text: "Planifiez équipes terrain, camionnettes et chantiers au quart d'heure." },
    { href: '/time-study', icon: 'timer', title: 'Time Study', text: 'Mesurez le travail et équilibrez votre ligne.' }
  ]
};
