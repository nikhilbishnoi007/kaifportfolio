import React from 'react'
import { motion } from 'framer-motion'
import type { Skill } from '../data/skills'

type SkillBarProps = {
  skill: Skill
}

export function SkillBar({ skill }: SkillBarProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-semibold text-slate-100/90 dark:text-slate-100">{skill.label}</span>
        <span className="text-xs font-semibold text-violet-200/90">{skill.level}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

