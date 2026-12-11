import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-noir text-white/70 text-sm">
      <div className="container-site px-5 md:px-12 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg text-white font-semibold mb-3">
            nomdetaboutique <span className="text-vert-light">CBD</span>
          </p>
          <p className="leading-relaxed">
            Votre boutique CBD de confiance à Châtillon.
            Conseil personnalisé, produits de qualité.
          </p>
        </div>

        <div>
          <p className="font-semibold text-white mb-3">Horaires</p>
          <ul className="space-y-1">
            <li>Lundi — Fermé</li>
            <li>Mardi – Samedi — 14h à 20h</li>
            <li>Dimanche — 15h à 20h</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white mb-3">Contact</p>
          <ul className="space-y-2">
            <li>5 Passage Charlot, 92320 Châtillon</li>
            <li>
              <a href="tel:0783969911" className="hover:text-vert-light transition-colors">
                07 83 96 99 11
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 md:px-12 py-4 container-site flex flex-col sm:flex-row justify-between gap-2">
        <p>© {year} nomdetaboutique. Tous droits réservés.</p>
        <p>Produits légaux — THC &lt; 0,3 % conformément à la réglementation française.</p>
      </div>
    </footer>
  );
}
