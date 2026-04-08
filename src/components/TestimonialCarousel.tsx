import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Testimonial } from '../data/testimonials'

type TestimonialCarouselProps = {
  items: Testimonial[]
  intervalMs?: number
}

export function TestimonialCarousel({ items, intervalMs = 6500 }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0)

  const safeItems = items.length ? items : []
  const count = safeItems.length

  const go = (next: number) => {
    if (!count) return
    const wrapped = ((next % count) + count) % count
    setIndex(wrapped)
  }

  useEffect(() => {
    if (count <= 1) return
    const t = window.setInterval(() => go(index + 1), intervalMs)
    return () => window.clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, intervalMs, index])

  const active = safeItems[index]

  const dots = useMemo(() => {
    if (!count) return []
    return new Array(count).fill(null).map((_, i) => i)
  }, [count])

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {active ? (
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset] backdrop-blur"
          >
            <p className="text-sm leading-relaxed text-slate-100/85 md:text-base">“{active.quote}”</p>
            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-100">{active.name}</p>
                <p className="text-xs font-semibold text-violet-200/80">{active.role}</p>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                {dots.slice(index, index + 3).map((i, k) => (
                  <span
                    key={`${active.id}-dot-${i}-${k}`}
                    className={`h-1.5 w-12 rounded-full ${
                      i === index ? 'bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300' : 'bg-white/10'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mt-4 flex items-center justify-center gap-2">
        {dots.map(i => {
          const isActive = i === index
          return (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              className="group inline-flex items-center"
              aria-label={`Show testimonial ${i + 1}`}
            >
              <span
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  isActive ? 'w-5 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300' : 'bg-white/15 group-hover:bg-white/25'
                }`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

