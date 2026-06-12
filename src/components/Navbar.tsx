import { useEffect, useState } from 'react'
import { Sun, Moon, Menu, X, FileDown } from 'lucide-react'
import { profile } from '../data/content'

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

function getInitialTheme(): 'dark' | 'light' {
  if (typeof document !== 'undefined') {
    const t = document.documentElement.getAttribute('data-theme')
    if (t === 'light' || t === 'dark') return t
  }
  return 'dark'
}

export default function Navbar() {
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* private browsing */
    }
  }, [theme])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'))
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      let current = ''
      for (const s of sections) {
        if (window.scrollY >= s.offsetTop - 220) current = s.id
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-[100] w-full border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
      style={{ background: 'var(--t-nav)' }}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-6 py-4">
        <a href="#home" className="font-display text-[1.4rem] font-extrabold">
          Neeraj<span className="text-accent2">.</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`group relative text-[0.95rem] font-medium transition-colors ${
                active === l.href.slice(1) ? 'text-body' : 'text-muted hover:text-body'
              }`}
            >
              {l.label}
              <span
                className={`gradient-bg absolute -bottom-1.5 left-0 h-0.5 rounded-full transition-all duration-300 ${
                  active === l.href.slice(1) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`${import.meta.env.BASE_URL}${profile.resumeFile}`}
            download
            className="hidden items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-accent2 hover:text-accent2 sm:flex"
          >
            <FileDown size={16} />
            Resume
          </a>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle light/dark theme"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line bg-surface transition-transform hover:scale-110"
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line bg-surface md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-b border-line backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? 'max-h-96' : 'max-h-0 border-transparent'
        }`}
        style={{ background: 'var(--t-nav)' }}
      >
        <nav className="flex flex-col items-center gap-5 py-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-medium text-muted transition-colors hover:text-body"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`${import.meta.env.BASE_URL}${profile.resumeFile}`}
            download
            className="flex items-center gap-2 font-semibold text-accent2"
          >
            <FileDown size={16} /> Download Resume
          </a>
        </nav>
      </div>
    </header>
  )
}
