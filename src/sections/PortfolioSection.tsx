import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { MotionReveal } from '../components/MotionReveal'
import { ProjectCard } from '../components/ProjectCard'
import type { ProjectCategory } from '../data/projects'
import { projectCategories, projects } from '../data/projects'

type Filter = 'All' | ProjectCategory

export function PortfolioSection() {
  const [filter, setFilter] = useState<Filter>('All')

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return projects
    return projects.filter(p => p.category === filter)
  }, [filter])

  const filters: Filter[] = ['All', ...projectCategories]

  return (
    <section id="portfolio" className="py-16 sm:py-24">
      <Container>
        <MotionReveal>
          <SectionHeading
            kicker="PROJECTS"
            title="Selected work with a premium finish."
            description="A small set of brand systems, UI design, illustration, and social creative—built with motion-ready detail."
          />
        </MotionReveal>

        <MotionReveal delayMs={120}>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {filters.map(f => {
              const isActive = filter === f
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`relative rounded-full border px-4 py-2 text-sm font-semibold transition backdrop-blur focus:outline-none focus:ring-2 focus:ring-violet-400/60 ${
                    isActive
                      ? 'border-white/20 bg-gradient-to-r from-violet-500/25 via-fuchsia-500/20 to-amber-400/15 text-slate-100'
                      : 'border-white/10 bg-white/5 text-slate-100/80 hover:bg-white/10'
                  }`}
                  aria-pressed={isActive}
                >
                  {f}
                  {isActive ? (
                    <motion.span
                      layoutId="filterGlow"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-400/25 via-fuchsia-400/20 to-amber-300/20 blur-sm"
                    />
                  ) : null}
                </button>
              )
            })}
          </div>
        </MotionReveal>

        <MotionReveal delayMs={180}>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map(p => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  )
}

