/**
 * Content scraped from https://www.joannedoula.fr/
 * WordPress site by Joanne Debeaupte EI
 * Scraped on 2026-03-26 for migration to Next.js
 */

// ============================================================
// SITE METADATA & BRANDING
// ============================================================

export const siteMeta = {
  title: "Joanne Doula",
  subtitle: "Doula, accompagnante perinatale",
  fullTitle: "Joanne Doula — Accompagnante perinatale a Chatillon (92)",
  copyright: "Copyright \u00a9 2024 - Joanne Debeaupte EI (Joanne Doula) - Tous droits reserves",
  owner: "Joanne Debeaupte EI",
  siret: "92848722200012",
  address: "66 rue Lasegue 92320 Chatillon",
  phone: "06 27 81 64 66",
  email: "contact@joannedoula.fr",
  instagram: "https://www.instagram.com/joanne.doula/",
  instagramHandle: "@joanne.doula",
  resalib: "https://www.resalib.fr/p/100904",
  theme: "OceanWP",
  hosting: "Hostinger International Ltd, 61 Lordou Vironos str. 6023 Larnaca, Cyprus",
};

// ============================================================
// FONTS (Adobe Fonts / Typekit)
// ============================================================

export const fonts = {
  typekitId: "fpp0yrm",
  typekitCss: "https://use.typekit.net/fpp0yrm.css",
  families: {
    // Calligraphic/handwritten font for H1 headings
    h1: {
      family: "sadey-ann",
      fallback: "sans-serif",
      usage: "H1 headings - calligraphic/handwritten style",
      exampleSize: "75px",
    },
    // Sans-serif for H2/H3 headings
    h2h3: {
      family: "remora-sans-w3",
      fallback: "sans-serif",
      usage: "H2 and H3 headings",
      exampleSize: "36-40px",
    },
    // Body text
    body: {
      family: "lato",
      fallback: "sans-serif",
      usage: "Body text (p, li, label)",
    },
    // Additional font found
    extra: {
      family: "Rubik",
      fallback: "sans-serif",
      usage: "Additional UI elements",
    },
  },
};

// ============================================================
// BRAND COLORS
// ============================================================

export const colors = {
  primary: "#a94a30", // rgb(169, 74, 48) - warm terracotta/rust - buttons, headers, accents
  primaryRgb: "rgb(169, 74, 48)",
  white: "#ffffff",
  black: "#000000",
  textGray: "#555555",
  backgroundLight: "#f5ede8", // approximate beige/cream background
  navy: "#1a2744", // dark blue used for "Recit de naissance" card
};

// ============================================================
// IMAGES & LOGO
// ============================================================

