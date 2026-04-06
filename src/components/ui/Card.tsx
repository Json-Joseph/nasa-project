import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function Card({
  children,
  className = '',
  glow = false,
}: {
  children: ReactNode
  className?: string
  glow?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45 }}
      className={`glass rounded-2xl p-5 md:p-6 ${glow ? 'border-glow' : ''} ${className}`}
    >
      {children}
    </motion.div>
  )
}
