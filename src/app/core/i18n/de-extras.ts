// Small DE copy used by pages in the main bundle (about, contact, video player).
// Kept apart from de-pages.ts so the large product-page copy stays in the lazy chunks.

export const ABOUT_BOOK_DE = {
  tag: 'Das Buch',
  title: "The Customer's Truffle",
  text: 'Das Buch von Ives De Saeger zu einer einfachen Frage: Wie kann eine Organisation liefern, was ihre Kunden verlangen? Es zeigt, wie man das Innere anpasst, um nach außen zu liefern, was gebraucht wird, und verbindet neue Technik mit älteren, fast vergessenen Wegen, die Funktionsweise einer Organisation zu verstehen. Eine Reise durch Technik, Qualität, Wissensmanagement und Organisationsentwicklung.',
  blog: 'Zum Blogbeitrag',
  order: 'Die Bücher ansehen'
};

/* ---------------------------------------------------------------- Contact: extra */

export const CONTACT_EXTRA_DE = {
  error: 'Ihre Nachricht konnte leider nicht gesendet werden. Bitte schreiben Sie an ives@p41.be oder rufen Sie +32 496/16.65.54 an.',
  topics_title: 'Worüber wir sprechen können',
  topics_desc: 'Sie sprechen direkt mit Ives De Saeger, dem Gründer von P41, auf Niederländisch oder Englisch.',
  topics: [
    { icon: 'timer', title: 'Zeitstudie & Fehleranalyse', text: 'Wie in Ihrer Fertigung wirklich gearbeitet wird und wo Sie Zeit und Geld verlieren.', link: '/consultancy' },
    { icon: 'bar_chart', title: 'Time Study Software', text: 'Austaktung, Taktzeit, Stückkosten und Arbeitsanweisungen aus einem Datensatz.', link: '/time-study' },
    { icon: 'groups', title: 'TeamPlanner', text: 'Tagesplanung für Kolonnen im Außendienst: Mitarbeiter, Teams und Transporter auf einer Karte.', link: '/teamplanner' },
    { icon: 'school', title: 'P41 Academy', text: 'Kurse zu Zeitstudie, Lean und Industrial Engineering.', link: '/academy' }
  ]
};

/* ---------------------------------------------------------------- Video player */

export const PLAYER_LABELS_DE = {
  play: 'Abspielen', pause: 'Pause', back: '5 Sekunden zurück', forward: '5 Sekunden vor',
  mute: 'Ton aus', unmute: 'Ton an', volume: 'Lautstärke', seek: 'Springen', speed: 'Wiedergabegeschwindigkeit',
  fullscreen: 'Vollbild', exitFullscreen: 'Vollbild beenden', playVideo: 'Video abspielen'
};

/* ---------------------------------------------------------------- Film transcripts */

