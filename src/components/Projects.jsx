import { projects } from '../data/portfolio'
import ProjectBoard from './ProjectBoard'

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <ProjectBoard items={projects} />
    </section>
  )
}
