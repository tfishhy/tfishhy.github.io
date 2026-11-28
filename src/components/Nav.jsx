import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { id: 'about', label: 'About' },
  { id: 'career', label: 'Career' },
  { id: 'goals', label: 'Goals' },
  { id: 'coop', label: 'Co-op' },
  { id: 'work', label: 'Projects' },
  { id: 'artifacts', label: 'Artifacts' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [active, setActive] = useState('')

  useEffect(() => {
    // Active = the last section whose top has passed 35% of the viewport.
    // Runs straight from scroll events (8 cheap rect reads), no rAF, so it also works in throttled tabs.
    const update = () => {
      const line = window.innerHeight * 0.35
      let current = ''
      for (const l of links) {
        const el = document.getElementById(l.id)
        if (el && el.getBoundingClientRect().top <= line) current = l.id
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom) current = links[links.length - 1].id
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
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
