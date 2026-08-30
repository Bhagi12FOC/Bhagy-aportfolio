import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import { educationCards, coreValues } from '../data/education'

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <Reveal className="mx-auto max-w-content px-5 sm:px-8">
        <SectionTitle
          label="Education & Training"
          heading="Academic Knowledge and Officer Cadet Development"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {educationCards.map((card) => (
            <article
              key={card.title}
              className="rounded-2xl border border-white/10 bg-[#081225] p-6 transition-colors hover:border-purple-500/40 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600">
                  <card.Icon size={20} className="text-white" aria-hidden="true" />
                </span>
                {card.date && (
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-slate-400">
                    {card.date}
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-50">{card.title}</h3>
              <p className="mt-1 text-sm font-medium text-purple-300">{card.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{card.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {card.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#071022] p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Core Values
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-4">
            {coreValues.map(({ name, Icon }) => (
              <li key={name} className="flex items-center gap-2 text-sm text-slate-300">
                <Icon size={16} className="text-purple-400" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
