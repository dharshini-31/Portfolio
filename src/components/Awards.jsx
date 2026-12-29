import { useState } from 'react'
import { LuArrowUpRight, LuBadgeCheck, LuCloud, LuWallet } from 'react-icons/lu'
import { achievements, certifications, courses } from '../data/portfolio'

const COLORS = ['#ffd15c', '#35cf93', '#fa7f58', '#ffb199', '#ffc9b3', '#7fe0b8', '#a5ecd0', '#c9f3e0', '#8fd8f0', '#9fc4ff', '#c3b5ff']
const join = (...parts) => parts.filter(Boolean).join(' · ')

const GROUPS = [
  ['Prizes', achievements.filter((a) => a.place).sort((a, b) => parseInt(a.place) - parseInt(b.place))],
  ['Certificates', [
    ...certifications.map((c) => ({ title: c.name, note: join(c.issuer, c.date, c.validUntil && `Valid until ${c.validUntil}`), url: c.url, Icon: LuBadgeCheck })),
    ...courses.map((c) => ({ title: c.name, note: c.provider, Icon: LuBadgeCheck })),
  ]],
  ['Beyond competitions', achievements.filter((a) => !a.place).map((a) => ({ ...a, Icon: a.type === 'leadership' ? LuWallet : LuCloud }))],
].filter(([, list]) => list.length)
const items = GROUPS.flatMap(([, list], g) => list.map((a) => ({ ...a, g }))).map((a, i) => ({ ...a, i, color: COLORS[i % COLORS.length] }))

// The disc: outer and inner radius, how far it is tipped back, and its thickness
const [OUT, IN, TIP, DEEP] = [235, 92, 0.62, 26]
const pt = (r, t, y = 0) => `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t) * TIP + y).toFixed(1)}`
const arc = (r, t, sweep, y = 0) => `A${r} ${r * TIP} 0 0 ${sweep} ${pt(r, t, y)}`
// drawn from the back of the disc to the front, so nearer pieces cover the ones behind
const PIECES = items.map((a) => {
  const turn = (Math.PI * 2) / items.length
  const mid = a.i * turn - Math.PI / 2
  const [s, e] = [mid - turn / 2 + 0.018, mid + turn / 2 - 0.018]
  const face = (y) => `M${pt(IN, s, y)}L${pt(OUT, s, y)}${arc(OUT, e, 1, y)}L${pt(IN, e, y)}${arc(IN, s, 0, y)}Z`
  const wall = (t) => `M${pt(IN, t)}L${pt(OUT, t)}L${pt(OUT, t, DEEP)}L${pt(IN, t, DEEP)}Z`
  const rim = (r) => `M${pt(r, s)}${arc(r, e, 1)}L${pt(r, e, DEEP)}${arc(r, s, 0, DEEP)}Z`
  return { ...a, x: Math.cos(mid), y: Math.sin(mid), top: face(0), sides: [face(DEEP), wall(s), wall(e), rim(IN), rim(OUT)] }
}).sort((a, b) => a.y - b.y)

/** A 3D disc with one piece per prize and certificate. The chosen piece slides out and is described in the list beside it. */
export default function Awards() {
  const [k, setK] = useState(0)
  const group = items[k].g
  return (
    <section id="achievements" className="section" aria-labelledby="ach-title">
      <div className="wrap">
        <h2 id="ach-title" className="h2">Prizes and certificates</h2>
        <div className="disc">
          {/* a mouse shortcut for the tabs and list beside it, which do the same for keyboard and screen readers */}
          <svg className="disc__art" viewBox="-285 -195 570 400" aria-hidden="true">
            {PIECES.map(({ i, x, y, top, sides, color, place, Icon }) => (
              <g key={i} className="disc__piece" onClick={() => setK(i)} style={{ '--c': color, transform: i === k ? `translate(${x * 34}px, ${y * 34 * TIP - 14}px)` : 'none' }}>
                {sides.map((d, n) => <path key={n} d={d} className="disc__side" />)}
                <path d={top} className="disc__top" />
                {place ? <text x={x * 168} y={y * 168 * TIP + 8} textAnchor="middle">{place}</text> : <Icon size={30} x={x * 168 - 15} y={y * 168 * TIP - 15} />}
              </g>
            ))}
          </svg>
          <div>
            <div className="disc__tabs">
              {GROUPS.map(([name], g) => {
                const first = items.find((a) => a.g === g)
                return <button key={name} type="button" aria-pressed={g === group} style={{ '--c': first.color }} onClick={() => setK(first.i)}>{name}</button>
              })}
            </div>
            <ul className="disc__list">
              {items.filter((a) => a.g === group).map((a) => (
                <li key={a.i} className={a.i === k ? 'is-on' : undefined} style={{ '--c': a.color }}>
                  <h3><button type="button" aria-expanded={a.i === k} onClick={() => setK(a.i)}><span>{a.title}</span>{a.place && <b>{a.place}<span className="sr-only"> prize</span></b>}</button></h3>
                  {a.i === k && (
                    <div>
                      <p>{a.note}</p>
                      {a.url && <a className="link" href={a.url} target="_blank" rel="noopener noreferrer">Verify<span className="sr-only"> {a.title}</span> <LuArrowUpRight aria-hidden="true" /></a>}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
