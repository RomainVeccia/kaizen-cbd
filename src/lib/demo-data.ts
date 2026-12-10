// Données réelles du site joannedoula.fr — mode démo

export const demoServices = [
  {
    id: "1",
    title: "RDV Doula à domicile",
    slug: "rdv-doula",
    description:
      "Écoute et soutien bienveillant et sans jugement pour t'accompagner vers plus de sérénité et de confiance pendant ta grossesse et en post-partum.",
    icon: "🌿",
    image_url: null,
    sort_order: 0,
    is_published: true,
  },
  {
    id: "2",
    title: "Massage Rebozo",
    slug: "massage-rebozo",
    description:
      "Une bulle de douceur pour prendre soin de toi et accompagner les transitions. Enveloppement traditionnel mexicain pendant ou après ta grossesse.",
    icon: "🧣",
    image_url: null,
    sort_order: 1,
    is_published: true,
  },
  {
    id: "3",
    title: "Récit de naissance — Yemoya",
    slug: "recit-de-naissance",
    description:
      "Pour réécouter ou partager l'histoire de ton enfantement et garder intactes les émotions que tu as ressenties. Un souvenir audio unique.",
    icon: "🎙️",
    image_url: null,
    sort_order: 2,
    is_published: true,
  },
  {
    id: "4",
    title: "Cuisine postnatale",
    slug: "cuisine-postnatale",
    description:
      "Pour échanger et cuisiner des plats sains et bios adaptés aux besoins du post-partum. Options allaitement, sans PLV, sans gluten.",
    icon: "🍲",
    image_url: null,
    sort_order: 3,
    is_published: true,
  },
];

export const demoTarifs = [
  {
    id: "1",
    service_id: "1",
    title: "RDV Doula à domicile",
    description: "1h30 de rendez-vous individuel à domicile",
    price: 90,
    unit: "rendez-vous",
    is_featured: false,
    is_published: true,
    sort_order: 0,
  },
  {
    id: "2",
    service_id: "2",
    title: "Massage Rebozo",
    description: "1h30 à 2h de massage enveloppant à domicile",
    price: 110,
    unit: "séance",
    is_featured: false,
    is_published: true,
    sort_order: 1,
  },
  {
    id: "3",
    service_id: "3",
    title: "Récit de naissance — En visio",
    description: "RDV préparatoire + enregistrement en visio + coffret USB",
    price: 250,
    unit: "coffret",
    is_featured: false,
    is_published: true,
    sort_order: 2,
  },
  {
    id: "4",
    service_id: "3",
    title: "Récit de naissance — À domicile",
    description: "RDV préparatoire + enregistrement à domicile + coffret USB",
    price: 300,
    unit: "coffret",
    is_featured: true,
    is_published: true,
    sort_order: 3,
  },
  {
    id: "5",
    service_id: "3",
    title: "Rebozo & Récit de naissance",
    description: "Massage Rebozo + enregistrement à domicile + coffret USB",
    price: 360,
    unit: "coffret",
    is_featured: false,
    is_published: true,
    sort_order: 4,
  },
];

export const demoTestimonials = [
  {
    id: "1",
    name: "Marie L.",
    text: "Joanne a été une présence rassurante et bienveillante tout au long de ma grossesse. Je la recommande les yeux fermés !",
    rating: 5,
    date: "2024",
    is_published: true,
    sort_order: 0,
  },
  {
    id: "2",
    name: "Sophie D.",
    text: "Le massage Rebozo a été un moment magique. Joanne a un don pour mettre à l'aise et créer un espace de douceur.",
    rating: 5,
    date: "2024",
    is_published: true,
    sort_order: 1,
  },
  {
    id: "3",
    name: "Laura M.",
    text: "Grâce à Joanne, j'ai pu vivre mon accouchement en toute confiance. Son accompagnement a fait toute la différence.",
    rating: 5,
    date: "2023",
    is_published: true,
    sort_order: 2,
  },
];

export const demoBlogPosts = [
  {
    id: "1",
    title: "Qu'est-ce qu'une doula ?",
    slug: "quest-ce-quune-doula",
    excerpt:
      "Une personne au service de la femme enceinte et de sa famille : la doula est là pour apporter un soutien émotionnel et logistique.",
    content: "Contenu de l'article...",
    cover_image_url: null,
    author: "Joanne",
    is_published: true,
    published_at: "2024-06-15",
  },
];

export const demoFaq = [
  {
    id: "1",
    question: "Qu'est-ce qu'une doula ?",
    answer:
      "Une personne au service de la femme enceinte et de sa famille : la doula est là pour apporter un soutien émotionnel et logistique au cours de la grossesse, pendant l'accouchement et durant plusieurs semaines après la naissance.",
    category: "general",
    sort_order: 0,
    is_published: true,
  },
  {
    id: "2",
    question: "Une doula remplace-t-elle une sage-femme ?",
    answer:
      "Non. Mon accompagnement est non médical et proposé en complément d'un suivi par un professionnel de santé. Je ne donne jamais de conseils ni d'avis médical.",
    category: "general",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "3",
    question: "Où intervenez-vous ?",
    answer:
      "J'interviens à domicile à Châtillon et dans les communes voisines : Clamart, Vanves, Meudon, Le Plessis-Robinson, Malakoff, Fontenay-aux-Roses, Issy-les-Moulineaux, Paris Sud. Au-delà, frais de déplacement en supplément.",
    category: "pratique",
    sort_order: 2,
    is_published: true,
  },
];

export const demoStats = {
  services: demoServices.length,
  tarifs: demoTarifs.length,
  blog_posts: demoBlogPosts.length,
  testimonials: demoTestimonials.length,
  faq: demoFaq.length,
};
