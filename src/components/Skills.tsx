import { motion } from 'framer-motion'
import { Section, SectionTitle, Tag, EASE } from './ui'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <Section id="skills" alt>
      <SectionTitle>
        Technical <span className="gradient-text">Skills</span>
      </SectionTitle>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((group, i) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.07, ease: EASE }}
            className="rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
          >
            <h3 className="font-display mb-4 text-[1.05rem] font-bold">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
