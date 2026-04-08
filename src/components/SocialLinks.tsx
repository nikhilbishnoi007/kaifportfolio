import type { ReactNode } from 'react'

type SocialLink = {
  id: string
  label: string
  href: string
  icon: ReactNode
}

function IconDribbble() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M2.5 8.5c4.2.3 7.4-.5 9.7-2.6" stroke="currentColor" strokeWidth="1.8" />
      <path d="M21.5 15.5c-3.8-1.8-7.1-2.2-10.2-1.3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.1 21.3c1.4-3.8 2.7-6.9 4-9.5 1.2-2.3 2.4-4.1 3.6-5.3" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function IconBehance() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 12.2V6.7c0-.7.6-1.2 1.2-1.2h4.5c2 0 3.4 1.1 3.4 3 0 1.2-.6 2-1.6 2.4 1.4.4 2.2 1.4 2.2 2.9 0 2.2-1.6 3.5-3.9 3.5H4.7c-.7 0-1.2-.6-1.2-1.2v-4.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M8 10.2h2c1 0 1.6-.5 1.6-1.3 0-.8-.6-1.3-1.6-1.3H8v2.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8 15.9h2.3c1.1 0 1.8-.5 1.8-1.4 0-1-.7-1.5-1.8-1.5H8v2.9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M14.5 8.2h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17.4 18.8c2.1 0 3.5-1.3 3.5-3.3 0-2.1-1.4-3.4-3.5-3.4-2.1 0-3.5 1.3-3.5 3.4 0 2 1.4 3.3 3.5 3.3Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function IconInstagram() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 2.8h10c2.3 0 4.2 1.9 4.2 4.2v10c0 2.3-1.9 4.2-4.2 4.2H7c-2.3 0-4.2-1.9-4.2-4.2V7c0-2.3 1.9-4.2 4.2-4.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M12 16.2a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M17.6 6.5h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function IconMail() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 6.5h15c1.1 0 2 .9 2 2v9c0 1.1-.9 2-2 2h-15c-1.1 0-2-.9-2-2v-9c0-1.1.9-2 2-2Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="m4.8 8 7.2 5 7.2-5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export function SocialLinks() {
  const links: SocialLink[] = [
    { id: 'dribbble', label: 'Dribbble', href: '#', icon: <IconDribbble /> },
    { id: 'behance', label: 'Behance', href: '#', icon: <IconBehance /> },
    { id: 'instagram', label: 'Instagram', href: '#', icon: <IconInstagram /> },
    { id: 'email', label: 'Email', href: '#contact', icon: <IconMail /> },
  ]

  return (
    <div className="flex flex-wrap items-center gap-3">
      {links.map(l => (
        <a
          key={l.id}
          href={l.href}
          aria-label={l.label}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100/90 transition hover:-translate-y-0.5 hover:bg-white/10 hover:border-white/20"
        >
          {l.icon}
        </a>
      ))}
    </div>
  )
}

