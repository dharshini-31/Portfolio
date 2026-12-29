import { useState } from 'react'
import { LuArrowUpRight, LuExternalLink, LuTrophy } from 'react-icons/lu'
import { Icon } from './icons'

const FILTERS = [
  { label: 'All', test: () => true },
  { label: 'Security', test: (p) => /security/i.test(p.category) },
  { label: 'Machine Learning', test: (p) => /machine/i.test(p.category) },
  { label: 'Web', test: (p) => /full stack|web/i.test(p.category) },
  { label: 'Mobile', test: (p) => /mobile/i.test(p.category) },
]

// one hue per card, ordered so that neighbours in the four-column layout never look alike; no green in the first row, where it would clash with the green filters
const HUES = [30, 265, 330, 90, 290, 195, 60, 160, 230, 350, 130, 10]

/** Every project as an equal card, four to a row: a soft tint fading to white, with the icon and title at the top. */
export default function ProjectBoard({ items }) {
  const [filter, setFilter] = useState(0)
  const shown = items.map((p, i) => ({ ...p, hue: HUES[i % HUES.length] })).filter(FILTERS[filter].test) // a card keeps its colour when filtered

  return (
    <div className="wrap">
      <div className="more__head reveal">
        <h2 id="projects-title" className="h2">Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f, i) => (
            <button key={f.label} type="button" aria-pressed={i === filter} onClick={() => setFilter(i)}>{f.label}</button>
          ))}
        </div>
      </div>

      <ul className="board">
        {shown.map((p) => {
          const { demo, github } = p.links || {}
          return (
            <li key={p.title} className="box" style={{ '--hue': p.hue }}>
              <div className="box__head">
                <span className="box__icon"><Icon name={p.icon} /></span>
                <div className="box__title">
                  <p>{p.category}</p>
                  <h3>{p.title.replace(/-/g, '-\u2060')}</h3>
                </div>
                {demo && <a href={demo} target="_blank" rel="noopener noreferrer" title="Live demo" aria-label={`Live demo of ${p.title}`}><LuArrowUpRight aria-hidden="true" /></a>}
                {github && <a href={github} target="_blank" rel="noopener noreferrer" title="Code on GitHub" aria-label={`${p.title} code on GitHub`}><LuExternalLink aria-hidden="true" /></a>}
              </div>
              {p.award && (
                <p className="box__award">
                  <LuTrophy aria-hidden="true" />
                  <span><b>{p.award.split(' · ')[0]}</b> <span>{p.award.split(' · ').slice(1).join(' · ')}</span></span>
                </p>
              )}
              <p className="box__text">{p.description}</p>
              <ul className="box__tags" aria-label="Built with">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
