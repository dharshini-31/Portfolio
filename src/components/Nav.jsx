import { useEffect, useRef, useState } from 'react'
import { LuDownload, LuX, LuMenu } from 'react-icons/lu'
import { nav, profile } from '../data/portfolio'
import { scrollToId } from '../lib/motion'

/** Fixed header. A thin line along its lower edge shows reading progress. */
export default function Nav({ active }) {
  const [open, setOpen] = useState(false)
  const progress = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      progress.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 901px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => scrollToId(id))
  }

  const links = nav.map((n) => (
    <li key={n.id}>
      <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined} onClick={(e) => go(e, n.id)}>
        {n.label}
      </a>
    </li>
  ))

  return (
    <header className="nav">
      <div className="nav__in">
        <a href="#home" className="nav__brand" onClick={(e) => go(e, 'home')}>{profile.name}</a>
        <nav aria-label="Primary" className="nav__links"><ul>{links}</ul></nav>
        <a className="btn btn--sm" href={profile.resume} download>
          <LuDownload aria-hidden="true" /> Resume
        </a>
        <button
          ref={toggle}
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>
      </div>
      <span className="nav__progress" ref={progress} aria-hidden="true" />
      <nav id="menu" className="menu" aria-label="Menu" hidden={!open}><ul>{links}</ul></nav>
    </header>
  )
}
