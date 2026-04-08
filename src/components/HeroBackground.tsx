import React from 'react'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function HeroBackground() {
  const reduceMotion = usePrefersReducedMotion()
  const float = reduceMotion
    ? {}
    : {
        animate: { y: [0, -14, 0], x: [0, 10, 0] },
        transition: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
      }

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        {...float}
        className="absolute left-[-140px] top-[-120px] h-72 w-72 rounded-full bg-gradient-to-br from-violet-500/30 via-fuchsia-500/20 to-amber-400/20 blur-2xl"
      />
      <motion.div
        {...(reduceMotion ? {} : { animate: { y: [0, 18, 0], x: [0, -16, 0] }, transition: { duration: 12, repeat: Infinity, ease: 'easeInOut' } })}
        className="absolute right-[-160px] top-[40px] h-80 w-80 rounded-full bg-gradient-to-br from-fuchsia-500/25 via-violet-500/20 to-amber-400/15 blur-2xl"
      />
      <motion.div
        {...(reduceMotion ? {} : { animate: { y: [0, -22, 0] }, transition: { duration: 10, repeat: Infinity, ease: 'easeInOut' } })}
        className="absolute bottom-[-220px] left-[18%] h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-amber-400/20 via-violet-500/15 to-fuchsia-500/10 blur-2xl"
      />

      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="rgba(168,85,247,0.0)" />
            <stop offset="0.25" stopColor="rgba(168,85,247,0.35)" />
            <stop offset="0.55" stopColor="rgba(244,114,182,0.28)" />
            <stop offset="1" stopColor="rgba(251,191,36,0.0)" />
          </linearGradient>
        </defs>
        <motion.path
          d="M-50 140 C 180 80, 300 250, 560 180 C 780 120, 920 40, 1250 100"
          stroke="url(#lineGrad)"
          strokeWidth="2"
          fill="none"
          {...(reduceMotion ? {} : { animate: { pathLength: [0.25, 1], opacity: [0.3, 0.85] }, transition: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' } })}
        />
        <motion.path
          d="M-50 340 C 160 310, 280 420, 520 380 C 760 340, 920 230, 1250 260"
          stroke="url(#lineGrad)"
          strokeWidth="2"
          fill="none"
          {...(reduceMotion ? {} : { animate: { pathLength: [0.25, 1], opacity: [0.25, 0.7] }, transition: { duration: 5.3, repeat: Infinity, ease: 'easeInOut' } })}
        />
      </svg>
    </div>
  )
}

