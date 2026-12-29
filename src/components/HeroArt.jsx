import { LuTrophy } from 'react-icons/lu'
import { achievements, profile } from '../data/portfolio'

const prizes = achievements.filter((a) => a.place)
const first = prizes.filter((a) => a.place === '1st').length

/** Cut-out hero picture that floats gently, with a small card of real prize counts. */
export default function HeroArt() {
  return (
    <div className="hero__art">
      <div className="hero__float">
        <img src={profile.heroImage} width="1140" height="1090" alt="3D illustration of a developer working on a laptop in a round chair" fetchpriority="high" />
      </div>
      <span className="hero__shadow" aria-hidden="true" />
      <div className="prize">
        <span className="prize__icon"><LuTrophy aria-hidden="true" /></span>
        <p className="prize__title">Prizes won</p>
        <p className="prize__row"><b>{prizes.length}</b> {first} first, {prizes.length - first} third</p>
        <p className="prize__bar" aria-hidden="true">{prizes.map((p, i) => <i key={p.title} className={i < first ? 'is-first' : ''} />)}</p>
      </div>
    </div>
  )
}
