const AVIS = [
  {
    nom: "Marie L.",
    note: 5,
    texte:
      "Super boutique, accueil très chaleureux. On m'a bien expliqué les différents produits. Je recommande vivement !",
    date: "il y a 2 semaines",
  },
  {
    nom: "Thomas R.",
    note: 5,
    texte:
      "Très bon conseil, le gérant connaît vraiment ses produits. J'ai trouvé exactement ce qu'il me fallait pour mon stress.",
    date: "il y a 1 mois",
  },
  {
    nom: "Sophie K.",
    note: 5,
    texte:
      "Boutique propre, agréable, avec un large choix. Les prix sont corrects. J'y retourne régulièrement.",
    date: "il y a 2 mois",
  },
];

export default function AvisSection() {
  return (
    <section id="avis" className="section-padding bg-white">
      <div className="container-site">
        <div className="text-center mb-12">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">
            Ce qu'ils en disent
          </p>
          <h2 className="text-3xl md:text-4xl mb-2">Avis clients</h2>
          <div className="flex items-center justify-center gap-2 text-gris mt-3">
            <span className="text-2xl font-heading font-bold text-primary">4,7</span>
            <span className="text-yellow-500 text-lg">★★★★★</span>
            <span className="text-sm">sur Google · 40+ avis</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {AVIS.map((a) => (
            <div key={a.nom} className="bg-beige rounded-2xl p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-noir">{a.nom}</p>
                  <p className="text-xs text-gris-light">{a.date}</p>
                </div>
                <span className="text-yellow-500 text-sm">{"★".repeat(a.note)}</span>
              </div>
              <p className="text-sm text-gris leading-relaxed italic">"{a.texte}"</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm"
          >
            Voir tous les avis Google
          </a>
        </div>
      </div>
    </section>
  );
}
