import { useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Awards from './components/Awards'
import Contact from './components/Contact'
import { useReveal, useActiveSection } from './lib/motion'
import { nav } from './data/portfolio'

export default function App() {
  const [active, setActive] = useState('home')
  useReveal()
  useActiveSection(nav.map((n) => n.id), setActive)

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav active={active} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Awards />
        <Contact />
      </main>
    </>
  )
}
