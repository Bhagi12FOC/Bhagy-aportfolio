export default function SkillBar({ name, percent, Icon, animate }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-sm font-medium text-slate-200">
          <Icon size={16} className="shrink-0 text-purple-400" aria-hidden="true" />
          {name}
        </span>
        <span className="text-xs font-semibold text-slate-400">{percent}%</span>
      </div>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-white/5"
        role="progressbar"
        aria-label={name}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-600 to-blue-500 transition-[width] duration-1000 ease-out"
          style={{ width: animate ? `${percent}%` : '0%' }}
        />
      </div>
    </div>
  )
}
