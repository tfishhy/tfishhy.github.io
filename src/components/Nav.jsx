import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { id: 'about', label: 'About' },
  { id: 'career', label: 'Career' },
  { id: 'artifacts', label: 'Artifacts' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    const onTop = () => window.scrollY < 200 && setActive('')
    window.addEventListener('scroll', onTop, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onTop)
    }
  }, [])

  return (
    <nav aria-label="Table of contents" className="site-nav">
      <div className="site-nav-inner">
        <a href="#top" className="site-nav-home">
          Lucas Bigas
        </a>
        <ul className="site-nav-links">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="site-nav-resume"
              href="/Lucas_Bigas_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Resume
            </a>
          </li>
        </ul>
        <ThemeToggle />
      </div>
    </nav>
  )
}
