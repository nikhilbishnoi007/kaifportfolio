import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { MotionReveal } from '../components/MotionReveal'
import { SkillBar } from '../components/SkillBar'
import { SectionHeading } from '../components/SectionHeading'
import avatar from '../assets/avatar.svg'
import { skills } from '../data/skills'

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="relative">
            <MotionReveal>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="relative rounded-[2.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
                whileHover={{ rotate: -0.6, scale: 1.01 }}
              >
                <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-violet-500/15 via-fuchsia-500/10 to-amber-400/10 blur-2xl" />
                <img
                  src={avatar}
                  alt="Kaif profile placeholder"
                  loading="lazy"
                  decoding="async"
                  className="mx-auto w-full max-w-[360px] rounded-[2rem]"
                />
              </motion.div>
            </MotionReveal>
          </div>

          <div>
            <MotionReveal>
              <SectionHeading
                kicker="ABOUT"
                title="Design with intention."
                description="I blend branding, typography, and UI craft to create systems that feel premium—and work across channels."
              />
            </MotionReveal>

            <MotionReveal delayMs={120}>
              <p className="mt-6 text-base leading-relaxed text-slate-100/80 sm:text-lg">
                My approach is minimal but expressive: soft gradients, confident type, and motion that guides attention. Whether it’s a brand identity or a product interface, I build cohesive experiences that scale.
              </p>
            </MotionReveal>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <MotionReveal delayMs={180}>
                <div className="space-y-5">
                  <p className="text-sm font-semibold tracking-widest text-violet-200/80">CORE SKILLS</p>
                  {skills.slice(0, 3).map(skill => (
                    <SkillBar key={skill.id} skill={skill} />
                  ))}
                </div>
              </MotionReveal>

              <MotionReveal delayMs={240}>
                <div className="space-y-5">
                  <p className="text-sm font-semibold tracking-widest text-violet-200/80">SPECIALTIES</p>
                  {skills.slice(3).map(skill => (
                    <SkillBar key={skill.id} skill={skill} />
                  ))}
                </div>
              </MotionReveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