export const images = {
  logo: {
    header: "https://www.joannedoula.fr/wp-content/uploads/2024/06/cropped-cropped-cropped-JoanneLogo2Header-e1718571251464.png",
    footer: "https://www.joannedoula.fr/wp-content/uploads/2024/06/cropped-cropped-cropped-JoanneLogo2Header-e1717961193830-752x1024.png",
    designCredit: "Logo designed by Nathanaelle Debeaupte",
  },
  photoCredits: "Unsplash, Pexels, AdobeStock, Anne-Laure Seret, personal photos",
  homepage: {
    joanne_portrait: "https://www.joannedoula.fr/wp-content/uploads/2024/06/Joanne-Doula-Anne-Laure-Seret-010-M-681x1024.jpg",
  },
  quiSuisJe: {
    hero: "https://www.joannedoula.fr/wp-content/uploads/2024/06/Joanne-Doula-Anne-Laure-Seret-003-M-edited-3.jpg",
    personal1: "https://www.joannedoula.fr/wp-content/uploads/2024/06/76E6652F-9D48-44B6-BDA7-91C6EE529752_1_105_c-1024x682.jpeg",
    personal2: "https://www.joannedoula.fr/wp-content/uploads/2024/06/22788837_10154941887973053_7932037832864195200_n.jpg",
    unsplash: "https://www.joannedoula.fr/wp-content/uploads/2024/06/priscilla-du-preez-nF8xhLMmg0c-unsplash-1024x683.jpg",
  },
  rdvDoula: {
    img1: "https://www.joannedoula.fr/wp-content/uploads/2024/06/priscilla-du-preez-e1pXAShSX0o-unsplash-683x1024.jpg",
    img2: "https://www.joannedoula.fr/wp-content/uploads/2024/06/camylla-battani-son4VHt4Ld0-unsplash-1-scaled.jpg",
    img3: "https://www.joannedoula.fr/wp-content/uploads/2024/06/olivia-anne-snyder-i8ZgD6YmzyM-unsplash-scaled.jpg",
    img4: "https://www.joannedoula.fr/wp-content/uploads/2024/06/kelly-sikkema-WvVyudMd1Es-unsplash-scaled.jpg",
  },
  rebozo: {
    img1: "https://www.joannedoula.fr/wp-content/uploads/2024/05/Joanne-Doula-Anne-Laure-Seret-023-M-1024x681.jpg",
    img2: "https://www.joannedoula.fr/wp-content/uploads/2024/06/gui-franca-d5PN-P30Bo-unsplash-scaled.jpg",
    img3: "https://www.joannedoula.fr/wp-content/uploads/2024/06/Joanne-Doula-Anne-Laure-Seret-022-M.jpg",
  },
  yemoya: {
    img1: "https://www.joannedoula.fr/wp-content/uploads/soundtrap-c_S99FlDqSw-unsplash-scaled.jpg",
    img2: "https://www.joannedoula.fr/wp-content/uploads/kate-oseen-XQKUIPjPl-s-unsplash.jpg",
    img3: "https://www.joannedoula.fr/wp-content/uploads/melanie-pongratz-BECWWmIuJ2k-unsplash.jpg",
    img4: "https://www.joannedoula.fr/wp-content/uploads/soundtrap-n30_i7mx62o-unsplash.jpg",
  },
};

// ============================================================
// NAVIGATION
// ============================================================

export const navigation = {
  items: [
    { label: "ACCUEIL", href: "/" },
    {
      label: "MES SERVICES",
      href: "/mes-services",
      children: [
        { label: "RDV Doula", href: "/mes-services/rendezvousdoula" },
        { label: "Massage Rebozo", href: "/mes-services/rebozo" },
        { label: "Recit de naissance/maternite", href: "/mes-services/yemoya" },
        { label: "Cuisine postnatale", href: "/mes-services/cuisinepostnatale" },
      ],
    },
    { label: "QUI SUIS-JE", href: "/qui-suis-je" },
    { label: "CONTACT ET RDV", href: "/contact" },
    { label: "VOS MOTS DOUX", href: "/mots-doux" },
  ],
  social: {
    instagram: "https://www.instagram.com/joanne.doula/",
    email: "mailto:contact@joannedoula.fr",
  },
};

// ============================================================
// SERVICE AREAS
// ============================================================

export const serviceAreas = [
  "Chatillon",
  "Clamart",
  "Vanves",
  "Meudon",
  "Le Plessis-Robinson",
  "Malakoff",
  "Fontenay-aux-Roses",
  "Issy-les-Moulineaux",
  "Paris Sud",
];

// ============================================================
// HOMEPAGE CONTENT
// ============================================================

