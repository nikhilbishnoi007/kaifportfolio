import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { AnimatedHeadline } from '../components/AnimatedHeadline'
import { HeroBackground } from '../components/HeroBackground'
import { MotionReveal } from '../components/MotionReveal'
import avatar from '../assets/avatar.svg'

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden py-14 sm:py-20">
      <HeroBackground />
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <MotionReveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-100/85 backdrop-blur">
                Premium visual design • Animated systems
              </span>
              <span className="text-xs font-semibold tracking-widest text-violet-200/80">BASED EVERYWHERE</span>
            </div>

            <AnimatedHeadline
              name="Kaif"
              phrases={['Premium Branding', 'Fluid UI Design', 'Illustration & Art Direction', 'Social Creative']}
            />

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-100/80 sm:text-lg">
              I design minimal, creative agency-grade identities and interfaces—crafted for clarity, emotion, and conversion.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#portfolio">View Projects</Button>
              <Button variant="ghost" href="#contact" ariaLabel="Contact Kaif">
                Let’s Collaborate
              </Button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-sm font-semibold text-slate-100">4+ Years</p>
                <p className="mt-1 text-xs font-semibold text-slate-100/70">Design Craft</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-sm font-semibold text-slate-100">30+ Launches</p>
                <p className="mt-1 text-xs font-semibold text-slate-100/70">Brand + UI</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-sm font-semibold text-slate-100">Motion-Ready</p>
                <p className="mt-1 text-xs font-semibold text-slate-100/70">Systems</p>
              </div>
            </div>
          </MotionReveal>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="absolute -inset-6 -z-10"
            >
              <div className="h-full w-full rounded-[2.5rem] bg-gradient-to-tr from-violet-500/15 via-fuchsia-500/10 to-amber-400/10 blur-2xl" />
            </motion.div>

            <motion.div
              className="relative rounded-[2.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              whileHover={{ rotate: -0.7, scale: 1.01 }}
            >
              <motion.img
                src={avatar}
                alt="Profile placeholder"
                loading="lazy"
                decoding="async"
                className="mx-auto w-full max-w-[330px]"
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <motion.div
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-sm font-semibold text-slate-100">Design Direction</p>
                  <p className="mt-1 text-xs font-semibold text-slate-100/70">Art + Composition</p>
                </motion.div>
                <motion.div
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-sm font-semibold text-slate-100">Interface Craft</p>
                  <p className="mt-1 text-xs font-semibold text-slate-100/70">Systems + Motion</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}

