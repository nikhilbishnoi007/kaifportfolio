import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { ContactForm } from '../components/ContactForm'
import { MotionReveal } from '../components/MotionReveal'
import { SectionHeading } from '../components/SectionHeading'
import { SocialLinks } from '../components/SocialLinks'

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8 lg:p-10">
          <motion.div
            aria-hidden="true"
            className="absolute -right-28 -top-28 h-64 w-64 rounded-full bg-gradient-to-tr from-violet-500/20 via-fuchsia-500/15 to-amber-400/10 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-gradient-to-tr from-amber-400/15 via-fuchsia-500/10 to-violet-500/15 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <MotionReveal>
                <SectionHeading
                  kicker="CONTACT"
                  title="Let’s build something premium."
                  description="Send a message and I’ll reply with next steps, timelines, and a clear plan."
                />
              </MotionReveal>

              <MotionReveal delayMs={120}>
                <p className="mt-6 text-base leading-relaxed text-slate-100/80 sm:text-lg">
                  Prefer email? Reach out directly, or use the form for project details. I’m happy to collaborate on branding, UI systems, and illustration-driven campaigns.
                </p>

                <div className="mt-6">
                  <p className="text-sm font-semibold tracking-widest text-violet-200/80">SOCIAL</p>
                  <div className="mt-3">
                    <SocialLinks />
                  </div>
                </div>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm font-semibold text-slate-100">Response</p>
                    <p className="mt-1 text-xs font-semibold text-slate-100/70">Within 24–48 hours</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm font-semibold text-slate-100">Availability</p>
                    <p className="mt-1 text-xs font-semibold text-slate-100/70">Open for select projects</p>
                  </div>
                </div>
              </MotionReveal>
            </div>

            <MotionReveal delayMs={200}>
              <ContactForm />
            </MotionReveal>
          </div>
        </div>
      </Container>
    </section>
  )
}