export const homepageContent = {
  hero: {
    heading: "Bienvenue dans mon univers !",
    subheading: "Gagner en serenite et retrouver confiance au milieu du tourbillon de la maternite, C'EST POSSIBLE !",
  },
  questions: {
    text: "Tu te poses 1000 questions sur ta grossesse, ton accouchement ? Tu ressens le besoin d\u2019etre ecoutee et soutenue ? Tu souhaites preparer l\u2019arrivee de bebe mais tu ne sais pas par ou commencer ?",
  },
  intro: {
    heading: "Moi, c'est Joanne !",
    paragraph1: "Je suis doula et accompagnante perinatale. Je suis la pour T'\u00c9COUTER, T'INFORMER et TE SOUTENIR pendant ta grossesse et apres la naissance de bebe, sans pour autant me substituer a un suivi medical par des professionnels de sante.",
    paragraph2: "J'ai a coeur d'accompagner les femmes sur leur chemin de maternite pour plus de serenite, de douceur et de joie. Tu trouveras ici toutes les informations concernant mes accompagnements et les services specifiques que je propose.",
    paragraph3: "J'ai deja hate que l'on se rencontre !",
    ctaButton: "DECOUVRES-EN PLUS SUR MOI !",
    ctaLink: "/qui-suis-je",
  },
  services: {
    heading: "MES SERVICES",
    items: [
      {
        title: "Rdv Doula a domicile",
        subtitle: "GROSSESSE et POST-PARTUM",
        href: "/mes-services/rendezvousdoula",
      },
      {
        title: "Massage Rebozo",
        subtitle: "DETENTE, BIEN-ETRE et SOUTIEN",
        href: "/mes-services/rebozo",
      },
      {
        title: "Recit de naissance",
        subtitle: "UN SOUVENIR AUDIO UNIQUE",
        href: "/mes-services/yemoya",
      },
      {
        title: "Cuisine postnatale",
        subtitle: "ADAPTEE AUX BESOINS du POST-PARTUM",
        href: "/mes-services/cuisinepostnatale",
      },
    ],
    ctaButton: "Ce que je te propose",
  },
  charter: {
    text: "Je suis signataire de la charte de l'association Doulas de France. Mon accompagnement est non medical et propose en complement d'un suivi par un professionnel de sante.",
    link: "https://doulas.info/",
  },
};

// ============================================================
// QUI SUIS-JE (ABOUT) PAGE CONTENT
// ============================================================

export const quiSuisJeContent = {
  heading: "Moi, c'est Joanne !",
  intro: {
    text: "Choisir sa doula, c'est une question de feeling ! Tu trouveras ici quelques infos sur moi, pourquoi j'ai choisi ce metier et ce que j'ai envie de t'apporter en tant que doula. Puis je t'invite a reserver un appel decouverte (offert) si tu veux echanger !",
  },
  mamanEtFemme: {
    heading: "Maman et Femme avant tout",
    paragraph1: "Je suis Joanne, j'ai 38 ans et je suis maman de 2 enfants. Chacune de mes maternites a ete source de nombreux changements dans ma vie en tant que femme active, conjointe, jeune maman puis maman de 2\u2026 J'ai fonce tete baissee et j'ai appris en marchant.",
    paragraph2: "Avec le recul, ce n'etait pas la meilleure maniere de vivre cela ! Mais ca m'a permis de prendre conscience que je voulais etre celle qui rappelle aux femmes qu'elles ne sont pas seules et celle qui serait a leurs cotes dans ce voyage aussi merveilleux que transformateur qu'est la maternite. Je me sens pleinement epanouie a cette place, a prendre soin de la femme, de la future mere ou de la mere que tu es.",
    paragraph3: "Je ne suis pas la pour te dire comment faire les choses car toi seule sais ce qui peut te convenir. Je suis plutot un guide, celle qui te tiendra la main pour aller vers tes propres choix, quels qu'ils soient.",
  },
  coreMessage: {
    text: "Quand je suis devenue maman, j'aurais aime que quelqu'un me dise \u00ab Tu n'es pas seule, je t'ecoute et je suis la pour toi. \u00bb Je veux etre cette personne-la a tes cotes.",
  },
  personalJourney: {
    part1: "Je suis devenue \u00ab grande soeur \u00bb a l'age de 16 ans ! Grande soeur ou deuxieme maman\u2026 ? Une premiere approche de ce qu'etait la maternite qui m'a donne tres vite envie d'avoir des enfants.",
    part2: "Ma fille est nee en 2014, alors que cela faisait des annees que je revais d'etre mere. Apres une grossesse sereine et une preparation classique, j'ai eu la chance de vivre un accouchement sans complications particulieres.",
    part3: "Je suis rapidement retombee enceinte et j'ai eu un petit garcon en 2016. Cette fois-ci, la grossesse est arrivee avec son lot de complications medicales et d'inquietude. Ma crevette est nee par cesarienne d'urgence, et le denouement heureux nous a rapidement rassures. Cote allaitement, a nouveau des difficultes mais notre aventure lactee a quand meme dure plus d'un an. Nous n'avions cependant pas anticipe la tornade dans laquelle nous allions nous trouver avec deux jeunes enfants a gerer\u2026",
  },
  realization: {
    paragraph1: "C'est evidemment ma propre experience de la maternite qui m'a menee jusqu'au metier de doula. J'ai ressenti la solitude, les doutes, les questionnements, la perte de confiance en moi\u2026",
    paragraph2: "En decouvrant ce metier, j'ai compris de quoi j'avais pu manquer pendant ma grossesse et en post-partum : d'une oreille attentive, de bienveillance, d'un soutien emotionnel.",
  },
  formations: [
    { period: "Mai - Juillet 2024", title: "Alimentation et cuisine postnatale, Oponopono" },
    { period: "Avril 2024", title: "Labo Rebozo - Exploration avec Anne Belargent" },
    { period: "Septembre 2023 - Janvier 2024", title: "Intervenante en education menstruelle, Academie Kiffe ton Cycle" },
    { period: "Novembre 2023", title: "Transmission Rebozo Soin d'ouverture avec Elsa Uzan" },
    { period: "Mars 2023", title: "Transmission Rebozo Soin de fermeture avec Anne Belargent" },
    { period: "Janvier - Octobre 2023", title: "Certification \u00ab Doula - accompagnante perinatale \u00bb par Envol et Matrescence" },
  ],
  funFacts: [
    "Je ne sais pas rire discretement",
    "Je suis tres maladroite. Il m'arrive donc souvent des peripeties que mes enfants adorent",
    "Je voulais etre astronome, toujours la tete dans les etoiles",
    "Je parle aux insectes et aux plantes",
    "J'aime le silence des reveils tot mais je me leve toujours trop tard !",
  ],
};

