import { motion } from 'framer-motion'
import { Section, SectionTitle, Tag, Rich, EASE } from './ui'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <Section id="experience" alt>
      <SectionTitle>
        Work <span className="gradient-text">Experience</span>
      </SectionTitle>

      <div className="relative mx-auto max-w-[800px] pl-8">
        {/* Timeline line */}
        <div className="gradient-bg absolute top-1.5 bottom-1.5 left-2 w-0.5 rounded-full opacity-50" />

        {experience.map((job, i) => (
          <motion.div
            key={job.title + job.company}
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
            className="relative mb-9 last:mb-0"
          >
            {/* Marker */}
            <div className="gradient-bg absolute top-6 -left-8 h-[18px] w-[18px] rounded-full border-4 border-bg-alt" />

            <div className="rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-[1.3rem] font-bold">{job.title}</h3>
                {job.current && (
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[0.72rem] font-bold tracking-wider text-emerald-400 uppercase">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-1 font-semibold text-accent2">{job.company}</p>
              <p className="mb-3.5 text-sm text-muted">{job.date}</p>
              <div className="flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <ul className="mt-3.5 space-y-2.5">
                {job.bullets.map((b, j) => (
                  <li key={j} className="relative pl-5.5 text-muted">
                    <span className="absolute left-0 text-accent2">▹</span>
                    <Rich text={b} />
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
