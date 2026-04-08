import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { MotionReveal } from '../components/MotionReveal'
import { ServiceIcon } from '../components/ServiceIcon'
import { services } from '../data/services'

export function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <Container>
        <MotionReveal>
          <SectionHeading
            kicker="SERVICES"
            title="Strategy, craft, and motion."
            description="A focused set of design services—built for brands that want clarity, consistency, and a premium feel."
          />
        </MotionReveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(s => (
            <MotionReveal key={s.title}>
              <motion.div
                className="relative h-full overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/20 via-fuchsia-500/10 to-amber-400/10 blur-2xl" />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-200/95">
                    <ServiceIcon category={s.category} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-100/80">
                    {s.category}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-100">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-100/75">{s.description}</p>

                <motion.div
                  className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300"
                  initial={{ opacity: 0.35, x: 0 }}
                  whileHover={{ opacity: 1, x: 8 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                />
              </motion.div>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

