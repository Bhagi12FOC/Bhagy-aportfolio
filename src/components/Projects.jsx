import SectionTitle from './SectionTitle'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <Reveal className="mx-auto max-w-content px-5 sm:px-8">
        <SectionTitle label="Featured Projects" heading="Academic and Personal Work" center />

        <div className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project.id} className="min-w-[85%] snap-start sm:min-w-0">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Carousel indicator dots (decorative on desktop, reflects horizontal scroll on mobile) */}
        <div className="mt-8 flex justify-center gap-2 sm:hidden" aria-hidden="true">
          {projects.map((project, index) => (
            <span
              key={project.id}
              className={`h-1.5 rounded-full transition-all ${
                index === 0 ? 'w-6 bg-purple-500' : 'w-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>
      </Reveal>
    </section>
  )
}
