import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
}

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-2xl"
    >
      <div className="eyebrow mb-4">{eyebrow}</div>
      <h2 className="font-display text-3xl sm:text-4xl md:text-[2.6rem] font-semibold leading-[1.1] tracking-tight text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] leading-relaxed text-ink-dim max-w-xl">{description}</p>
      )}
    </motion.div>
  )
}
