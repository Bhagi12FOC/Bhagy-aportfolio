import { useInView } from '../hooks/useInView'

/**
 * Wraps a section's content in a subtle fade-and-rise animation that plays
 * once the content scrolls into the viewport. Respects prefers-reduced-motion
 * via the global CSS override in index.css.
 */
export default function Reveal({ children, className = '', delay = 0 }) {
  const [ref, isInView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
