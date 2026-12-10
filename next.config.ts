import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "tdcimclehkedtjkmixwl.supabase.co" },
    ],
  },
  // Redirections des anciennes URLs WordPress vers les nouvelles
  async redirects() {
    return [
      // Pages services WordPress → nouvelles pages
{ source: "/rdv-doula", destination: "/mes-services/rendezvousdoula", permanent: true },
      { source: "/rendez-vous-doula", destination: "/mes-services/rendezvousdoula", permanent: true },
      { source: "/soin-rebozo", destination: "/mes-services/rebozo", permanent: true },
      { source: "/massage-rebozo", destination: "/mes-services/rebozo", permanent: true },
      { source: "/rebozo", destination: "/mes-services/rebozo", permanent: true },
      { source: "/recit-de-naissance", destination: "/mes-services/yemoya", permanent: true },
      { source: "/yemoya", destination: "/mes-services/yemoya", permanent: true },
      { source: "/cuisine-postnatale", destination: "/mes-services/cuisinepostnatale", permanent: true },

      // Pages WordPress avec structure /mes-services/
      { source: "/mes-services/rebozo-2", destination: "/mes-services/rebozo", permanent: true },

      // Ancienne page mots doux
      { source: "/mots-doux", destination: "/temoignages", permanent: true },
      { source: "/vos-mots-doux", destination: "/temoignages", permanent: true },

      // Ancienne page contact
      { source: "/contact-et-rdv", destination: "/contact", permanent: true },

      // Politique de confidentialité WordPress
      { source: "/politique-de-confidentialite-2", destination: "/politique-de-confidentialite", permanent: true },
      { source: "/privacy-policy", destination: "/politique-de-confidentialite", permanent: true },

      // Anciennes pages WordPress génériques
      { source: "/accueil", destination: "/", permanent: true },
      { source: "/a-propos", destination: "/qui-suis-je", permanent: true },

      // MamaTerre — ancienne URL
      { source: "/recherche", destination: "/mamaterre", permanent: true },
    ];
  },
};

export default nextConfig;
