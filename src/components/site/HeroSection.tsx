import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-vert section-padding overflow-hidden">
      <div className="container-site relative z-10">
        <div className="max-w-2xl">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">
            Châtillon · 92320
          </p>
          <h1 className="mb-6 text-noir">
            Votre boutique
            <br />
            <em className="text-primary not-italic">CBD</em> à Châtillon
          </h1>
          <p className="text-gris text-lg leading-relaxed mb-8 max-w-lg">
            Huiles, fleurs, cosmétiques — des produits soigneusement sélectionnés
            pour accompagner votre bien-être au quotidien. Conseil personnalisé,
            ambiance bienveillante.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/#produits" className="btn-primary text-center">
              Découvrir nos produits
            </Link>
            <Link href="/#contact" className="btn-outline text-center">
              Nous trouver
            </Link>
          </div>

          {/* Badges */}
          <div className="mt-10 flex flex-wrap gap-4 text-sm text-gris">
            <span className="flex items-center gap-2">
              <span className="text-primary font-bold text-base">★ 4,7</span>
              40+ avis Google
            </span>
            <span className="text-gris-light">·</span>
            <span>CB acceptée</span>
            <span className="text-gris-light">·</span>
            <span>THC &lt; 0,3 %</span>
          </div>
        </div>
      </div>

      {/* Décoration géométrique */}
      <div
        aria-hidden
        className="absolute right-0 top-0 h-full w-1/3 opacity-10"
        style={{
          background:
            "radial-gradient(circle at 80% 50%, var(--vert) 0%, transparent 70%)",
        }}
      />
    </section>
  );
}
