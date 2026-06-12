import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Renders **bold** markers inside content strings */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-body">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="cursor-default rounded-full bg-tagbg px-3.5 py-1 text-[0.82rem] font-semibold whitespace-nowrap text-tagtext transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-accent1 hover:text-white">
      {children}
    </span>
  )
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: EASE }}
      className="mb-13 text-center"
    >
      <h2 className="font-display text-3xl font-extrabold sm:text-4xl">{children}</h2>
      <div className="gradient-bg mx-auto mt-4 h-1 w-[70px] rounded-full" />
    </motion.div>
  )
}

interface SectionProps {
  id: string
  alt?: boolean
  children: ReactNode
}

export function Section({ id, alt, children }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 py-23 ${alt ? 'bg-bg-alt' : ''}`}>
      <div className="mx-auto max-w-[1180px] px-6">{children}</div>
    </section>
  )
}
