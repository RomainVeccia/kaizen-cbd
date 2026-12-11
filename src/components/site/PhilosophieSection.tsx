export default function PhilosophieSection() {
  return (
    <section id="philosophie" className="section-padding bg-gradient-vert">
      <div className="container-site">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">
              Notre philosophie
            </p>
            <h2 className="text-3xl md:text-4xl mb-6">
              改善 — L'amélioration continue
            </h2>
            <div className="space-y-4 text-gris leading-relaxed">
              <p>
                <strong className="text-noir">nomdetaboutique</strong> est un mot japonais qui signifie
                « amélioration continue ». C'est notre philosophie : vous accompagner dans
                une démarche de bien-être progressive, à votre rythme.
              </p>
              <p>
                Nous croyons que le bien-être ne se construit pas en un jour.
                Chaque petite habitude positive compte. Le CBD peut être l'un de ces
                outils — à condition de choisir les bons produits et de les utiliser
                de la bonne façon.
              </p>
              <p>
                C'est pourquoi nous prenons le temps de vous conseiller,
                de répondre à vos questions, et de vous orienter vers ce qui
                vous correspond vraiment.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { chiffre: "4,7★", label: "Note Google" },
              { chiffre: "40+", label: "Avis clients" },
              { chiffre: "2+", label: "Ans d'expérience" },
              { chiffre: "100%", label: "Conseil gratuit" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-6 text-center shadow-sm"
              >
                <p className="text-3xl font-heading font-bold text-primary mb-1">
                  {item.chiffre}
                </p>
                <p className="text-sm text-gris">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
