import { motion } from 'framer-motion'
import { Section, SectionTitle, Rich, EASE } from './ui'
import { about } from '../data/content'

export default function About() {
  return (
    <Section id="about">
      <SectionTitle>
        About <span className="gradient-text">Me</span>
      </SectionTitle>
      <div className="mx-auto max-w-[820px]">
        {about.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
            className="mb-5 text-[1.1rem] text-muted"
          >
            <Rich text={p} />
          </motion.p>
        ))}
      </div>
    </Section>
  )
}
