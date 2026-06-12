import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative z-[1] border-t border-line py-7 text-center text-sm text-muted">
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.location} · Built with React, care,
        and lots of data.
      </p>
    </footer>
  )
}
