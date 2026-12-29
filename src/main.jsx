import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/funnel-display'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './styles/tokens.css'
import './styles/base.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/skills.css'
import './styles/projects.css'
import './styles/projects-board.css'
import './styles/awards.css'
import './styles/contact.css'
import App from './App'
import { motionOK } from './lib/motion'

// Marks that motion is allowed; reduced-motion visitors get a static page.
if (motionOK()) document.documentElement.classList.add('motion')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
