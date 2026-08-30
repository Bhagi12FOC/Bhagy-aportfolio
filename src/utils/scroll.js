/**
 * Smoothly scrolls to a section by its element id, respecting the user's
 * reduced-motion preference.
 */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  el.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  })
}
