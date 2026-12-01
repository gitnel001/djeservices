import { useEffect } from 'react'

const services = [
  { title: 'Nettoyage professionnel', image: '/images/image-2.jpeg' },
  { title: 'Hygiène et désinfection', image: '/images/image-6.jpeg' },
  { title: 'Assainissement', image: '/images/image-3.jpeg' },
  { title: 'Lutte antiparasitaire', image: '/images/image-4.jpeg' },
  { title: 'Protection durable des bâtiments', image: '/images/image-15.jpeg' }
]

export default function Services() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('scroll-visible')
          }, index * 100)
        }
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('.service-card').forEach(card => {
      observer.observe(card)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4">
            Nos Services
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Des solutions complètes pour tous vos besoins de nettoyage et d'entretien professionnel
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {services.map(service => (
            <div
              key={service.title}
              className="service-card scroll-hidden w-full md:w-[calc((100%-4rem)/3)] bg-surface rounded-xl overflow-hidden shadow-sm"
            >
              <div className="h-48 overflow-hidden bg-gray-200">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-text">{service.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
