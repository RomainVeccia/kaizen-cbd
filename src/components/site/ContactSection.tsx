const HORAIRES = [
  { jour: "Lundi", heure: "Fermé", ferme: true },
  { jour: "Mardi", heure: "14h – 20h", ferme: false },
  { jour: "Mercredi", heure: "14h – 20h", ferme: false },
  { jour: "Jeudi", heure: "14h – 20h", ferme: false },
  { jour: "Vendredi", heure: "14h – 20h", ferme: false },
  { jour: "Samedi", heure: "14h – 20h", ferme: false },
  { jour: "Dimanche", heure: "15h – 20h", ferme: false },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-beige-dark">
      <div className="container-site">
        <div className="text-center mb-12">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">
            Venir nous voir
          </p>
          <h2 className="text-3xl md:text-4xl">Infos pratiques</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Infos contact */}
          <div className="bg-white rounded-2xl p-7 shadow-sm space-y-5">
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
                Adresse
              </p>
              <p className="text-noir">5 Passage Charlot</p>
              <p className="text-noir">92320 Châtillon</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
                Téléphone
              </p>
              <a
                href="tel:0783969911"
                className="text-noir hover:text-primary transition-colors font-medium"
              >
                07 83 96 99 11
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
                Paiement
              </p>
              <p className="text-gris text-sm">Carte bancaire · Espèces</p>
            </div>
            <a
              href="https://maps.google.com/?q=5+Passage+Charlot+92320+Châtillon"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary block text-center mt-4"
            >
              Itinéraire Google Maps
            </a>
          </div>

          {/* Horaires */}
          <div className="bg-white rounded-2xl p-7 shadow-sm">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-4">
              Horaires d'ouverture
            </p>
            <ul className="space-y-2.5">
              {HORAIRES.map((h) => (
                <li key={h.jour} className="flex justify-between text-sm">
                  <span className="text-gris">{h.jour}</span>
                  <span
                    className={
                      h.ferme ? "text-gris-light italic" : "font-medium text-noir"
                    }
                  >
                    {h.heure}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-gris-light mt-4">
              * Horaires hors vacances et jours fériés
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
