import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { FaBroom, FaCircleCheck, FaMagnifyingGlass, FaSprayCanSparkles, FaTriangleExclamation } from 'react-icons/fa6'

const steps = [
  { title: 'Inspection des lieux', Icon: FaMagnifyingGlass },
  { title: 'Évaluation des risques', Icon: FaTriangleExclamation },
  { title: 'Choix des produits et équipements adaptés', Icon: FaSprayCanSparkles },
  { title: 'Intervention', Icon: FaBroom },
  { title: 'Contrôle qualité et rapport', Icon: FaCircleCheck }
]

export default function HowItWorks() {
  const listRef = useRef(null)
  const inView = useInView(listRef, { amount: 0.3 })
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)

  // Le flux avance d'étape en étape tant que la section est visible
  useEffect(() => {
    if (!inView || reduceMotion) return
    const timer = setInterval(() => setActive(i => (i + 1) % steps.length), 1500)
    return () => clearInterval(timer)
  }, [inView, reduceMotion])

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-text text-center mb-16">
          Notre méthode de travail
        </h2>

        <ol ref={listRef} className="flex flex-col lg:flex-row lg:items-start">
          {steps.map(({ title, Icon }, i) => {
            const reached = reduceMotion || i <= active
            const current = !reduceMotion && i === active

            return (
              <motion.li
                key={title}
                className="relative flex-1 flex flex-col items-center text-center pb-12 last:pb-0 lg:pb-0"
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                {/* Liaison vers l'étape suivante : verticale sur mobile, horizontale sur grand écran */}
                {i < steps.length - 1 && (
                  <>
                    <span className="lg:hidden absolute left-1/2 -translate-x-1/2 bottom-1 h-10 w-1 rounded bg-border overflow-hidden" aria-hidden="true">
                      <motion.span className="block w-full h-full bg-accent origin-top" initial={false} animate={{ scaleY: reduceMotion || i < active ? 1 : 0 }} transition={{ duration: 0.6 }} />
                    </span>
                    <span className="hidden lg:block absolute top-12 left-[calc(50%+3.5rem)] w-[calc(100%-7rem)] h-1 rounded bg-border overflow-hidden" aria-hidden="true">
                      <motion.span className="block w-full h-full bg-accent origin-left" initial={false} animate={{ scaleX: reduceMotion || i < active ? 1 : 0 }} transition={{ duration: 0.6 }} />
                    </span>
                  </>
                )}

                <div className="relative mb-4">
                  {current && (
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-accent"
                      initial={{ scale: 1, opacity: 0.8 }}
                      animate={{ scale: 1.45, opacity: 0 }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                      aria-hidden="true"
                    />
                  )}
                  <motion.div
                    className={`w-24 h-24 rounded-full border-2 flex items-center justify-center shadow-md transition-colors duration-500 ${
                      current ? 'bg-accent border-accent text-white' : reached ? 'bg-surface border-accent text-accent' : 'bg-surface border-primary/30 text-primary'
                    }`}
                    animate={{ scale: current ? 1.12 : 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  >
                    <Icon className="w-9 h-9" aria-hidden="true" />
                  </motion.div>
                </div>

                <h3 className="text-xl font-bold text-text max-w-[12rem]">{title}</h3>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
