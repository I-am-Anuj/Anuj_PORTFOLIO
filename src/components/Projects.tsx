import SectionHeading from './ui/SectionHeading'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="work" className="py-24 md:py-32 border-t border-slate-border">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects built to solve real engineering problems."
          description="Each project reflects a different engineering challenge — full-stack architecture, API integration, machine learning, persistence, deployment, and real-time communication."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
