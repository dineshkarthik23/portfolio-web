import { useEffect } from 'react'
import Lenis from 'lenis'

import { ScrollTrigger } from '@/utils/gsap'
import { setLenisInstance } from '@/utils/lenis'

export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) return undefined

    let lenis
    let frameId = 0

    try {
      lenis = new Lenis({
        duration:    1.1,
        easing:      (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        autoRaf:     false,
      })

      setLenisInstance(lenis)

      // Keep named reference so we can remove the exact same fn
      const onScroll = () => { ScrollTrigger.update() }
      lenis.on('scroll', onScroll)

      const raf = (time) => {
        lenis.raf(time)
        frameId = requestAnimationFrame(raf)
      }
      frameId = requestAnimationFrame(raf)

      return () => {
        cancelAnimationFrame(frameId)
        try { lenis.off('scroll', onScroll) } catch (_) { /* safe */ }
        setLenisInstance(null)
        lenis.destroy()
      }
    } catch (err) {
      // Lenis init failure must never crash the app
      console.warn('[useSmoothScroll] init failed:', err)
      return undefined
    }
  }, [])
}
