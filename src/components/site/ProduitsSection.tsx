const PRODUITS = [
  {
    emoji: "🫙",
    titre: "Huiles CBD",
    description:
      "Concentrés à spectre complet ou isolat, différents dosages. Idéales pour une routine quotidienne bien-être.",
    tags: ["Spectre complet", "Isolat", "Bio"],
  },
  {
    emoji: "🌿",
    titre: "Fleurs CBD",
    description:
      "Fleurs séchées soigneusement sélectionnées, indoor et greenhouse, pour une expérience aromatique naturelle.",
    tags: ["Indoor", "Greenhouse", "Terpènes préservés"],
  },
  {
    emoji: "✨",
    titre: "Cosmétiques CBD",
    description:
      "Crèmes, baumes et soins enrichis en CBD pour prendre soin de votre peau au naturel.",
    tags: ["Vegan", "Sans parabène", "Formules douces"],
  },
  {
    emoji: "🍬",
    titre: "Infusions & Comestibles",
    description:
      "Tisanes, bonbons et autres produits comestibles au CBD pour une pause relaxante.",
    tags: ["Naturel", "Relaxant", "Savoureux"],
  },
];

export default function ProduitsSection() {
  return (
    <section id="produits" className="section-padding bg-white">
      <div className="container-site">
        <div className="text-center mb-12">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">
            Notre sélection
          </p>
          <h2 className="text-3xl md:text-4xl mb-4">Nos produits</h2>
          <p className="text-gris max-w-xl mx-auto">
            Chaque produit est choisi pour sa qualité et son efficacité.
            Notre équipe vous guide vers ce qui vous correspond le mieux.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUITS.map((p) => (
            <div
              key={p.titre}
              className="bg-beige rounded-2xl p-6 flex flex-col gap-3 hover:shadow-md transition-shadow"
            >
              <span className="text-3xl" role="img" aria-label={p.titre}>
                {p.emoji}
              </span>
              <h3 className="text-lg font-heading font-semibold">{p.titre}</h3>
              <p className="text-sm text-gris leading-relaxed flex-1">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-vert-pale text-vert-dark px-2.5 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-gris-light text-sm mt-8">
          Stocks et disponibilités variables — venez nous rendre visite pour découvrir la sélection du moment.
        </p>
      </div>
    </section>
  );
}
