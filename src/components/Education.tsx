import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { Section, SectionTitle, EASE } from './ui'
import { education } from '../data/content'

export default function Education() {
  return (
    <Section id="education">
      <SectionTitle>
        Edu<span className="gradient-text">cation</span>
      </SectionTitle>
      <div className="mx-auto grid max-w-[980px] gap-5 md:grid-cols-2">
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.1, ease: EASE }}
            className="rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
          >
            <div className="gradient-bg mb-4 grid h-11 w-11 place-items-center rounded-xl text-white">
              <GraduationCap size={22} />
            </div>
            <h3 className="font-display mb-2 text-[1.15rem] font-bold">{edu.degree}</h3>
            <p className="font-semibold text-accent2">{edu.school}</p>
            <p className="mb-3 text-sm text-muted">{edu.date}</p>
            {edu.detail && <p className="text-[0.93rem] text-muted">{edu.detail}</p>}
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
