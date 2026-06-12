import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import { Section, SectionTitle, EASE } from './ui'
import { profile } from '../data/content'

const cards = [
  { Icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { Icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { Icon: Linkedin, label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedin },
  { Icon: Github, label: 'GitHub', value: profile.githubHandle, href: profile.github },
]

export default function Contact() {
  return (
    <Section id="contact" alt>
      <SectionTitle>
        Get In <span className="gradient-text">Touch</span>
      </SectionTitle>
      <p className="mx-auto -mt-7 mb-11 max-w-[560px] text-center text-[1.05rem] text-muted">
        I'm open to new opportunities and conversations. Whether you have a question or just want to
        say hi, I'll do my best to get back to you!
      </p>
      <div className="mx-auto grid max-w-[1020px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ Icon, label, value, href }, i) => (
          <motion.a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.07, ease: EASE }}
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-line bg-surface px-4 py-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-accent1 hover:shadow-card"
          >
            <Icon size={26} className="mb-2 text-accent2" />
            <span className="text-[0.95rem] font-bold">{label}</span>
            <span className="text-[0.85rem] break-all text-muted">{value}</span>
          </motion.a>
        ))}
      </div>
    </Section>
  )
}
