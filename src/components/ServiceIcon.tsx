import React from 'react'
import type { ServiceCategory } from '../data/services'

type ServiceIconProps = {
  category: ServiceCategory
}

export function ServiceIcon({ category }: ServiceIconProps) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true,
  } as const

  if (category === 'Branding') {
    return (
      <svg {...common}>
        <path
          d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (category === 'UI Design') {
    return (
      <svg {...common}>
        <path d="M6 4h12v16H6V4Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9 8h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M9 12h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M15.5 14.5 18 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  if (category === 'Illustration') {
    return (
      <svg {...common}>
        <path d="M4 20h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M6 17c2-4 5-7 9-9l3 3c-2 4-5 7-9 9l-3-3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M14 6l4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="M4 11v10h16V11" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12 6v15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 6h8l-1-3H9l-1 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