// ============================================================
// RDV DOULA SERVICE PAGE
// ============================================================

export const rdvDoulaContent = {
  heading: "Rendez-vous Doula a domicile",

  doulaQuoi: {
    heading: "Doula quoi ?",
    paragraph1: "Tu n'avais jusque-la peut-etre jamais entendu parler de ce metier !",
    paragraph2: "Etymologiquement, le mot \u00ab doula \u00bb vient du grec ancien et signifie \u00ab femme esclave \u00bb. Aujourd'hui, le role des doulas a bien sur evolue et pourrait se definir comme une personne au service de la femme enceinte, et meme de sa famille : la doula est la pour apporter un soutien emotionnel et logistique au cours de la grossesse, pendant l'accouchement et durant plusieurs semaines apres la naissance.",
  },

  enPratique: {
    heading: "En pratique, comment se passe un rendez-vous avec moi ?",
    motto: "Ecoute, presence, empathie et bienveillance sont les maitres mots de ma pratique.",
    paragraph1: "Tu as souvent des interrogations ou des reflexions a partager avec moi. Je suis la pour accueillir tes doutes et repondre aux questions qui pourront eclairer tes choix, sans jugement. J'ai aussi dans ma boite a outils des sujets a te proposer selon le stade de ta grossesse ou si tu es en post-partum.",
    paragraph2: "Je suis celle qui pourra t'apporter une aide logistique pour preparer des repas adaptes a tes besoins, pallier l'absence d'aide aupres des aines, preparer la valise de maternite\u2026",
    // CRITICAL WORDING - What a doula does NOT do:
    disclaimerExact: "Je ne te donnerai jamais de conseils ni d'avis medical. Mon role est d'etre a l'ecoute de tes besoins, d'accueillir de maniere inconditionnelle ce qui se presente a toi, emotionnellement, et de soutenir tes choix.",
    paragraph3: "Nos rendez-vous peuvent aussi etre l'occasion de te mobiliser, tester des positions pour soulager le poids du ventre, la preparation de ton accouchement, ou tout simplement profiter d'un moment dans mes rebozos\u2026",
    paragraph4: "L'objectif est que nos echanges te permettent de vivre plus sereinement cette periode de transformation et de gagner confiance en toi.",
    nonMedical: "Mon accompagnement est non medical, non therapeutique et complementaire du suivi medical assure par un professionnel de sante.",
  },

  tarif: {
    price: "90\u20ac",
    description: "POUR 1H30 DE RENDEZ-VOUS A DOMICILE",
  },

  subjects: {
    heading: "Et on parle de quoi ?",
    intro: "La liste des sujets que l'on abordera ensemble est infinie et surtout imprevisible selon ce qui se presente a toi, ce que tu traverses au moment ou l'on se rencontre. Je te propose ici quelques sujets recurrents evoques en rendez-vous. Liste non exhaustive donc !",
    pregnancy: {
      heading: "En attendant bebe\u2026",
      topics: [
        "Lieux d'accouchement",
        "Projet de naissance",
        "Questionnements et doutes",
        "Preparer l'arrivee de bebe : logistique, fratrie, couple",
        "Physiologie de la grossesse et de l'accouchement",
      ],
    },
    birth: {
      heading: "La rencontre",
      topics: [
        "En structure ou a domicile",
        "Personnes presentes",
        "Accompagnement des contractions et soulagement",
        "Role du co-parent",
        "Pret d'accessoires (peigne, rebozo\u2026)",
      ],
    },
    postpartum: {
      heading: "Quand bebe est la !",
      topics: [
        "Besoins du nouveau-ne",
        "Alimentation de bebe et de maman",
        "Soutien a l'allaitement",
        "Organisation familiale : couple, fratrie, nouveau rythme, famille elargie",
        "Sommeil",
        "Difficultes maternelles potentielles",
      ],
    },
  },
};

