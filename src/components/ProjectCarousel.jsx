import { useCallback, useEffect, useRef, useState } from 'react'
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuTrophy } from 'react-icons/lu'
import { motionOK } from '../lib/motion'
import { Icon } from './icons'

const COLORS = ['green', 'sun', 'coral', 'mint', 'forest', 'peach']
const FILTERS = [
  { label: 'All', test: () => true },
  { label: 'Security', test: (p) => /security/i.test(p.category) },
  { label: 'Machine Learning', test: (p) => /machine/i.test(p.category) },
  { label: 'Web', test: (p) => /full stack|web/i.test(p.category) },
  { label: 'Mobile', test: (p) => /mobile/i.test(p.category) },
]

/** All projects in a carousel. The centred card grows into focus; filters narrow the set. */
export default function ProjectCarousel({ items }) {
  const [filter, setFilter] = useState(0)
  const [focus, setFocus] = useState(0)
  const track = useRef(null)
  const shown = items.map((p, i) => ({ ...p, color: COLORS[i % COLORS.length] })).filter(FILTERS[filter].test)

  const centre = useCallback((i, smooth = true) => {
    const el = track.current
    const card = el?.children[i]
    if (!card) return
    el.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2, behavior: smooth && motionOK() ? 'smooth' : 'instant' })
  }, [])

  // open with cards on both sides of the focused one
  useEffect(() => {
    const start = Math.min(2, Math.floor((shown.length - 1) / 2))
    setFocus(start)
    centre(start, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter])

  const onScroll = () => {
    const el = track.current
    const mid = el.scrollLeft + el.clientWidth / 2
    const gaps = [...el.children].map((c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid))
    setFocus(gaps.indexOf(Math.min(...gaps)))
  }

  return (
    <div className="more">
      <div className="wrap more__head">
        <h2 id="projects-title" className="h2">Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f, i) => (
            <button key={f.label} type="button" aria-pressed={i === filter} onClick={() => setFilter(i)}>{f.label}</button>
          ))}
        </div>
        <div className="arrows">
          <button type="button" aria-label="Previous project" disabled={focus <= 0} onClick={() => centre(focus - 1)}><LuArrowLeft aria-hidden="true" /></button>
          <button type="button" aria-label="Next project" disabled={focus >= shown.length - 1} onClick={() => centre(focus + 1)}><LuArrowRight aria-hidden="true" /></button>
        </div>
      </div>
      <ul className="track" ref={track} onScroll={onScroll} tabIndex={0} aria-label="Projects, scrollable">
        {shown.map((p, i) => {
          const { demo, github } = p.links || {}
          return (
            <li key={p.title} className={`pcard p-${p.color} ${i === focus ? 'is-focus' : ''}`} onClick={() => i !== focus && centre(i)}>
              <p className="pcard__cat">{p.category}</p>
              <div className="pcard__head">
                <h3>{p.title.replace(/-/g, '-\u2060')}</h3>
                {demo && <a href={demo} target="_blank" rel="noopener noreferrer" title="Live demo" aria-label={`Live demo of ${p.title}`}><LuArrowUpRight aria-hidden="true" /></a>}
                {github && <a href={github} target="_blank" rel="noopener noreferrer" title="Code on GitHub" aria-label={`${p.title} code on GitHub`}><Icon name="github" /></a>}
              </div>
              <p className="pcard__sub">{p.subtitle}</p>
              {p.award && <p className="pcard__award"><LuTrophy aria-hidden="true" /> {p.award}</p>}
              <p>{p.description}</p>
              <ul className="pcard__tags" aria-label="Built with">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
