import { Quote, Mail, MapPin } from 'lucide-react'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import { interests } from '../data/interests'
import { scrollToSection } from '../utils/scroll'

export default function Leadership() {
  return (
    <section id="leadership" className="relative py-20 sm:py-28">
      <Reveal className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
          <div>
            <SectionTitle label="Leadership" heading="Developing the character to lead" />
            <p className="mt-5 text-[15px] leading-relaxed text-slate-400">
              Through officer cadet training and university activities, I continue to
              strengthen my ability to work effectively in teams, accept responsibility,
              motivate peers, make decisions, and manage challenges under pressure.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('education')}
              className="mt-7 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
            >
              View My Profile
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#081225] p-7">
            <Quote size={32} className="text-purple-500/70" aria-hidden="true" />
            <p className="mt-4 text-[15px] italic leading-relaxed text-slate-300">
              My objective is to become a skilled Computer Engineer and professional military
              officer who combines engineering expertise with leadership to contribute to
              technological innovation, national development, and future challenges.
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
              <img
                src="/profile.png"
                alt="RM Bhagya Pahansara Sadip Bandara"
                className="h-11 w-11 rounded-full object-cover object-top"
              />
              <div>
                <p className="text-sm font-semibold text-slate-50">
                  RM Bhagya Pahansara Sadip Bandara
                </p>
                <p className="text-xs text-slate-400">
                  Officer Cadet | Computer Engineering Undergraduate
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Interests
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {interests.map(({ name, Icon }) => (
                <li
                  key={name}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300"
                >
                  <Icon size={14} className="shrink-0 text-purple-400" aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <a
                href="mailto:rmbhagyabandara2005@gmail.com"
                className="flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-purple-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
              >
                <Mail size={15} className="text-purple-400" aria-hidden="true" />
                rmbhagyabandara2005@gmail.com
              </a>
              <p className="flex items-center gap-2 text-sm text-slate-300">
                <MapPin size={15} className="text-purple-400" aria-hidden="true" />
                Rathmalana, Sri Lanka
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
