import { GraduationCap } from 'lucide-react'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import { stats } from '../data/stats'
import { scrollToSection } from '../utils/scroll'

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <Reveal className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle
              label="About Me"
              heading="Engineering knowledge guided by discipline and leadership"
            />
            <p className="mt-5 text-[15px] leading-relaxed text-slate-400">
              I am an aspiring Computer Engineer and Officer Cadet dedicated to continuous
              learning, leadership development, and technological advancement. My journey at
              KDU allows me to develop technical knowledge alongside military values such as
              responsibility, integrity, teamwork, resilience, and courage.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
              I am passionate about software development, emerging technologies, artificial
              intelligence, cyber security, electronics, embedded systems, and engineering
              solutions that can create a positive impact.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('education')}
              className="mt-7 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
            >
              Learn More About Me
              <GraduationCap size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {stats.map(({ Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-[#081225] p-5 transition-transform hover:-translate-y-1"
              >
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600">
                  <Icon size={18} className="text-white" aria-hidden="true" />
                </span>
                <p className="text-xl font-bold text-slate-50 sm:text-2xl">{value}</p>
                <p className="mt-1 text-xs text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
