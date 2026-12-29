import { useState } from 'react'
import { LuCopy, LuCheck, LuMail, LuDownload, LuMapPin } from 'react-icons/lu'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import { contact, profile } from '../data/portfolio'

const links = [
  { icon: FaLinkedin, label: 'LinkedIn', href: profile.linkedin, target: '_blank', rel: 'noopener noreferrer' },
  { icon: SiGithub, label: 'GitHub', href: profile.github, target: '_blank', rel: 'noopener noreferrer' },
  { icon: LuDownload, label: 'Resume', href: profile.resume, download: true },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="sign">
          <div className="sign__say">
            <h2 id="contact-title" className="h2">{contact.heading}</h2>
            <p className="lede">{contact.body}</p>

            <div className="sign__mail">
              <a href={`mailto:${profile.email}`}><LuMail aria-hidden="true" /> {profile.email}</a>
              <button type="button" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <><LuCheck aria-hidden="true" /> Copied</> : <><LuCopy aria-hidden="true" /> Copy</>}
              </button>
              <span className="sr-only" aria-live="polite">{copied ? 'Email copied' : ''}</span>
            </div>

            <ul className="sign__links" aria-label="Other ways to reach me">
              {links.map(({ icon: Icon, label, ...link }) => (
                <li key={label}><a {...link}><Icon aria-hidden="true" /> {label}</a></li>
              ))}
            </ul>
          </div>

          <div className="visit">
            <div className="visit__card">
              <div className="visit__text">
                <p className="visit__name">{profile.fullName}</p>
                <p className="visit__line"><LuMapPin aria-hidden="true" /> {profile.location}, India</p>
                <p className="visit__line"><SiGithub aria-hidden="true" /> {profile.githubLabel.split('/').pop()}</p>
              </div>
              <div className="visit__photo"><img src={profile.heroImage} alt="" width="1140" height="1090" loading="lazy" /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