// ============================================================
// MASSAGE REBOZO SERVICE PAGE
// ============================================================

export const rebozoContent = {
  heading: "Massage Rebozo",

  intro: {
    paragraph1: "Le rebozo est un chale d'origine mexicaine utilise traditionnellement par les sage-femmes. Son tissage particulier lui confere a la fois robustesse et souplesse : le combo parfait pour envelopper, bercer et detendre le corps.",
  },

  pratique: {
    heading: "Presence, douceur, bercements, soutien",
    paragraph1: "Un massage rebozo est selon moi la projection physique de ce que peut t'apporter une doula : je t'enveloppe et je te berce dans mes tissus avec douceur et lenteur pour t'apporter du soutien, de la bienveillance\u2026 et qu'enfin tu t'apaises, tu t'alleges de tout ce que tu portes (physiquement, mais pas que !).",
    paragraph2: "Le massage commence par un temps d'echange et dure de 1h30 a 2h. Le massage se pratique habillee. C'est un reel moment de detente et de lacher prise pour le corps et l'esprit, un temps pour toi.",
    paragraph3: "Lors de mes accompagnements doula, je propose de tester les effets du rebozo (inclus dans le rdv).",
    paragraph4: "Resserrage simple du bassin sur demande.",
  },

  tarif: {
    price: "110\u20ac",
    description: "A DOMICILE",
  },

  useCases: {
    intro: "Je propose des moments de bien-etre et de detente profonde dans mes rebozos. Un temps pour toi qui peut accompagner les etapes cles de ta maternite : avant ton accouchement, apres la naissance, et plus globalement quand tu ressens le besoin de te recentrer, de fermer symboliquement un chapitre et etre prete a en ouvrir un nouveau.",
    pregnancy: {
      heading: "Pendant la grossesse",
      subheading: "Accompagner le corps dans sa transformation, le preparer a la grande ouverture de la naissance.",
      text: "Un massage rebozo pendant la grossesse permet de soulager et alleger ce corps qui se transforme : poids du ventre, bassin peu mobile, jambes lourdes\u2026 A l'approche de l'accouchement, il prepare symboliquement la femme a la grande ouverture du bassin. Nous pouvons egalement explorer ensemble des positions qui te soulageront au cours de l'accouchement (pret de rebozo offert !).",
    },
    postpartum: {
      heading: "Apres la naissance",
      subheading: "Prendre soin de soi, se retrouver, se recentrer.",
      text: "Un massage rebozo en post-partum peut etre propose rapidement apres l'accouchement, sauf en cas de cesarienne. C'est souvent le premier temps pour soi que la femme s'accorde apres la naissance de bebe. Ideal pour un resserrage du bassin et detendre ces bras qui portent bebe en permanence ! Il est tout a fait possible de bercer maman et bebe ensemble pour un temps suspendu dans les rebozos.",
    },
  },
};

