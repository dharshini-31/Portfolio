import { useEffect } from 'react'

/** True when the visitor allows motion. */
export const motionOK = () =>
  typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Smooth-scroll to a section, leaving room for the fixed header. */
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const top = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - 64
  window.scrollTo({ top, behavior: motionOK() ? 'smooth' : 'auto' })
  history.replaceState(null, '', `#${id}`)
}

/** Click handler for in-page links. */
export const goTo = (id) => (e) => {
  e.preventDefault()
  scrollToId(id)
}

/** Ease elements marked `.reveal` into view, once, as they are scrolled to. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!motionOK() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      }),
      // the tall top margin also reveals anything a fast scroll or jump link skipped past
      { rootMargin: '100000px 0px -10% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Report which section is in view, for the nav highlight. */
export function useActiveSection(ids, onChange) {
  useEffect(() => {
    const update = () => {
      const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
      // The last section is shorter than the screen, so its top may never reach the line: page end counts as reaching it.
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80
      const passed = els.filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.45)
      const current = atEnd ? els.at(-1) : passed.at(-1)
      if (current) onChange(current.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
