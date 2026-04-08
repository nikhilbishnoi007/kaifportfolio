import React from 'react'

type SectionHeadingProps = {
  kicker?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ kicker, title, description, align = 'left' }: SectionHeadingProps) {
  const alignClasses = align === 'center' ? 'text-center' : 'text-left'
  return (
    <div className={alignClasses}>
      {kicker ? (
        <p className="mb-3 text-xs font-semibold tracking-widest text-violet-300/90">{kicker}</p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">{title}</h2>
      {description ? <p className="mt-3 text-slate-200/80 sm:text-lg">{description}</p> : null}
    </div>
  )
}

