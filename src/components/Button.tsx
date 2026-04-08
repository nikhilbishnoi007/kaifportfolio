import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = {
  variant?: ButtonVariant
  className?: string
  children: ReactNode
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  ariaLabel?: string
}

function baseStyles(variant: ButtonVariant) {
  switch (variant) {
    case 'secondary':
      return 'inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset] backdrop-blur dark:text-slate-100'
    case 'ghost':
      return 'inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-slate-100/90 hover:bg-white/5 dark:text-slate-100/90'
    case 'primary':
    default:
      return 'inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400 px-5 py-3 text-sm font-semibold text-black shadow-glow transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-violet-400/60'
  }
}

export function Button({
  variant = 'primary',
  className,
  children,
  href,
  onClick,
  type = 'button',
  ariaLabel,
}: ButtonProps) {
  const classes = `${baseStyles(variant)} ${className ?? ''}`

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  )
}

