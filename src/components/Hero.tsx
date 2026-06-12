import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, Linkedin, Mail, FileDown } from 'lucide-react'
import { profile, stats } from '../data/content'
import { useTypewriter } from '../hooks/useTypewriter'
import { EASE } from './ui'

function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1400
    const start = performance.now()
    let raf: number
    const frame = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (progress < 1) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE },
})

export default function Hero() {
  const typed = useTypewriter(profile.roles)

  const socials = [
    { href: profile.github, label: 'GitHub', Icon: Github },
    { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
  ]

  return (
    <section id="home" className="px-6 pt-[150px] pb-[70px]">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p
            {...fadeUp(0)}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-tagbg px-4 py-1.5 text-[0.88rem] font-semibold text-accent2"
          >
            <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
            {profile.eyebrow}
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="font-display mb-4 text-[clamp(2.4rem,5.4vw,3.8rem)] leading-[1.12] font-extrabold"
          >
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mb-4 min-h-[1.8em] text-xl font-semibold text-muted">
            {profile.rolePrefix} — <span className="text-body">{typed}</span>
            <span className="cursor-blink text-accent2">|</span>
          </motion.p>

          <motion.p {...fadeUp(0.24)} className="mx-auto mb-7 max-w-[560px] text-[1.06rem] text-muted lg:mx-0">
            {profile.description}
          </motion.p>

          <motion.div {...fadeUp(0.32)} className="mb-7 flex flex-wrap justify-center gap-3.5 lg:justify-start">
            <a
              href="#projects"
              className="gradient-bg rounded-xl px-7 py-3 font-semibold text-white shadow-[0_10px_28px_rgba(99,102,241,0.35)] transition-transform hover:-translate-y-1"
            >
              View My Work
            </a>
            <a
              href={`${import.meta.env.BASE_URL}${profile.resumeFile}`}
              download
              className="flex items-center gap-2 rounded-xl border border-line bg-surface px-7 py-3 font-semibold transition-all hover:-translate-y-1 hover:border-accent2 hover:text-accent2"
            >
              <FileDown size={18} /> Resume
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-line bg-surface px-7 py-3 font-semibold transition-transform hover:-translate-y-1"
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="flex justify-center gap-3.5 lg:justify-start">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-[42px] w-[42px] place-items-center rounded-xl border border-line bg-surface text-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent2 hover:text-accent2"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="float-anim gradient-bg rounded-full p-1.5">
            <img
              src={`${import.meta.env.BASE_URL}${profile.photo}`}
              alt={profile.name}
              className="h-[210px] w-[210px] rounded-full border-[6px] border-bg object-cover sm:h-[290px] sm:w-[290px]"
            />
          </div>
        </motion.div>
      </div>

      {/* Impact stats */}
      <div className="mx-auto mt-18 grid max-w-[1180px] grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
            className="rounded-2xl border border-line bg-surface px-5 py-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
          >
            <h3 className="gradient-text font-display mb-1 text-[2.1rem] font-extrabold">
              <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </h3>
            <p className="text-sm font-medium text-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
