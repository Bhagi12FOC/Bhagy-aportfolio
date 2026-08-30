import SectionTitle from './SectionTitle'
import SkillBar from './SkillBar'
import Reveal from './Reveal'
import { skillCategories } from '../data/skills'
import { useInView } from '../hooks/useInView'

export default function Skills() {
  const [gridRef, isInView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <Reveal className="mx-auto max-w-content px-5 sm:px-8">
        <SectionTitle
          label="My Skills"
          heading="Technical and Professional Capabilities"
          center
        />

        <div ref={gridRef} className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.name} className="rounded-2xl border border-white/10 bg-[#081225] p-6">
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-wide text-slate-300">
                {category.name}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill) => (
                  <SkillBar key={skill.name} {...skill} animate={isInView} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
