import React from 'react'
import { motion } from 'framer-motion'
import type { Project } from '../data/projects'

type ProjectCardProps = {
  project: Project
  onSelect?: (project: Project) => void
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      layout
      className="group relative rounded-3xl border border-white/10 bg-white/5 p-0 shadow-glow/0"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
    >
      <button
        type="button"
        onClick={() => onSelect?.(project)}
        className="block w-full text-left"
        aria-label={`Open project: ${project.title}`}
      >
        <div className="relative overflow-hidden rounded-3xl">
          <motion.img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="h-56 w-full object-cover transition-transform duration-500 will-change-transform group-hover:scale-[1.05]"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-100" />

          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-0 p-5"
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/90 backdrop-blur">
                {project.category}
              </span>
              <span className="text-[11px] font-semibold text-white/70">{project.year}</span>
            </div>
            <h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-white/75">{project.description}</p>
          </motion.div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-base font-semibold text-slate-100">{project.title}</h3>
            <span className="text-xs font-semibold text-violet-200/80">{project.year}</span>
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-slate-200/80">{project.description}</p>
        </div>
      </button>
    </motion.article>
  )
}