// ============================================================
// RECIT DE NAISSANCE / YEMOYA SERVICE PAGE
// ============================================================

export const yemoyaContent = {
  heading: "Recit de naissance et de maternite",

  intro: {
    paragraph1: "Qui n'a jamais imagine enregistrer l'histoire de son accouchement au micro de Clementine Galey, creatrice du podcast Bliss ?",
    paragraph2: "En tant que doula, Joanne propose d'enregistrer des recits intimes de naissance et de maternite, car le temps efface les souvenirs et les emotions.",
  },

  reasons: [
    "Preserver les souvenirs avant qu'ils ne s'effacent",
    "Creer un enregistrement pour que l'enfant puisse ecouter l'histoire de sa naissance",
    "Permettre aux parents de verbaliser et cheminer a travers leur parcours unique et leurs emotions",
  ],

  tagline: "Cet enregistrement, c'est pour la vie, comme le premier doudou de ton enfant que tu conserveras precieusement.",

  yemoyaExplanation: "YEMOYA est le nom d'une divinite mythologique Yoruba associee a l'eau et a la maternite. La reference lie les eaux de la grossesse a la transformation maternelle.",
  yemoyaSlogan: "YEMOYA, et les voix des meres prennent vie !",

  packages: [
    {
      name: "Enregistrement a domicile",
      features: [
        "Rendez-vous preparatoire (video/telephone)",
        "Materiel professionnel apporte a domicile",
        "Seance d'enregistrement a domicile",
        "Coffret USB personnalise",
      ],
      price: "300\u20ac",
      note: "+ frais de deplacement si >20km",
    },
    {
      name: "Rebozo & Enregistrement a domicile",
      features: [
        "Rendez-vous preparatoire",
        "Visite professionnelle a domicile",
        "Moment de bien-etre rebozo",
        "Seance d'enregistrement",
        "Coffret USB personnalise",
      ],
      price: "360\u20ac",
      note: "+ frais de deplacement si >20km",
    },
    {
      name: "Enregistrement en visio",
      features: [
        "Rendez-vous preparatoire",
        "Enregistrement sur plateforme professionnelle",
        "Coffret USB personnalise livre a domicile",
      ],
      price: "250\u20ac",
    },
  ],

  extras: {
    coParent: "Enregistrement du co-parent disponible avec tarif special",
    rebozo: "Le rebozo peut preceder l'enregistrement pour un recentrage emotionnel",
  },
};

// ============================================================
// CUISINE POSTNATALE SERVICE PAGE
// ============================================================

export const cuisinePostnataleContent = {
  heading: "Atelier Cuisine postnatale",
  status: "coming_soon",
  message: "Cette proposition mijote a petit feu ! Je peaufine mon offre et je reviens t'en dire plus tres vite.",
  launchDate: "Septembre 2024",
};

// ============================================================
// CONTACT PAGE
// ============================================================

export const contactContent = {
  heading: "Contact et RDV",
  phone: "06 27 81 64 66",
  email: "contact@joannedoula.fr",
  resalib: "https://www.resalib.fr/p/100904",
  instagram: "https://www.instagram.com/joanne.doula/",
  discoveryOffer: "Premier Rendez-vous Decouverte de 30 min offert (telephone ou visio)",
  formFields: ["Prenom", "Nom", "Email", "Telephone", "Message"],
};

// ============================================================
// MENTIONS LEGALES (LEGAL NOTICES)
// ============================================================

