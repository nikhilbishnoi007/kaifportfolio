import React from 'react'
import { motion } from 'framer-motion'

type MotionRevealProps = {
  children: React.ReactNode
  className?: string
  delayMs?: number
}

const variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.65, ease: 'easeOut' } },
}

export function MotionReveal({ children, className, delayMs = 0 }: MotionRevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={variants}
      transition={{ delay: delayMs / 1000 }}
    >
      {children}
    </motion.div>
  )
}

