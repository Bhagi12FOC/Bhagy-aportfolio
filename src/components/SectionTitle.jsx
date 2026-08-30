export default function SectionTitle({ label, heading, center = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-purple-400">
        {label}
      </span>
      <h2 className="text-3xl font-bold leading-tight text-slate-50 sm:text-4xl">{heading}</h2>
    </div>
  )
}