export const mentionsLegales = {
  heading: "Mentions legales",

  editeur: {
    heading: "Editeur du site",
    name: "Joanne Debeaupte EI",
    siret: "92848722200012",
    address: "66 rue Lasegue 92320 Chatillon",
    phone: "06 27 81 64 66",
    email: "contact@joannedoula.fr",
    directeur: "Joanne Debeaupte",
  },

  hebergeur: {
    heading: "Hebergeur",
    name: "Hostinger International Ltd",
    type: "societe a responsabilite limitee de droit chypriote",
    address: "61 Lordou Vironos str. 6023 Larnaca, Cyprus",
  },

  conditionsUtilisation: {
    heading: "Conditions d'utilisation",
    text: "Le site fonctionne selon des conditions generales accessibles sur le site. Les utilisateurs reconnaissent leur acceptation en visitant le site. Les conditions peuvent etre modifiees a tout moment sans preavis.",
  },

  responsabilite: {
    heading: "Limitation de responsabilite",
    text: "Les informations sont exactes mais peuvent contenir des erreurs ou omissions. Les utilisateurs doivent signaler les problemes par email. Le contenu telecharge est aux risques de l'utilisateur.",
    photoCredits: "Unsplash, Pexels, AdobeStock, Anne-Laure Seret, photos personnelles",
  },

  proprieteIntellectuelle: {
    heading: "Propriete intellectuelle",
    text: "Tout le contenu du site - textes, images, videos, logos - appartient exclusivement a Joanne Debeaupte et beneficie de la protection legale. Logo concu par Nathanaelle Debeaupte. Certaines photos sont libres de droits ou creditees a Anne-Laure Seret. Toute reproduction sans autorisation ecrite est interdite.",
  },
};

// ============================================================
// POLITIQUE DE CONFIDENTIALITE (PRIVACY POLICY)
// ============================================================

export const politiqueConfidentialite = {
  heading: "Politique de confidentialite",

  organisation: {
    name: "Joanne Debeaupte EI",
    siret: "92848722200012",
    address: "66 rue Lasegue, 92320 Chatillon",
  },

  collecte: {
    navigation: "Cookies et informations collectees automatiquement via l'adresse IP pour ameliorer les performances du site lors de futures visites.",
    formulaire: "Informations volontairement fournies via le formulaire de contact : nom, prenom, ville, email et numero de telephone, utilisees uniquement pour le contact et la prise de rendez-vous.",
  },

  conservation: "Les donnees sont conservees durant 3 ans maximum apres notre dernier contact.",

  finalites: [
    "Identification et contact du client",
    "Execution du service",
    "Creation de contrats et factures",
  ],

  consentement: "Les utilisateurs doivent consentir a la collecte de donnees pour recevoir les services. Le consentement peut etre retire a tout moment par contact ecrit avec le responsable du traitement sans affecter le traitement licite prealable.",

  droits: "Les personnes peuvent demander la modification, la correction ou la suppression de leurs donnees personnelles.",

  responsable: {
    name: "Joanne Debeaupte",
    email: "contact@joannedoula.fr",
  },
};

// ============================================================
// CGV (CONDITIONS GENERALES DE VENTE)
// ============================================================

export const cgv = {
  heading: "Conditions generales de vente",
  note: "Les CGV detaillees sont disponibles en PDF : CGV-Joanne-Debeaupte-EI-250310.pdf",
  pdfUrl: "https://www.joannedoula.fr/wp-content/uploads/CGV-Joanne-Debeaupte-EI-250310.pdf",
};

// ============================================================
// FOOTER
// ============================================================

export const footerContent = {
  links: {
    heading: "Liens utiles",
    items: [
      { label: "Mentions Legales", href: "/mentions-legales" },
      { label: "Conditions Generales de Vente", href: "/conditions-generales-de-vente" },
      { label: "Politique de Confidentialite", href: "/politique-de-confidentialite" },
    ],
  },
  charter: {
    text: "Je suis signataire de la charte de l'association Doulas de France.",
    link: "https://doulas.info/",
    linkText: "charte de l'association Doulas de France",
    disclaimer: "Mon accompagnement est non medical et propose en complement d'un suivi par un professionnel de sante.",
  },
  copyright: "Copyright \u00a9 2024 - Joanne Debeaupte EI (Joanne Doula) - Tous droits reserves",
};
