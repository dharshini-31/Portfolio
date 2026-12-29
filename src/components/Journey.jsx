import { LuBriefcase, LuCheck, LuGraduationCap, LuPresentation, LuSchool, LuShieldCheck } from 'react-icons/lu'
import { education, experience, workshops } from '../data/portfolio'

/** "CGPA 8.7 / 10" → 8.7 of 10; "85%" → 85% of 100. Drives the score ring. */
function score(detail) {
  const [, got, max] = detail.match(/([\d.]+)\s*\/\s*([\d.]+)/) || []
  if (got) return { text: got, label: `CGPA out of ${max}`, part: got / max }
  const pct = parseFloat(detail)
  return { text: `${pct}%`, label: 'Final score', part: pct / 100 }
}

/** Work first, as two cards; education and the workshop below, each led by its number. */
export default function Journey() {
  return (
    <section id="experience" className="section journey" aria-labelledby="exp-title">
      <div className="wrap">
        <h2 id="exp-title" className="h2 reveal">My <em>academic</em> and <em>professional</em> journey</h2>

        <h3 className="sr-only">Work experience</h3>
        <ol className="jobs">
          {experience.map((job) => {
            const JobIcon = /security/i.test(job.role) ? LuShieldCheck : LuBriefcase
            return (
              <li key={job.company} className="job reveal">
                <div className="job__head">
                  <span className="job__icon"><JobIcon aria-hidden="true" /></span>
                  <div>
                    <h4>{job.role}</h4>
                    <p>{job.companyFull}</p>
                  </div>
                  <p className={`job__when ${job.current ? 'is-now' : ''}`}>{job.period}</p>
                </div>
                <ul className="job__points">{job.highlights.map((h) => <li key={h}><LuCheck aria-hidden="true" /><span>{h}</span></li>)}</ul>
                <ul className="job__tasks" aria-label="Responsibilities">{job.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
              </li>
            )
          })}
        </ol>

        <div id="education" className="marks reveal">
          <h3 className="sr-only">Education and teaching</h3>
          {education.map((e, i) => {
            const s = score(e.detail)
            const SchoolIcon = i === 0 ? LuGraduationCap : LuSchool
            return (
              <article key={e.degree} className="mark">
                <div className="mark__ring" style={{ '--part': s.part }}><b>{s.text}</b></div>
                <div>
                  <p className="mark__when"><SchoolIcon aria-hidden="true" /> {e.period}</p>
                  <h4>{e.degree}</h4>
                  <p>{e.school}</p>
                  <p className="mark__label">{s.label}</p>
                </div>
              </article>
            )
          })}
          {workshops.map((w) => (
            <article key={w.title} className="mark mark--talk">
              <div className="mark__ring"><b>{parseInt(w.length, 10)}</b><small>days</small></div>
              <div>
                <p className="mark__when"><LuPresentation aria-hidden="true" /> {w.host}</p>
                <h4>{w.title}</h4>
                <p>{w.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
