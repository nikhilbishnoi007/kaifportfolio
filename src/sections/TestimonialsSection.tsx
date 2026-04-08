import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { MotionReveal } from '../components/MotionReveal'
import { SectionHeading } from '../components/SectionHeading'
import { TestimonialCarousel } from '../components/TestimonialCarousel'
import { testimonials } from '../data/testimonials'

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <MotionReveal>
            <SectionHeading
              kicker="TESTIMONIALS"
              title="Teams trust the details."
              description="A few words from clients and collaborators—focused on consistency, clarity, and premium craft."
            />

            <motion.div
              className="mt-8 rounded-[2.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="text-sm font-semibold text-slate-100/85">What I optimize</p>
              <ul className="mt-4 space-y-3 text-sm font-semibold text-slate-100/70">
                <li>• Design systems that stay coherent</li>
                <li>• Motion that improves attention</li>
                <li>• UI details that feel premium</li>
              </ul>
            </motion.div>
          </MotionReveal>

          <MotionReveal delayMs={140}>
            <TestimonialCarousel items={testimonials} />
          </MotionReveal>
        </div>
      </Container>
    </section>
  )
}

