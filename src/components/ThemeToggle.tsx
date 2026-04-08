import React from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'

function IconSun() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 2v2.2M12 19.8V22M22 12h-2.2M4.2 12H2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M19.8 4.2l-1.6 1.6M5.8 18.2l-1.6 1.6M19.8 19.8l-1.6-1.6M5.8 5.8 4.2 4.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconMoon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 13.2A8.4 8.4 0 0 1 10.8 3a7.1 7.1 0 1 0 10.2 10.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      className="group inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-100/90 backdrop-blur transition hover:bg-white/8 focus:outline-none focus:ring-2 focus:ring-violet-400/60 dark:text-slate-100"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      whileTap={{ scale: 0.96 }}
    >
      <span className="relative inline-flex items-center justify-center">
        <motion.span
          key={theme}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="text-violet-200"
        >
          {isDark ? <IconMoon /> : <IconSun />}
        </motion.span>
      </span>
    </motion.button>
  )
}

