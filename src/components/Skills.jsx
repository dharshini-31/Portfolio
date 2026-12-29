import { useState } from 'react'
import { skills } from '../data/portfolio'
import { Icon } from './icons'

// slab colour for each category
const COLOR = { Frontend: 'green', Backend: 'coral', Database: 'sun', 'Cloud & Development': 'peach', Cybersecurity: 'forest' }
// each logo's own brand colour, darkened where needed to read on white
const BRAND = {
  html: '#e34f26', css: '#1572b6', js: '#d9ab00', react: '#149eca', python: '#3776ab', django: '#0c4b33', api: '#6a4fd8', node: '#3c873a',
  postgres: '#336791', mysql: '#00618a', supabase: '#249e6b', mongo: '#3f9142', aws: '#e07b00', git: '#f05032', github: '#181717', docker: '#1d84d6',
  radar: '#0b7a52', mail: '#b07a00', mobile: '#1181b2', bug: '#cf4a1c',
  bootstrap: '#7952b3', flutter: '#0f8fd6', dart: '#0175c2', express: '#181717', java: '#d9660a', c: '#4a63b5', cpp: '#00599c', sklearn: '#e8811a', pandas: '#3d2a9c',
  firebase: '#e88a00', oracle: '#d63a2b', linux: '#181717', postman: '#ef5b25', selenium: '#2f9a22', vscode: '#0078c8', burp: '#ef5b25', zap: '#1f6fd1', wireshark: '#1679d6',
}

const cats = skills.map((g) => ({ name: g.category, text: g.explanation, color: COLOR[g.category] || 'mint', tools: [...g.items, ...(g.also || [])] }))

/** A 3D stack, one slab per category. Choosing a tab or a slab slides that slab out and names its tools. */
export default function Skills() {
  const [k, setK] = useState(0)
  const cat = cats[k]
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="h2">Technologies I work with</h2>
        <div className="lay">
          {/* a mouse shortcut for the tabs beside it, which do the same for keyboard and screen readers */}
          <div className="lay__pile" aria-hidden="true">
            {cats.map((c, i) => (
              <button key={c.name} type="button" tabIndex={-1} className={`slab p-${c.color}${i === k ? ' is-on' : ''}`} style={{ '--i': i, zIndex: cats.length - i }} onClick={() => setK(i)}>
                <span>{c.tools.slice(0, 9).map((t) => <Icon key={t.name} name={t.icon} />)}</span>
              </button>
            ))}
          </div>
          <div>
            <div className="lay__tabs">
              {cats.map((c, i) => <button key={c.name} type="button" aria-pressed={i === k} className={i === k ? `p-${c.color}` : undefined} onClick={() => setK(i)}>{c.name}</button>)}
            </div>
            <div key={k} className="lay__info" aria-live="polite">
              <h3>{cat.name}</h3>
              <p>{cat.text}</p>
              <ul>{cat.tools.map((t) => <li key={t.name} style={{ '--c': BRAND[t.icon] }}><Icon name={t.icon} />{t.name}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
