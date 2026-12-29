import { LuArrowRight, LuDownload } from 'react-icons/lu'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import { profile } from '../data/portfolio'
import { goTo } from '../lib/motion'
import HeroArt from './HeroArt'

/** Introduction beside an illustration. */
export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-name">
      <div className="wrap hero__top">
        <div>
          <h1 id="hero-name">{profile.greeting} {profile.name}</h1>
          <p className="hero__headline">{profile.headline}</p>
          <p className="hero__desc">{profile.description}</p>
          <div className="hero__ctas">
            <a href="#projects" className="btn" onClick={goTo('projects')}>View My Work <LuArrowRight aria-hidden="true" /></a>
            <a href={profile.resume} download className="btn btn--line"><LuDownload aria-hidden="true" /> Download Resume</a>
            <ul className="hero__social" aria-label="Profiles">
              <li><a href={profile.github} target="_blank" rel="noopener noreferrer"><SiGithub aria-hidden="true" /> GitHub</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}
