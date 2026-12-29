import { Fragment } from 'react'
import { LuShieldCheck } from 'react-icons/lu'

/**
 * Illustrative previews drawn in HTML/CSS. They are not screenshots:
 * each carries an "Illustrative preview" label, and all sample data
 * (example.com hosts, TEST-NET IPs, slots) is synthetic.
 * Set `image` on a project in data/portfolio.js to show a real screenshot instead.
 */

function Chrome({ title, children, scan }) {
  return (
    <div className={`pv ${scan ? 'pv--scan' : ''}`}>
      <div className="pv__bar">
        <span className="pv__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="pv__title">{title}</span>
        <span className="pv__flag">Illustrative preview</span>
      </div>
      <div className="pv__body">{children}</div>
    </div>
  )
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const SLOTS = ['06:00', '08:00', '17:00', '19:00', '21:00']
// b = booked, a = available, h = held via partner API
const GRID = [
  'abbab', 'aabbb', 'babhb', 'abbbb', 'hbbbb', 'bbbbh', 'bbabb',
]

function Turf() {
  return (
    <Chrome title="jusgo · venue console">
      <div className="pv-turf">
        <div className="pv-turf__grid" role="presentation">
          <span />
          {DAYS.map((d) => <span key={d} className="pv-turf__day">{d}</span>)}
          {SLOTS.map((s, si) => (
            <div key={s} className="pv-turf__row">
              <span className="pv-turf__time">{s}</span>
              {DAYS.map((d, di) => (
                <span key={d} className={`pv-slot pv-slot--${GRID[di][si]}`} />
              ))}
            </div>
          ))}
        </div>
        <ul className="pv-feed">
          <li><b className="ok">200</b> webhook · booking.created</li>
          <li><b className="ok">200</b> partner sync · slots</li>
          <li><b className="pend">…</b> payment · capture</li>
          <li><b className="ok">200</b> pricing · peak rule</li>
        </ul>
      </div>
    </Chrome>
  )
}

const ASSETS = [
  ['api.example.com', '443', 'low'],
  ['mail.example.com', '25', 'med'],
  ['dev.example.com', '8080', 'high'],
  ['203.0.113.24', '22', 'med'],
  ['cdn.example.com', '443', 'low'],
]

function Cems() {
  return (
    <Chrome title="cems · exposure overview" scan>
      <div className="pv-cems">
        <div className="pv-tabs">
          <span className="is-on">Assets</span><span>Email</span><span>Mobile</span><span>Vulns</span>
        </div>
        <table className="pv-table">
          <tbody>
            {ASSETS.map(([h, p, s]) => (
              <tr key={h}>
                <td>{h}</td>
                <td>:{p}</td>
                <td><span className={`sev sev--${s}`}>{s}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pv-radar" aria-hidden="true"><span /></div>
      </div>
    </Chrome>
  )
}

function Wipe() {
  return (
    <Chrome title="wipe-certificate.pdf">
      <div className="pv-cert">
        <span className="pv-cert__seal" aria-hidden="true"><LuShieldCheck /></span>
        <dl>
          <div><dt>device</dt><dd>/dev/sdb · 512 GB</dd></div>
          <div><dt>method</dt><dd>multi-pass overwrite</dd></div>
          <div><dt>verify</dt><dd>sha256 · match</dd></div>
        </dl>
        <div className="pv-progress"><span /></div>
      </div>
    </Chrome>
  )
}

function Anomaly() {
  const pts = [22, 26, 24, 28, 25, 27, 23, 26, 74, 30, 24, 27, 25]
  const d = pts.map((y, i) => `${i ? 'L' : 'M'}${(i / (pts.length - 1)) * 300},${100 - y}`).join(' ')
  return (
    <Chrome title="activity · user 4417" scan>
      <svg className="pv-chart" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={d} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <circle cx={(8 / 12) * 300} cy={26} r="5" className="pv-chart__flag" />
      </svg>
      <p className="pv-note"><b className="warn">flag</b> off-hours bulk export</p>
    </Chrome>
  )
}

function Phishing() {
  return (
    <Chrome title="url classifier" scan>
      <div className="pv-phish">
        <div className="pv-input">http://examp1e-login.test/verify</div>
        <div className="pv-bars">
          <span>phishing</span><i style={{ '--w': '88%' }} className="bad" />
          <span>legitimate</span><i style={{ '--w': '12%' }} />
        </div>
      </div>
    </Chrome>
  )
}

function Erp() {
  return (
    <Chrome title="erp · modules">
      <div className="pv-erp">
        {['Sales', 'Inventory', 'Finance', 'HR', 'Reports'].map((m) => <span key={m}>{m}</span>)}
        <div className="pv-roles"><b>admin</b><b>manager</b><b>staff</b></div>
      </div>
    </Chrome>
  )
}

function Trace() {
  return (
    <Chrome title="wallet trace">
      <svg className="pv-trace" viewBox="0 0 260 110" aria-hidden="true">
        <path d="M22 55L88 22L160 30L236 55M22 55L88 88L160 82L236 55M88 22L160 82" />
        {[[22, 55], [88, 22], [88, 88], [160, 30], [160, 82]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="9" />)}
        <circle cx="236" cy="55" r="13" className="flag" />
      </svg>
    </Chrome>
  )
}

function Shop() {
  return (
    <Chrome title="store · jobs">
      <div className="pv-shop">
        <span /><span /><span />
        <p><b>Developer role</b><em>Apply</em></p>
        <p><b>Design role</b><em>Apply</em></p>
      </div>
    </Chrome>
  )
}

function Planner() {
  return (
    <Chrome title="today">
      <ul className="pv-plan">
        <li className="done">Plan the week</li>
        <li className="done">Log expenses</li>
        <li>Review budget</li>
      </ul>
    </Chrome>
  )
}

/** Name on the left, status on the right. tone: 'low' (green) | 'med' (amber) | 'high' (red) */
function Rows({ title, rows }) {
  return (
    <Chrome title={title}>
      <ul className="pv-rows">
        {rows.map(([name, status, tone]) => <li key={name}><span>{name}</span><b className={`sev--${tone}`}>{status}</b></li>)}
      </ul>
    </Chrome>
  )
}

/** Labelled bars; each value is a percentage. */
function Bars({ title, rows }) {
  return (
    <Chrome title={title}>
      <div className="pv-bars">
        {rows.map(([name, value, bad]) => <Fragment key={name}><span>{name}</span><i style={{ '--w': `${value}%` }} className={bad ? 'bad' : ''} /></Fragment>)}
      </div>
    </Chrome>
  )
}

function Contract() {
  return (
    <Chrome title="Vault.sol" scan>
      <pre className="pv-code">{'function withdraw() {\n'}<mark>{'  msg.sender.call{value: bal}("");'}</mark>{'\n  bal = 0;\n}'}</pre>
      <p className="pv-note"><b className="warn">flag</b> reentrancy</p>
    </Chrome>
  )
}

const WEEK = [46, 58, 40, 66, 72, 84, 78]
function Mood() {
  return (
    <Chrome title="mood · this week">
      <div className="pv-week">{WEEK.map((h, i) => <span key={DAYS[i]}><i style={{ height: h }} />{DAYS[i][0]}</span>)}</div>
    </Chrome>
  )
}

function Fuzz() {
  return (
    <Chrome title="fuzzer">
      <ul className="pv-rows pv-rows--mono">
        <li><span>input "A" x 64</span><b className="sev--low">ok</b></li>
        <li><span>input -1</span><b className="sev--low">ok</b></li>
        <li><span>input 0xff 0x00</span><b className="sev--high">crash</b></li>
      </ul>
    </Chrome>
  )
}

function Store() {
  return (
    <Chrome title="products">
      <div className="pv-shop pv-shop--tall"><span /><span /><span /><p><b>Order placed</b><em>View</em></p></div>
    </Chrome>
  )
}

const Loom = () => <Rows title="beams · traceability" rows={[['Beam 01', 'On loom', 'med'], ['Beam 02', 'Returned', 'low'], ['Beam 03', 'Yield short', 'high']]} />
const Incident = () => <Rows title="incident reports" rows={[['Phishing', 'Resolved', 'low'], ['Identity theft', 'In review', 'med'], ['Online fraud', 'Pending', 'high']]} />
const Course = () => <Rows title="my courses" rows={[['Web Development', 'In progress', 'med'], ['UI/UX Design', 'In progress', 'med'], ['Python Basics', 'Completed', 'low']]} />
const Cash = () => <Bars title="cash book · today" rows={[['income', 82], ['expense', 46, true], ['balance', 36]]} />
const Learn = () => <Bars title="course progress" rows={[['HTML', 90], ['CSS', 60], ['JavaScript', 35]]} />

const MAP = { contract: Contract, loom: Loom, incident: Incident, mood: Mood, cash: Cash, learn: Learn, course: Course, fuzz: Fuzz, store: Store, trace: Trace, shop: Shop, planner: Planner, turf: Turf, cems: Cems, wipe: Wipe, anomaly: Anomaly, phishing: Phishing, erp: Erp }

export default function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <img
        className="pv-img"
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        decoding="async"
      />
    )
  }
  const C = MAP[project.preview]
  if (!C) return null
  return (
    <div className="pv-wrap" role="img" aria-label={`Illustrative preview of ${project.title}`}>
      <C />
    </div>
  )
}
