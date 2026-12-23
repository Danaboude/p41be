import type { Ui } from './en';

// French UI copy (fr / fr-BE), for buyers in Wallonia, Brussels and France. Formal "vous".
// Strings use double quotes because French uses many apostrophes.
export const fr: Ui = {
  nav: {
    home: "Accueil",
    products: "Outils",
    timeStudy: "Time Study",
    timeStudyTagline: "Équilibrage de ligne & prix de revient",
    teamPlanner: "TeamPlanner",
    teamPlannerTagline: "Planification des équipes terrain",
    timeRegistration: "Pointage",
    timeRegistrationTagline: "Badge QR & heures prestées",
    consultancy: "Conseil",
    academy: "Academy",
    blog: "Blog",
    about: "À propos",
    contact: "Contact",
    demo: "Demander une démo"
  },
  blog_section: {
    tag: "Analyses",
    title: "Intelligence",
    title_accent: "industrielle",
    desc: "Des analyses approfondies sur l'Industrie 4.0, l'optimisation des flux de travail et l'avenir de la production.",
    cta: "Voir tous les articles"
  },
  blog_detail: {
    back: "Retour au blog",
    author_desc: "Ingénieur industriel fort de plus de 31 ans d'expérience. Auteur de trois livres, expert en étude des temps et en TRIZ, titulaire de 3 brevets. Fondateur de P41, il aide les entreprises à mettre en œuvre les technologies de l'Industrie 4.0.",
    tags_label: "Mots-clés :",
    more_title: "Autres",
    more_accent: "articles",
    loading: "Chargement de l'intelligence industrielle...",
    not_found_title: "Article introuvable",
    not_found_desc: "L'article que vous recherchez n'existe pas."
  },
  blog_page: {
    play_video: "Lire la vidéo",
    video_notice: "La lecture de cette vidéo vous connecte au fournisseur vidéo externe.",
    linkedin_title: "Sur LinkedIn",
    from_ives: "Notes d'Ives",
    linkedin_desc: "Réflexions sur le travail, les personnes et la technologie, partagées par Ives De Saeger.",
    founder: "Fondateur de P41",
    approximate: "env.",
    read_watch: "Lire & regarder",
    original: "Publication d'origine",
    articles_title: "Articles & points de vue",
    articles_desc: "Des réflexions concrètes sur l'étude des temps, la qualité et de meilleures façons de travailler.",
    empty_linkedin: "Les nouvelles publications LinkedIn apparaîtront ici.",
    empty_articles: "Les nouveaux articles apparaîtront ici.",
    load_error: "Nous n'avons pas pu charger les publications. Veuillez réessayer.",
    retry: "Réessayer",
    cta_tag: "De l'analyse à la pratique",
    cta_title: "Où votre organisation peut-elle progresser ?",
    cta_desc: "Parlez avec Ives De Saeger de la façon dont le travail se déroule dans votre atelier et de l'endroit où l'étude des temps peut faire une différence mesurable.",
    cta_button: "Demander un entretien",

    tag: "Analyses & savoir-faire",
    title: "Notre",
    title_accent: "blog",
    desc: "Des idées venues du terrain. Découvrez nos articles et actualités sur l'étude des temps, l'automatisation et la façon dont les personnes travaillent ensemble.",
    loading: "Lecture des analyses industrielles...",
    article_tag: "Article",
    read_more: "Lire la suite",
    newsletter_title: "Envie d'en savoir plus sur l'industrie ?",
    newsletter_desc: "Abonnez-vous à notre newsletter pour recevoir nos dernières analyses directement dans votre boîte de réception.",
    email_placeholder: "Votre e-mail professionnel",
    subscribe: "S'abonner"
  },
  hero: {
    tag: "Expert en efficacité industrielle",
    title: "Moins d'erreurs.",
    subtitle: "Plus de production.",
    description: "Grâce à l'étude des temps et à l'analyse des erreurs, nous analysons la façon dont le travail se déroule réellement dans votre atelier et vous montrons précisément où gagner au moins 10 % en 3 mois.",
    cta_start: "Parlons-en",
    cta_methods: "Nos méthodes"
  },
  home: {
    vision: {
      heading1: "Transformer la complexité industrielle",
      heading2: "en",
      heading3: "clarté opérationnelle.",
      desc: "Nous concevons les systèmes qui relient l'intuition humaine et la vitesse du numérique, pour que votre site soit prêt pour l'avenir.",
      cta: "DÉCOUVRIR LA MISSION"
    },
    hero: {
      years: "Années d'",
      excellence: "excellence",
      founder_role: "Fondateur & expert principal"
    },
    teasers: {
      consultancy: {
        title1: "Conseil &",
        title2: "ingénierie",
        desc: "Audits d'efficacité complets et stratégies de mise en œuvre de l'Industrie 4.0 pour des sites de production performants.",
        cta: "Découvrir nos services"
      },
      about: {
        title1: "Le visionnaire",
        title2: "derrière P41",
        desc: "Découvrez le parcours d'Ives De Saeger et comment 31 ans d'expertise ont été intégrés dans la méthode P41.",
        cta: "Rencontrer le fondateur"
      }
    },
    capabilities: {
      tag: "Expertise",
      title: "Nos compétences",
      subtitle: "clés",
      desc: "Des solutions sur mesure pour optimiser les flux et garantir l'excellence industrielle sur le long terme.",
      read_more: "Lire la suite",
      learn_more: "En savoir plus",
      explore_training: "Découvrir les formations"
    },
    products: {
      tag: "Nos outils",
      title1: "Des logiciels nés de",
      title2: "31 ans sur le terrain.",
      desc: "Deux outils conçus pour un usage précis, nés de vraies missions de conseil dans de vrais ateliers et sur de vrais chantiers, pas de modèles SaaS génériques.",
      time_study: {
        title: "Time Study",
        desc: "Équilibrage de ligne, temps takt, majorations et prix de revient unitaire à partir d'un seul jeu de données d'activités.",
        cta: "Découvrir Time Study"
      },
      teamplanner: {
        title: "TeamPlanner",
        desc: "Planification des équipes terrain : planifiez les interventions, affectez les équipes, suivez les présences et facturez le coût réel.",
        cta: "Découvrir TeamPlanner"
      }
    },
    cta: {
      title: "Prêt à évoluer ?",
      desc: "Contactez nos consultants pour un entretien gratuit et sans engagement sur vos opérations actuelles.",
      form: {
        name: "Nom complet",
        name_placeholder: "Votre nom",
        email: "E-mail professionnel",
        subject: "Demande de projet",
        placeholder: "Parlez-nous de vos défis industriels...",
        submit: "Envoyer la demande"
      }
    },
    blog: {
      tag: "Analyses & savoir-faire",
      title1: "Notre",
      title2: "blog",
      desc: "Des idées venues du terrain. Découvrez nos articles et actualités sur l'étude des temps, l'automatisation et la façon dont les personnes travaillent ensemble.",
      view_all: "Voir tous les articles",
      article_tag: "Article",
      read_more: "Lire la suite",
      posts: [
        {
          title: "Revenir aux fondamentaux",
          excerpt: "Retour en 1910, il y a plus de 113 ans ! Un analyste brillant, Frank B. Gilbreth, commence à utiliser des caméras pour traquer le gaspillage dans les mouvements...",
        },
        {
          title: "Sur quoi les entreprises doivent-elles se concentrer pour rester compétitives ?",
          excerpt: "La réponse évidente serait de proposer le prix le plus bas pour convaincre les clients d'acheter le produit. Je pense pourtant qu'il faut regarder plus loin...",
        },
        {
          title: "Pourquoi multiplier les améliorations peut se retourner contre vous !",
          excerpt: "Quelques malentendus à dissiper sur le fait de faire trop d'améliorations dans votre entreprise. Multiplier les améliorations ne veut PAS dire que vous économisez de l'argent...",
        }
      ]
    },
    books: {
      tag: "Publications",
      title1: "Lisez mes livres et commencez à",
      title2: "innover",
      desc: "Trois livres de référence sur l'efficacité industrielle, le leadership et l'innovation intersectorielle : Grenzeling, De Puberende Leider et The Customer's Truffle, chacun traduit en cadres concrets que votre entreprise peut appliquer immédiatement.",
      order_cta: "Commander un exemplaire",
      author_role: "Auteur · Expert en étude des temps · Expert TRIZ · 3 brevets · Ingénieur industriel & conférencier"
    }
  },
  services: {
    title: "Services clés",
    description: "Des solutions sur mesure pour l'industrie d'aujourd'hui, des choix stratégiques au niveau de la direction jusqu'à l'optimisation concrète dans l'atelier.",
    consultancy: {
      title: "Conseil",
      desc: "Un accompagnement stratégique dans la transformation numérique de vos moyens de production et de votre logistique.",
      link: "Découvrir le service"
    },
    workshops: {
      title: "Ateliers",
      desc: "Des sessions immersives et collaboratives pour résoudre les goulots d'étranglement immédiats grâce à notre propre méthode en sprints.",
      link: "Réserver une session"
    },
    training: {
      title: "Formation en ligne",
      desc: "Développez le savoir-faire de votre organisation avec des modules à la demande sur le Lean 4.0, l'intégration de l'IoT et la maintenance prédictive.",
      link: "Commencer à apprendre"
    }
  },
  why_p41: {
    title: "Le moteur de notre approche :",
    subtitle: "Pourquoi P41 ?",
    exp: {
      title: "Une expérience de terrain",
      desc: "Des décennies d'expertise cumulée dans les ateliers de plus de 100 entreprises depuis 1995. Nous savons ce qui va échouer avant que cela n'arrive."
    },
    methods: {
      title: "Des méthodes nouvelles",
      desc: "Au-delà de l'Agile classique, nous appliquons une modélisation rigoureuse, issue de la physique, aux flux de travail humains dans l'industrie."
    },
    knowledge: {
      title: "Capitaliser le savoir",
      desc: "Nous ne nous contentons pas d'optimiser : nous construisons une base de connaissances vivante pour que votre entreprise évolue de façon autonome."
    },
    stats: {
      years: "Années d'expérience",
      waste: "Réduction moyenne des gaspillages",
      facilities: "Entreprises accompagnées",
      data: "Points de données analysés"
    }
  },
  footer: {
    desc: "P41, pour la nouvelle génération de l'industrie manufacturière. Repenser le flux, l'erreur et le temps.",
    nav: "Navigation",
    company: "Entreprise",
    newsletter: "Newsletter",
    newsletter_desc: "Recevez chaque mois notre rapport « State of Industry » directement dans votre boîte de réception.",
    rights: "© {year} Principe 41 (P41 Industrial Intelligence) · TVA BE0773.583.710 · Tous droits réservés."
  },
  about_story: {
    intro: {
      q: "Quelqu'un ici sait-il vraiment combien de temps cela prend, par rapport à un temps standard défini ?",
      p: "J'ai posé cette question pour la première fois dans un atelier il y a trente ans. Je l'ai répétée depuis dans de nombreuses entreprises, et la réponse n'existait presque jamais. P41 est né de là."
    },
    sections: [
      {
        title: "De la physique à l'atelier",
        content: ["J'ai obtenu mon diplôme d'ingénieur physicien à l'Université de Gand en 1995. Mes premières missions n'avaient rien à voir avec les particules et tout à voir avec le flux : traitement des commandes, planification de la capacité, implantation d'un atelier. Ont suivi des années d'études des temps en Belgique et à l'étranger, et depuis 2001 je dirige mon propre cabinet.", "La physique ne m'a jamais quitté. Elle m'a appris qu'on ne peut pas améliorer un système qu'on ne comprend pas, et que la compréhension commence par la mesure."]
      },
      {
        title: "D'abord mesurer, ensuite la technologie",
        content: ["Nous mesurons ce qui se passe réellement au poste de travail, avec une précision de 95 % ou mieux. Ce n'est qu'ensuite que se pose la question du changement, de la méthode ou de la technologie pertinente. Ainsi, aucun budget ne part dans la mauvaise intervention.", "Ce que nous constatons sans cesse : dans l'automobile, environ 10 % du temps disparaît en pertes d'organisation, dans d'autres secteurs plutôt 20 %. Au-delà, cela vaut la peine d'investiguer."]
      },
      {
        title: "Puis la solution, pas le problème",
        content: ["La plupart des méthodes se contentent d'analyser. Nous cherchons des alternatives de façon structurée, avec TRIZ, avec la pensée fonctionnelle et avec des technologies qui ont déjà fait leurs preuves dans un autre secteur. La question n'est jamais comment améliorer cette machine, mais de combien de façons on peut remplir cette fonction."]
      },
      {
        title: "Ce que personne ne met sur son CV",
        content: ["Une analyse juste mais qui n'est pas soutenue ne change rien. C'est pourquoi j'ai appris la communication non violente, passé quarante jours en formation et suivi, aux côtés de ma femme, sa formation de thérapeute. Inhabituel pour un ingénieur, mais cela explique pourquoi nos changements tiennent encore longtemps après notre départ.", "Les opérateurs ignorent rarement une procédure par mauvaise volonté. La plupart du temps, ils réagissent à un système qui provoque ce comportement. Ce système, c'est notre travail."]
      },
      {
        title: "Ce que cela apporte",
        content: ["• Chez TBP, les rebuts ont été divisés par cinq, pour un investissement de 500 euros.", "• Chez BelOrta, nous avons cartographié en trois mois tout ce qui se passait en dehors de l'ERP : 35 entretiens, plusieurs sites, une feuille de route.", "• Chez Demival, les faits issus des études des temps ont remplacé les discussions fondées sur le ressenti.", "• Chez Ryhove, un calcul du prix de revient a été établi à partir de l'étude des temps en moins de 18 jours, pour presque toute l'entreprise.", "• Chez VDL Roeselare, nous avons transposé des concepts de l'automobile à la production en série du Citea électrique, appliqué l'étude des temps et des approches Lean, et affiné l'implantation.", "Des résultats en trois mois, pas un rapport qui prend la poussière. Et si nous ne trouvons pas de solution réalisable dans le cadre convenu, nous travaillons au prix coûtant."]
      },
      {
        title: "Trois livres",
        content: ["Grenzeling (2009) parle des solutions qui existent déjà en dehors de votre propre secteur. De puberende leider (2017) parle des organisations qui ont encore un peu à grandir. The Customer's Truffle (2026) parle de l'usine conçue de l'extérieur vers l'intérieur. À côté de cela : huit articles, deux brevets et un modèle d'utilité chinois."]
      },
      {
        title: "Y compris l'année où tout a mal tourné",
        content: ["En 2012, nous étions douze. En 2013, nous étions trois. Le marché s'est retourné et j'ai tout recommencé. Cela m'a appris plus sur la gestion d'une entreprise que les dix années précédentes, et c'est pourquoi je n'ai jamais besoin d'expliquer à un dirigeant en difficulté ce que l'on ressent."]
      },
      {
        title: "Être mis au défi, c'est ce qui me fait avancer",
        content: ["Chez Ryhove, j'ai entièrement automatisé les fichiers d'étude des temps que je réalisais depuis des années. Il en est sorti une nouvelle application d'étude des temps, avec équilibrage, formes d'organisation du travail et visualisation de l'implantation."]
      },
      {
        title: "Curieux de savoir où passe votre temps ?",
        content: ["Un entretien gratuit suffit pour savoir s'il y a quelque chose à gagner."]
      }
    ]
  },
  vision: {
    title: "La vision du fondateur",
    name: "Ives De Saeger",
    role: "Fondateur & expert principal | P41",
    quote: "L'intelligence industrielle ne se limite pas aux machines : il s'agit de comprendre comment le travail se déroule réellement, puis de l'améliorer de façon mesurable.",
    desc: "Fort de 31 ans d'expérience de terrain, Ives est expert certifié en étude des temps, expert TRIZ et titulaire de 3 brevets. Auteur de trois livres, il a aidé depuis 1995 plus de 100 entreprises à obtenir des gains d'efficacité mesurables d'au moins 10 % en 3 mois, avec un retour sur investissement en moins d'un an."
  },
  contact: {
    title: "Prenons contact",
    subtitle: "Contactez nos experts pour un entretien gratuit sur vos opérations ou pour toute question industrielle.",
    form: {
      name: "Nom complet",
      name_placeholder: "Votre nom",
      email: "E-mail professionnel",
      subject: "Objet",
      message: "Votre message",
      submit: "Envoyer le message",
      success: "Votre message a bien été envoyé !"
    },
    info: {
      address: "Adresse",
      email: "Écrivez-nous",
      phone: "Appelez-nous",
      social: "Réseaux sociaux"
    }
  },
  about: {
    tag: "À propos de P41",
    title1: "Concevoir",
    title2: "l'excellence industrielle",
    vision_desc2: "Chez P41, nous pensons que l'avenir de l'industrie réside dans la parfaite synchronisation de l'intuition humaine et de la vitesse du numérique. Notre mission est de fournir le cadre qui rend cela possible pour chaque site que nous accompagnons.",
    cta_tag: "Passez à l'étape suivante",
    cta_title: "Construisons l'avenir",
    cta_desc: "Rejoignez les industriels les plus performants. Nos consultants sont prêts à auditer vos opérations et à concevoir votre évolution.",
    cta_button: "Contacter nos experts"
  },
  papers: {
    tag: "Recherche publiée",
    title1: "Une réflexion validée par les pairs,",
    title2: "pas de simples opinions.",
    desc: "Huit articles rédigés avec la même rigueur que sur le terrain, sur TRIZ, la modélisation fonctionnelle et le flux Lean.",
    cta: "Consulter et télécharger sur Academia.edu",
    list: [
      { title: "Function Value Map", authors: "avec Kim Rutten", desc: "Une nouvelle approche pour analyser les processus en Business Process Engineering, avec jusqu'à 30 % d'amélioration de la productivité, de l'efficacité, de la qualité ou des coûts." },
      { title: "Creating Flow Using 5S and TRIZ", authors: "", desc: "Le 5S est l'un des piliers du Lean manufacturing : il sert à organiser le poste de travail et à créer un meilleur flux." },
      { title: "Strengthening the 40 Inventive Principles", authors: "", desc: "Un regard sur la façon dont les différences de traduction et de dictionnaire modifient le sens des 40 principes inventifs de TRIZ." },
      { title: "Function Modeling Issues", authors: "", desc: "Les pièges courants de la modélisation fonctionnelle, et comment ils faussent l'analyse d'un processus ou d'un produit." },
      { title: "Functionele wendbaarheid, een zoektocht naar grenzelingen", authors: "", desc: "Le Lean supply est étroitement lié à la création de flux et à l'élimination des variations inutiles dans la chaîne de valeur." },
      { title: "Abstracting TRIZ", authors: "avec Kim Rutten", desc: "Une façon structurée d'abstraire les principes de TRIZ pour qu'ils s'appliquent au-delà de la mécanique." },
      { title: "Creating Flow Using 5S and TRIZ (version étendue)", authors: "", desc: "Une version étendue de l'article sur le 5S et TRIZ, qui approfondit les mêmes principes de création de flux." },
      { title: "Functional thinking in production process environment", authors: "", desc: "Les fonctions latentes dans l'analyse opérationnelle, comme le risque caché d'un outil, révèlent des dangers que les revues classiques ne voient pas." }
    ]
  },
  about_p41: {
    tag: "À propos de P41",
    title1: "Commencez à mettre en œuvre les technologies",
    title2: "qui existent déjà",
    title3: "dans votre entreprise",
    p1: `Si votre entreprise ne tire pas parti des technologies disponibles, il est temps que cela change. C'est un fait bien connu : beaucoup d'entreprises (industrielles) accusent un retard dans l'application des technologies les plus récentes, ce qui se traduit par un <strong class="text-on-surface font-bold">désavantage concurrentiel.</strong>`,
    p2: `Les nouvelles technologies permettent des améliorations aussi bien progressives que fondamentales. Leur nom collectif ? <strong class="text-primary font-bold text-lg">L'Industrie 4.0.</strong>`,
    p3: "Mon expertise consiste à conseiller les entreprises dans la mise en œuvre des technologies qu'offre l'Industrie 4.0. Grâce à l'étude des temps, à l'analyse des erreurs qualité et au débit pour visualiser le flux, on obtient des résultats directs.",
    p4: `Beaucoup d'entreprises doivent d'abord poser des bases solides en matière de temps de cycle, de flux et de qualité. Une fois que l'on sait où part l'argent, on peut investir intelligemment. Si votre entreprise rencontre des difficultés pour mettre en œuvre de nouvelles technologies, <strong class="text-on-surface font-bold">parlons-en.</strong>`,
    cta_chat: "Parlons-en",
    cta_scan: "Poser une question",
    video_title: "Vidéo : l'Industrie 4.0 expliquée",
    video_cta: "Cliquez pour lire",
    roi_badge: "Retour sur investissement en moins d'un an",
    tech_tag: "Les technologies que nous mettons en œuvre",
    academy_tag: "Toujours curieux ?",
    academy_title: "Découvrez gratuitement les sessions de l'Academy.",
    academy_button: "Sessions gratuites de l'Academy",
    stats: {
      years: "Années d'expérience",
      facilities: "Entreprises accompagnées",
      continents: "Livres publiés",
      roi: "Gain en 3 mois"
    },
    technologies: {
      lean: "Lean 4.0",
      flow: "Architecture des flux",
      smart: "Smart Manufacturing",
      iot: "IoT industriel",
      quality: "Maîtrise de la qualité",
      logistics: "Logistique intelligente",
      training: "Montée en compétences",
      ai: "IA industrielle"
    }
  },
  proof: { "patents_title": "3 brevets", "patents_desc": "Ives De Saeger est titulaire de trois brevets et allie son expertise en étude des temps et en TRIZ à 31 ans d'expérience industrielle concrète.", "books_title": "3 livres publiés", "books_desc": "Grenzeling, De Puberende Leider et The Customer's Truffle : des regards sur le leadership, la valeur client et le fonctionnement des organisations.", "expert_title": "Expertise & recherche", "expert_desc": "Expertise en étude des temps et en TRIZ, publications académiques et activités certifiées ISO 9001:2015.", "gain": "Gain d'efficacité en 3 mois", "companies": "Entreprises accompagnées depuis 1995", "payback": "Délai de retour sur investissement", "experience": "Années d'expérience de terrain", "clients": "Entreprises qui ont fait confiance à P41" },
  consultancy_page: {
    tag: "Conseil & ingénierie",
    title1: "Moins d'erreurs.",
    title2: "Plus de production.",
    title3: "Sans gros investissements.",
    desc: "Grâce à l'étude des temps et à l'analyse des erreurs, nous analysons la façon dont le travail se déroule réellement dans votre atelier et vous montrons précisément où gagner au moins 10 % en 3 mois.",
    cta1: "Parlons-en",
    joined: "La confiance de plus de 100 entreprises depuis 1995",
    gap_title1: "Nous comprenons comment le travail",
    gap_title2: "se déroule réellement dans votre atelier.",
    gap_desc: "La plupart des consultants partent de la théorie. Nous partons d'un crayon et d'une feuille. L'étude des temps, l'analyse des erreurs et la mesure du débit nous donnent une image précise de vos pertes avant de recommander quoi que ce soit.",
    cycle_title: "Temps de cycle & étude des temps",
    cycle_desc: "Visualiser le flux de travail réel pour repérer les goulots d'étranglement, la perte d'équilibrage et les coûts cachés par pièce.",
    error_title: "Analyse des erreurs qualité",
    error_desc: "Des garde-fous systématiques qui identifient les causes racines et réduisent les défauts récurrents à la source.",
    final_cta_title: "Prêt à trouver vos 10 % ?",
    final_cta_desc: "Planifiez un premier entretien avec Ives De Saeger. Apportez une vraie décomposition du travail et nous vous montrerons où se trouvent les gains.",
    final_cta_button: "Réserver un entretien gratuit"
  },
  why_choose: {
    tag: "Notre atout",
    title: "Pourquoi choisir",
    desc: "Nous associons des décennies d'expertise de terrain à des méthodes de pointe pour obtenir des résultats mesurables.",
    free_course: {
      tag: "Cours gratuit",
      title: "Demandez un",
      subtitle: "cours gratuit",
      desc: "Faites le premier pas vers l'excellence industrielle. Nos experts vous contacteront pour définir le programme de formation idéal pour votre équipe.",
      benefits: [
        "Sans engagement, entretien 100 % gratuit",
        "Adapté à votre secteur et à la taille de votre équipe",

        "Suivi inclus"
      ],
      success_title: "Vous êtes inscrit !",
      success_desc: "Nous vous contacterons très bientôt pour planifier votre cours gratuit."
    },
    form: {
      first_name: "Prénom",
      first_name_placeholder: "Prénom",
      last_name: "Nom",
      last_name_placeholder: "Nom",
      email: "Adresse e-mail",
      phone: "Numéro de téléphone",
      address: "Mon adresse",
      subject: "Objet",
      submit: "Demander le cours gratuit",
      sending: "Envoi en cours..."
    },
    features: [
      {
        title: "Une vraie expérience de terrain",
        desc: "Nous ne nous contentons pas de théoriser. Nous avons passé des milliers d'heures dans les ateliers de plus de 100 entreprises depuis 1995, au plus près de la réalité de la production quotidienne."
      },
      {
        title: "Notre propre méthode en sprints",
        desc: "Notre méthode Lean 4.0 ne sort pas d'un manuel. C'est un cadre éprouvé sur le terrain pour éliminer les goulots d'étranglement en quelques jours, pas en quelques mois."
      },
      {
        title: "Le savoir avant tout",
        desc: "Nous ne créons pas de dépendance. Nous construisons une base de connaissances vivante au sein de votre entreprise, pour que vous puissiez continuer à évoluer de façon autonome longtemps après notre départ."
      }
    ]
  },
  privacy_page: {
    back: "Retour au blog",
    title1: "Déclaration de",
    title2: "confidentialité",
    intro: "P41 attache une grande importance à votre vie privée et respecte les droits que vous confère la législation applicable en matière de protection des données.",
    contents: "Sommaire",
    nav: {
      who: "Qui est P41 ?",
      data: "Ce que nous collectons",
      usage: "Comment nous les utilisons",
      rights: "Vos droits"
    },
    sections: {
      intro: "Nous avons rédigé cette politique de confidentialité pour vous informer de la manière dont nous collectons, conservons, utilisons et traitons vos données à caractère personnel. Veuillez la lire attentivement avant de nous communiquer des données à caractère personnel. Notre site web (www.P41.be) utilise des cookies et des technologies similaires ; pour en savoir plus, veuillez également lire notre politique en matière de cookies.",
      who: {
        title: "Qui est P41 ?",
        p1: "Principe 41 (P41, « Nous ») est une société belge dont le siège social est établi Frans Blocklaan 14, 2620 Hemiksem, BELGIQUE, inscrite à la Banque-Carrefour des Entreprises sous le n° 0773.583.710 (RPM Anvers).",
        p2: "Vous nous connaissez comme prestataire de projets, de séminaires, de sessions de formation et d'informations sur les façons de travailler et d'entreprendre de demain. Si vous nous communiquez des données à caractère personnel, nous serons en général considérés comme responsable du traitement."
      },
      data: {
        title: "Quelles données à caractère personnel collectons-nous ?",
        intro: "Nous collectons différents types d'informations, notamment, mais sans s'y limiter :",
        list: [
          "Données d'identification personnelle (prénom, nom, numéro de téléphone, adresse, adresse e-mail)",
          "Informations personnelles (genre, formation)",
          "Expérience professionnelle (par exemple via l'envoi d'un CV)",
          "Données collectées via l'utilisation des médias (mobile, ordinateur, réseaux sociaux, chatbot)",
          "Intérêt pour notre offre, via le téléchargement de contenus",
          "Données d'identification électronique (adresse IP, cookies, connexions)"
        ]
      },
      how_collect: {
        title: "Comment collectons-nous vos données à caractère personnel ?",
        list: [
          "Inscription à nos contenus marketing",
          "Visite du site web",
          "Remplissage des formulaires du site",
          "Correspondance entrante et sortante via les canaux en ligne",
          "Demande de devis",
          "Échange de cartes de visite"
        ]
      },
      how_use: {
        title: "Comment utilisons-nous et traitons-nous vos données à caractère personnel ?",
        intro: "Nous traitons les données à caractère personnel pour respecter nos obligations légales et pour nos intérêts légitimes, notamment :",
        list: [
          "Envoi de communications marketing ciblées, de publicités, d'actualités et d'offres promotionnelles",
          "Réalisation d'enquêtes de satisfaction et d'études de marché",
          "Établissement de devis et exécution de contrats (administration, facturation, paiements)",
          "Évaluation des candidats lors du processus de recrutement"
        ],
        notice_title: "Avis important",
        notice_desc: "P41 ne vendra jamais vos données à caractère personnel. Nous ne louons ni ne vendons vos données à des tiers pour leur propre usage, sauf si vous le choisissez explicitement vous-même et y donnez votre consentement."
      },
      storage: {
        title: "Combien de temps conservons-nous vos données à caractère personnel ?",
        intro: "Nous conservons vos données à caractère personnel uniquement pendant la durée nécessaire à la finalité poursuivie, sauf si la loi impose une durée plus longue :",
        list: [
          "Relations contractuelles : jusqu'à 10 ans après la fin du contrat.",
          "Prospects : conservées 5 ans à compter du dernier contact.",
          "Candidats : conservées 2 ans après la clôture du processus de recrutement."
        ]
      },
      rights: {
        title: "Quels sont vos droits ?",
        intro: "Conformément à la législation applicable en matière de protection des données, vous disposez des droits suivants :",
        list: [
          "Droit d'accès : demander une copie des données à caractère personnel que nous détenons à votre sujet.",
          "Droit de rectification : corriger des données inexactes ou incomplètes.",
          "Droit à l'effacement : demander la suppression de vos données à caractère personnel (« droit à l'oubli »).",
          "Droit d'opposition : vous opposer au traitement à des fins de marketing direct ou fondé sur nos intérêts légitimes.",
          "Droit à la portabilité : demander le transfert de vos données à un autre responsable du traitement."
        ]
      },
      complaints: {
        title: "Des questions ou une réclamation ?",
        intro: "Si vous avez des questions sur cette déclaration ou si vous souhaitez exercer vos droits, contactez-nous à l'adresse :",
        last_updated: "Dernière mise à jour : avril 2026. Nous pouvons modifier régulièrement notre politique pour suivre l'évolution de la loi ou de la technologie."
      }
    }
  },
  academy_page: {
    h1: "P41 Academy : cours gratuits d'étude des temps, Lean et Six Sigma",
    enroll: "S'inscrire",
    courses: "Cours",
    years: "Années d'expérience pratique",
    books: "Livres publiés",
    featured: "À la une",
    loading: "Chargement des cours...",
    all: "Tous les",
    all_accent: "cours",
    all_desc: "Des formations pratiques fondées sur plus de 30 ans d'expérience en atelier. Chaque cours s'appuie sur des cas réels et des méthodes applicables dès le lendemain.",
    lang_note: "Les pages des cours sont en anglais.",
    why_tag: "Pourquoi P41 Academy",
    why_title: "Apprendre à",
    why_accent: "la source",
    f1_title: "Des cas réels",
    f1_text: "Chaque module utilise des données de projets réels de plus de 100 entreprises. Pas de théorie sans pratique.",
    f2_title: "Vidéos à la demande",
    f2_text: "Des leçons vidéo à suivre partout et à tout moment, avec un accès durable aux supports de cours et à leurs mises à jour.",
    f3_title: "Certificat de fin de formation",
    f3_text: "Vous recevez un certificat P41 à la fin d'un cours, pour attester de ce que vous avez appris.",
    companies: "Entreprises accompagnées depuis 1995",
    since: "Au service de l'industrie depuis",
    your_instructor: "Votre formateur",
    meet: "Votre formateur",
    quote: "« Je n'enseigne pas la théorie. Je partage des décennies d'expérience en atelier. »",
    bio: "Avec 31 ans d'expérience de terrain et plus de 100 entreprises accompagnées, Ives associe le génie industriel classique aux technologies de l'Industrie 4.0.",
    cta_title: "Commencez votre",
    cta_accent: "parcours",
    cta_desc: "Développez des compétences pratiques en étude des temps, qualité et amélioration des processus avec Ives De Saeger.",
    name: "Nom complet",
    name_ph: "Votre nom",
    email: "E-mail professionnel",
    course: "Cours qui vous intéresse",
    select: "Choisissez un cours...",
    submit: "Demander des informations"
  },
  seo: {
    home: {
      title: "Étude des temps, équilibrage de ligne & conseil | P41",
      description: "Étude des temps et analyse des erreurs en atelier : P41 trouve au moins 10 % de gain d'efficacité en 3 mois. Plus de 100 entreprises aidées depuis 1995."
    },
    about: {
      title: "Qui sommes-nous : Ives De Saeger et notre méthode | P41",
      description: "Découvrez la mission de P41 : relier l'héritage industriel et la gestion numérique. Rencontrez notre fondateur, Ives De Saeger, et sa méthode de terrain."
    },
    consultancy: {
      title: "Conseil en étude des temps et analyse des erreurs | P41",
      description: "Étude des temps, analyse des erreurs et améliorations concrètes en atelier, sans gros investissements : voyez où votre production perd temps et argent."
    },
    academy: {
      title: "Cours gratuits Lean, Six Sigma, étude des temps | P41",
      description: "Cours en ligne gratuits d'Ives De Saeger : étude des temps, équilibrage de ligne Yamazumi, Lean, Six Sigma Yellow Belt, SMED, AMDEC et conduite du changement."
    },
    blog: {
      title: "Blog Industrie 4.0 et efficacité industrielle | P41",
      description: "Analyses, tendances et études de cas sur l'Industrie 4.0, la transformation numérique et l'efficacité industrielle, pour mieux piloter votre production."
    },
    contact: {
      title: "Contact : un entretien gratuit sur votre atelier | P41",
      description: "Contactez nos experts pour un entretien gratuit sur vos opérations ou toute question industrielle. Ensemble, optimisons le flux de votre production."
    },
    privacy: {
      title: "Politique de confidentialité | P41",
      description: "Politique de confidentialité de P41 : notre engagement à protéger votre vie privée et à gérer vos données en toute sécurité, et les droits dont vous disposez."
    },
    timeStudy: {
      title: "Logiciel d'étude des temps et équilibrage de ligne | P41",
      description: "Logiciel d'étude des temps et d'équilibrage de ligne : temps takt, perte d'équilibrage, prix de revient par pièce et instructions de travail."
    },
    timeRegistration: {
      title: "Pointage par badge QR et suivi du temps de travail | P41",
      description: "Pointage par badge QR pour vos équipes en atelier et chez vos clients : zone GPS par site, tableau d'équipe en direct et export Excel pour la paie."
    },
    teamPlanner: {
      title: "Planification des équipes terrain : TeamPlanner | P41",
      description: "Planning journalier des équipes terrain au quart d'heure : personnes, équipes et camionnettes sur une carte, alertes avant les erreurs, projets de facture."
    }
  }
};
