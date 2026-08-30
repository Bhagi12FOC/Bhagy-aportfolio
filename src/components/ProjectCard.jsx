import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#081225] transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-[0_0_35px_rgba(124,58,237,0.2)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
        <span className="absolute left-3 top-3 z-10 rounded-md bg-black/60 px-2.5 py-1 text-xs font-semibold text-purple-300 backdrop-blur">
          {project.id}
        </span>
        {/*
          PLACEHOLDER IMAGE:
          Replace the file at public/projects/ referenced by project.image
          (see src/data/projects.js) with a real project screenshot.
        */}
        <img
          src={project.image}
          alt={`Preview screenshot of the ${project.title} project`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold text-slate-50">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300"
            >
              {t}
            </li>
          ))}
        </ul>

        {/* TODO: project.url is a "#" placeholder — set the real project/repo URL in src/data/projects.js */}
        <a
          href={project.url}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-purple-300 transition-colors hover:text-purple-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
        >
          View Project
          <ArrowUpRight
            size={15}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </article>
  )
}
