import { useEffect, useRef, useState } from 'react'

/**
 * Tracks whether the referenced element is currently in the viewport.
 * Used to drive fade-and-rise reveal animations and the animated skill bars.
 */
export function useInView({ threshold = 0.2, triggerOnce = true, rootMargin = '0px' } = {}) {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setIsInView(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (triggerOnce) observer.disconnect()
        } else if (!triggerOnce) {
          setIsInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(node)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [threshold, triggerOnce, rootMargin])

  return [ref, isInView]
}
