import { useEffect, useState } from 'react'
import { FiMoon, FiSun, FiMonitor } from 'react-icons/fi'

const OPTIONS = [
  { key: 'light', label: 'Light', Icon: FiSun },
  { key: 'dark', label: 'Dark', Icon: FiMoon },
  { key: 'system', label: 'System', Icon: FiMonitor },
]

function readStored() {
  try {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  } catch {
    /* storage unavailable */
  }
  return 'system'
}

export default function ThemeToggle() {
  const [mode, setMode] = useState(readStored)

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = mode === 'dark' || (mode === 'system' && mq?.matches)
      document.documentElement.classList.toggle('dark', Boolean(dark))
    }
    apply()
    try {
      localStorage.setItem('theme', mode)
    } catch {
      /* storage unavailable */
    }
    if (mode === 'system') {
      mq?.addEventListener('change', apply)
      return () => mq?.removeEventListener('change', apply)
    }
  }, [mode])

  return (
    <div role="group" aria-label="Color theme" className="theme-toggle">
      {OPTIONS.map(({ key, label, Icon }) => (
        <button
          key={key}
          type="button"
          aria-label={label}
          aria-pressed={mode === key}
          title={label}
          onClick={() => setMode(key)}
          className="theme-toggle-btn"
        >
          <Icon aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}
