import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../data.js'

// Which page sections light up which nav item
const SECTION_TO_NAV = {
  top: 'story', story: 'story', work: 'work', workflow: 'systems', systems: 'systems',
  results: 'skills', skills: 'skills', contact: 'contact',
}

export default function Navbar() {
  const [active, setActive] = useState('story')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const ids = Object.keys(SECTION_TO_NAV)
    const onScroll = () => {
      const probe = window.innerHeight * 0.4
      let current = 'top'
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= probe) current = id
      })
      setActive(SECTION_TO_NAV[current])
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    const target = id === 'story' ? document.getElementById('top') : document.getElementById(id)
    target?.scrollIntoView({ behavior: 'smooth', block: id === 'story' ? 'start' : 'start' })
  }

  return (
    <header className="nav-wrap">
      <nav className={`nav ${open ? 'open' : ''}`} aria-label="Primary">
        <a href="#top" className="nav-logo" onClick={(e) => go(e, 'story')}>KR</a>
        <button className="nav-toggle" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        <ul className="nav-links">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`nav-link ${n.id === 'contact' ? 'cta' : ''} ${active === n.id && n.id !== 'contact' ? 'active' : ''}`}
                onClick={(e) => go(e, n.id)}
              >{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
