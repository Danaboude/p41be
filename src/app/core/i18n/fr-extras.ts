// Small FR copy used by pages in the main bundle (about, contact, video player).
// Kept apart from fr-pages.ts so the large product-page copy stays in the lazy chunks.

export const ABOUT_BOOK_FR = {
  tag: "Le livre",
  title: "The Customer's Truffle",
  text: "Le livre d'Ives De Saeger autour d'une question simple : comment une organisation peut-elle livrer ce que ses clients demandent ? Il montre comment adapter l'intérieur pour livrer à l'extérieur ce qui est nécessaire, en associant les nouvelles technologies à des façons plus anciennes, presque oubliées, de comprendre le fonctionnement d'une organisation. Un voyage à travers la technologie, la qualité, la gestion des connaissances et le développement organisationnel.",
  blog: "Lire l'article de blog",
  order: "Voir les livres"
};

// ---------------------------------------------------------------------------
// Contact page extras (shape of EXTRA.en in contact.ts)
// ---------------------------------------------------------------------------

export const CONTACT_EXTRA_FR = {
  error: "Désolé, votre message n'a pas pu être envoyé. Écrivez à ives@p41.be ou appelez le +32 496/16.65.54.",
  topics_title: "De quoi pouvons-nous parler ?",
  topics_desc: "Vous parlez directement avec Ives De Saeger, fondateur de P41, en néerlandais ou en anglais.",
  topics: [
    { icon: "timer", title: "Étude des temps & analyse des erreurs", text: "Comment le travail se déroule réellement dans votre atelier, et où vous perdez du temps et de l'argent.", link: "/consultancy" },
    { icon: "bar_chart", title: "Logiciel Time Study", text: "Équilibrage de ligne, temps takt, prix de revient par pièce et instructions de travail à partir d'un seul jeu de données.", link: "/time-study" },
    { icon: "groups", title: "TeamPlanner", text: "Planification journalière des équipes terrain : personnes, équipes et camionnettes sur une seule fiche.", link: "/teamplanner" },
    { icon: "school", title: "P41 Academy", text: "Des formations sur l'étude des temps, le Lean et le génie industriel.", link: "/academy" }
  ]
};

// ---------------------------------------------------------------------------
// Video player labels (shape of LABELS.en in video-player.ts)
// ---------------------------------------------------------------------------

export const PLAYER_LABELS_FR = {
  play: "Lecture", pause: "Pause", back: "Reculer de 5 secondes", forward: "Avancer de 5 secondes",
  mute: "Couper le son", unmute: "Réactiver le son", volume: "Volume", seek: "Rechercher", speed: "Vitesse de lecture",
  fullscreen: "Plein écran", exitFullscreen: "Quitter le plein écran", playVideo: "Lire la vidéo"
};

// ---------------------------------------------------------------------------
// Film transcripts (translations of the English voice-over)
// ---------------------------------------------------------------------------

