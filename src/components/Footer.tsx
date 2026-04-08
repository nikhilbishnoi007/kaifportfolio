import React from 'react'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-white/30 backdrop-blur dark:bg-slate-950/30">
      <div className="container-safe py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900/70 dark:text-slate-100/70">Kaif © {new Date().getFullYear()}</p>
            <p className="mt-2 text-sm text-slate-700/70 dark:text-slate-300/70">Graphic Designer Portfolio</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <a className="text-slate-800/70 hover:text-slate-900 dark:text-slate-200/70 dark:hover:text-slate-100" href="#portfolio">
              Portfolio
            </a>
            <a className="text-slate-800/70 hover:text-slate-900 dark:text-slate-200/70 dark:hover:text-slate-100" href="#services">
              Services
            </a>
            <a className="text-slate-800/70 hover:text-slate-900 dark:text-slate-200/70 dark:hover:text-slate-100" href="#contact">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

