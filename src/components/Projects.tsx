import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react'
import { Section, SectionTitle, Tag } from './ui'
import { projects } from '../data/content'

function useSlidesPerView() {
  const [n, setN] = useState(3)
  useEffect(() => {
    const update = () => setN(window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return n
}

export default function Projects() {
  const [current, setCurrent] = useState(0)
  const slidesPerView = useSlidesPerView()
  const touchStartX = useRef<number | null>(null)
  const total = projects.length

  const goTo = useCallback((i: number) => setCurrent(((i % total) + total) % total), [total])

  // Auto-advance, paused on hover
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => setCurrent((c) => (c + 1) % total), 6000)
    return () => clearInterval(timer)
  }, [paused, total])

  const width = 100 / slidesPerView
  const offset = slidesPerView === 3 ? width : slidesPerView === 2 ? width / 2 : 0

  return (
    <Section id="projects">
      <SectionTitle>
        Featured <span className="gradient-text">Projects</span>
      </SectionTitle>

      <div
        className="relative overflow-hidden py-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return
          const dx = e.changedTouches[0].clientX - touchStartX.current
          if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1))
          touchStartX.current = null
        }}
      >
        <div
          className="flex items-stretch transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(${-(current * width) + offset}%)` }}
        >
          {projects.map((p, i) => {
            const isCenter = i === current
            return (
              <div key={p.title} className="flex shrink-0 px-3.5" style={{ width: `${width}%` }}>
                <article
                  className={`flex w-full flex-col gap-3.5 rounded-2xl border bg-surface p-7 transition-all duration-500 ${
                    isCenter
                      ? 'scale-[1.02] border-accent1 opacity-100 shadow-[0_22px_60px_rgba(99,102,241,0.28)]'
                      : 'scale-[0.92] border-line opacity-55'
                  }`}
                >
                  <h3 className="font-display text-[1.18rem] leading-snug font-bold">{p.title}</h3>
                  <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                    {p.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  <p className="flex-1 text-[0.95rem] text-muted">{p.description}</p>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-accent2 transition-opacity hover:opacity-75"
                  >
                    View on GitHub <ArrowUpRight size={16} />
                  </a>
                </article>
              </div>
            )
          })}
        </div>

        <button
          onClick={() => goTo(current - 1)}
          aria-label="Previous project"
          className="absolute top-1/2 left-1.5 z-[5] grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-surface shadow-card transition-all hover:scale-110 hover:text-accent2"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={() => goTo(current + 1)}
          aria-label="Next project"
          className="absolute top-1/2 right-1.5 z-[5] grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-surface shadow-card transition-all hover:scale-110 hover:text-accent2"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="mt-6 flex justify-center gap-2.5">
        {projects.map((p, i) => (
          <button
            key={p.title}
            onClick={() => goTo(i)}
            aria-label={`Go to project ${i + 1}`}
            className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
              i === current ? 'gradient-bg w-7' : 'w-2.5 bg-muted opacity-35'
            }`}
          />
        ))}
      </div>
    </Section>
  )
}
