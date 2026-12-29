import { useState } from 'react'
import { LuArrowUpRight, LuCheck, LuTrophy } from 'react-icons/lu'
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
const SPLIT = '(min-width: 901px)' // list beside panel; matches projects-browser.css

/** Every project by name on the left, the chosen one on a colour panel on the right. On small screens the panel opens under its name. */
export default function ProjectBrowser({ items }) {
  const [filter, setFilter] = useState(0)
  const [picked, setPicked] = useState(items[0].title)
  const shown = items.map((p, i) => ({ ...p, color: COLORS[i % COLORS.length] })).filter(FILTERS[filter].test)
  const current = shown.some((p) => p.title === picked) ? picked : shown[0]?.title

  const pick = (title) => (e) => {
    setPicked(title)
    if (window.matchMedia(SPLIT).matches) return
    // stacked: the panel above closes, so bring the tapped name back into view
    const row = e.currentTarget
    requestAnimationFrame(() => row.scrollIntoView({ block: 'start', behavior: motionOK() ? 'smooth' : 'auto' }))
  }

  return (
    <div className="wrap">
      <div className="more__head">
        <h2 id="projects-title" className="h2">Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f, i) => (
            <button key={f.label} type="button" aria-pressed={i === filter} onClick={() => setFilter(i)}>{f.label}</button>
          ))}
        </div>
      </div>

      <ul className="browse">
        {shown.map((p) => {
          const open = p.title === current
          const id = `project-${p.icon}`
          const { demo, github } = p.links || {}
          return (
            <li key={p.title} className={open ? 'is-open' : ''}>
              <button type="button" className="browse__row" aria-expanded={open} aria-controls={id} onClick={pick(p.title)}>
                <span className={`browse__icon p-${p.color}`}><Icon name={p.icon} /></span>
                <span className="browse__name">{p.title}</span>
                {p.award && <LuTrophy className="browse__cup" role="img" aria-label="Award winner" />}
              </button>
              <article id={id} className={`browse__panel p-${p.color}`} hidden={!open}>
                <Icon name={p.icon} className="browse__art" />
                <p className="browse__cat">{p.category}</p>
                <div className="browse__head">
                  <h3>{p.title.replace(/-/g, '-\u2060')}</h3>
                  {github && <a href={github} target="_blank" rel="noopener noreferrer" title="Code on GitHub" aria-label={`${p.title} code on GitHub`}><Icon name="github" /></a>}
                  {demo && <a href={demo} target="_blank" rel="noopener noreferrer" title="Live demo" aria-label={`Live demo of ${p.title}`}><LuArrowUpRight aria-hidden="true" /></a>}
                </div>
                <p className="browse__sub">{p.subtitle}</p>
                {p.award && <p className="browse__award"><LuTrophy aria-hidden="true" /> {p.award}</p>}
                <p className="browse__text">{p.description}</p>
                {p.features && <ul className="browse__points">{p.features.map((f) => <li key={f}><LuCheck aria-hidden="true" /> {f}</li>)}</ul>}
                <ul className="browse__tags" aria-label="Built with">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
