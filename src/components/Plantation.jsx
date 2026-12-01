export default function Plantation() {
  return (
    <section id="plantation" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src="/images/image-14.jpeg"
            alt="Équipe DJE Services avec arrosoir et outils de jardinage"
            className="w-full h-96 object-cover"
            loading="lazy"
          />
        </div>

        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-6">
            Plantation au Bénin et en Afrique
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            Une partie des revenus de nos services est reversée à la plantation au Bénin et en Afrique.
          </p>
        </div>
      </div>
    </section>
  )
}
