import { useEffect, useRef, useState } from 'react'
import { LuBriefcase, LuGraduationCap, LuLanguages, LuMedal, LuSchool, LuShieldCheck, LuTrophy } from 'react-icons/lu'
import { languages, milestones } from '../data/portfolio'
import { motionOK } from '../lib/motion'

const ICONS = { school: LuSchool, college: LuGraduationCap, medal: LuMedal, trophy: LuTrophy, security: LuShieldCheck, work: LuBriefcase }
const DOTS = ['#5558d9', '#12909f', '#4f9a22', '#d39a00', '#dd5f24', '#c2479a']
const dot = (i) => DOTS[i % DOTS.length]
const LAST = milestones.length - 1

const WIDE = '(min-width: 1200px)' // matches the wide layout in sections.css
const RUN = 1500 // ms for the line to cross a wide screen

/** Months since the first milestone: dots sit as far apart as the dates really are. */
const months = ([year, month]) => year * 12 + month
const place = (on) => months(on) - months(milestones[0].on)

/** The line blends from each dot's colour to the next. It starts 100vw before the first dot to reach the screen edge. */
const RAIL = `linear-gradient(90deg, ${milestones.map((m, i) => `${dot(i)} calc(100vw + ${place(m.on)} * var(--month))`).join(', ')})`

/**
 * About: an edge-to-edge timeline that fills from left to right.
 * Wide screens: the line fills in one steady run and each card opens as it is passed, above and below in turn.
 * Smaller screens: one card at a time above its dot.
 * The languages I speak sit centred under it.
 */
export default function About() {
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [far, setFar] = useState(() => (motionOK() ? 0 : LAST)) // the furthest milestone reached
  const show = useRef(null)
  const dragFrom = useRef(null)

  // plays through once, from the first time it is seen, and ends on the present
  useEffect(() => {
    if (!motionOK()) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setPlaying(true)
      if (window.matchMedia(WIDE).matches) { setAt(LAST); setFar(LAST) } // one run; the CSS delays open each card in time
      io.disconnect()
    }, { threshold: 0.6 })
    io.observe(show.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const id = at === LAST ? setTimeout(() => setPlaying(false), RUN + 600) : setTimeout(() => setAt(at + 1), 2200)
    return () => clearTimeout(id)
  }, [playing, at])

  useEffect(() => setFar((f) => Math.max(f, at)), [at])

  const go = (i) => {
    if (playing) show.current.getAnimations({ subtree: true }).forEach((a) => a.finish()) // a click never waits for the run
    setPlaying(false)
    setAt(Math.max(0, Math.min(LAST, i)))
  }
  const drop = (e) => {
    const moved = dragFrom.current === null ? 0 : e.clientX - dragFrom.current
    dragFrom.current = null
    if (Math.abs(moved) > 40) go(at + (moved < 0 ? 1 : -1))
  }

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">My milestones</h2>
      <div className="time reveal" data-running={playing || undefined} style={{ '--span': place(milestones[LAST].on), '--run': `${RUN}ms` }} ref={show} onPointerDown={(e) => { if (e.pointerType !== 'mouse') dragFrom.current = e.clientX }} onPointerUp={drop} onPointerCancel={() => { dragFrom.current = null }}>
        <div className="time__cards" aria-live={playing ? 'off' : 'polite'}>
          {milestones.map((m, i) => {
            const MilestoneIcon = ICONS[m.icon] || LuTrophy
            return (
              <article key={m.title} className={`time__card ${i % 2 ? 'is-low' : ''} ${i <= far ? 'is-open' : ''} ${i === at ? 'is-on' : ''}`} style={{ '--at': place(m.on), '--dot': dot(i) }}>
                <span className="time__icon"><MilestoneIcon aria-hidden="true" /></span>
                <div>
                  <p className="time__when">{m.when}</p>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </article>
            )
          })}
        </div>

        <div className="time__line" style={{ '--at': place(milestones[at].on), '--far': place(milestones[far].on) }}>
          <ol style={{ '--rail': RAIL }}>
            {milestones.map((m, i) => (
              <li key={m.title} className={i % 2 ? 'is-low' : ''} style={{ '--on': place(m.on), '--dot': dot(i) }}>
                <button type="button" className={i <= far ? 'is-done' : ''} aria-current={i === at ? 'step' : undefined} onClick={() => go(i)} onFocus={(e) => e.target.matches(':focus-visible') && go(i)}>
                  <b>{m.date}</b><i /><span>{m.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="speak reveal">
        <h3><LuLanguages aria-hidden="true" /> Languages I know</h3>
        <ul>
          {languages.map((l) => <li key={l.name}><b>{l.name}</b> {l.level}</li>)}
        </ul>
      </div>
    </section>
  )
}
