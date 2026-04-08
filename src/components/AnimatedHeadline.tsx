import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type AnimatedHeadlineProps = {
  name: string
  phrases: string[]
  intervalMs?: number
}

export function AnimatedHeadline({ name, phrases, intervalMs = 3300 }: AnimatedHeadlineProps) {
  const reduceMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)

  const safePhrases = useMemo(() => (phrases.length ? phrases : [name]), [phrases, name])

  useEffect(() => {
    if (reduceMotion) return
    const t = window.setInterval(() => setIndex(i => (i + 1) % safePhrases.length), intervalMs)
    return () => window.clearInterval(t)
  }, [reduceMotion, intervalMs, safePhrases.length])

  const current = safePhrases[index] ?? name

  return (
    <div className="relative inline-block">
      <span className="block text-sm font-semibold tracking-widest text-violet-300/80 sm:text-base">Graphic Designer</span>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-100 sm:text-6xl">
        <AnimatePresence mode="wait">
          <motion.span
            key={current}
            initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-baseline gap-3"
          >
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent">
              {current}
            </span>
            <span className="text-slate-100/80">— {name}</span>
          </motion.span>
        </AnimatePresence>
      </h1>
    </div>
  )
}

