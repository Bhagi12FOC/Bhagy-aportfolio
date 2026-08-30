import { ArrowRight } from 'lucide-react'
import { heroTechAreas } from '../data/techIcons'
import { scrollToSection } from '../utils/scroll'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-content grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
        {/* Left column */}
        <div className="relative z-10 animate-fade-rise">
          <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-purple-300">
            OFFICER CADET • COMPUTER ENGINEERING
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] text-slate-50 sm:text-5xl">
            Hi, I&rsquo;m{' '}
            <span className="bg-gradient-to-r from-purple-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Bhagya
            </span>
          </h1>
          <p className="mt-2 text-2xl font-semibold text-slate-100 sm:text-3xl">
            I build technology with discipline.
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400">
            I am RM Bhagya Pahansara Sadip Bandara, an Intake 43 Officer Cadet at General Sir
            John Kotelawala Defence University, currently pursuing a Bachelor&rsquo;s Degree in
            Computer Engineering. I combine military discipline, leadership, and engineering
            knowledge to create meaningful technological solutions.
          </p>

          <blockquote className="mt-5 border-l-2 border-purple-500/50 pl-4 text-sm italic text-slate-300">
            &ldquo;Discipline shapes the leader. Innovation shapes the future.&rdquo;
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(124,58,237,0.35)] transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
            >
              Explore My Journey
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Areas I Work With
            </p>
            <ul className="mt-4 flex flex-wrap items-center gap-3">
              {heroTechAreas.map(({ name, Icon, bg, color }) => (
                <li key={name}>
                  <span
                    title={name}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10"
                    style={{ backgroundColor: bg }}
                  >
                    <Icon size={20} color={color} strokeWidth={2} aria-hidden="true" />
                    <span className="sr-only">{name}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column - portrait */}
        <div className="relative z-10 mx-auto w-full max-w-sm animate-fade-rise [animation-delay:150ms] lg:max-w-none">
          <div className="relative mx-auto aspect-square w-full max-w-[380px]">
            <div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 via-purple-500 to-blue-600 opacity-90"
              aria-hidden="true"
            />
            <div className="absolute inset-4 overflow-hidden rounded-full">
              {/*
                PLACEHOLDER PORTRAIT:
                Replace public/profile.png with Bhagya's real,
                background-removed portrait photo. Keep the file name
                "profile.png", or update the src below if you rename it.
              */}
              <img
                src="/profile.png"
                alt="Portrait of RM Bhagya Pahansara Sadip Bandara, Officer Cadet and Computer Engineering undergraduate"
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Decorative curved arrow */}
            <svg
              className="absolute -left-10 bottom-8 hidden h-16 w-16 text-slate-500 sm:block"
              viewBox="0 0 80 80"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 8C8 45 25 65 60 68"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="1 8"
              />
              <path
                d="M52 62L61 69L57 58"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
