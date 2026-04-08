import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ThemeToggle } from './ThemeToggle'

export type NavSection = {
  id: string
  label: string
}

type NavbarProps = {
  activeId: string
  sections: NavSection[]
  onNavigate: (id: string) => void
}

export function Navbar({ activeId, sections, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="sticky top-0 z-50"
    >
      <div
        className={`border-b border-white/10 bg-white/60 backdrop-blur-md dark:bg-slate-950/70 ${
          scrolled ? 'shadow-[0_10px_30px_rgba(0,0,0,0.25)]' : ''
        }`}
      >
        <div className="container-safe flex h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="group inline-flex items-center gap-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400/60"
              onClick={() => onNavigate(sections[0]?.id ?? 'hero')}
              aria-label="Go to top"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-black shadow-glow transition-transform duration-300 group-hover:scale-[1.04]">
                K
              </span>
              <span className="hidden text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:inline">
                Kaif
              </span>
            </button>
          </div>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {sections.map(s => {
              const isActive = activeId === s.id
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onNavigate(s.id)}
                  className="relative rounded-xl px-3 py-2 text-sm font-semibold text-slate-900/70 transition hover:text-slate-900 dark:text-slate-100/70 dark:hover:text-slate-100"
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="relative z-10">{s.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-x-2 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300"
                    />
                  ) : null}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-900/80 dark:text-slate-100 md:hidden"
              onClick={() => setIsOpen(o => !o)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              <motion.span
                animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
                transition={{ duration: 0.25 }}
                className="inline-flex h-5 w-5 items-center justify-center"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 8h12M6 16h12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="md:hidden"
            >
              <div className="container-safe pb-4 pt-2">
                <div className="grid gap-2 rounded-2xl border border-white/10 bg-white/55 p-3 backdrop-blur dark:bg-slate-950/70">
                  {sections.map(s => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        onNavigate(s.id)
                        setIsOpen(false)
                      }}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-semibold ${
                        activeId === s.id
                          ? 'bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-amber-400/15 text-slate-900 dark:text-slate-100'
                          : 'text-slate-900/70 hover:bg-white/60 dark:text-slate-100/70'
                      }`}
                      aria-current={activeId === s.id ? 'page' : undefined}
                    >
                      <span>{s.label}</span>
                      <span className="text-xs text-violet-300/80">→</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

