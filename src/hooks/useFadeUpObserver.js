import { useEffect } from 'react'

/**
 * Adds `.visible` class to every `.fade-up` element when it enters the viewport.
 * Call this once at the app root level.
 */
export function useFadeUpObserver() {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-up')
    if (!els.length) return

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  })
}
