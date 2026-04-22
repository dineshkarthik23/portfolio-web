import { useEffect } from 'react'
import Lenis from 'lenis'
import { setLenisInstance } from '@/utils/lenis'

export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      return undefined
    }

    // Keep the initial setup intentionally light so future scroll work can
    // layer in section snapping, ScrollTrigger scenes, or custom timing.
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      autoRaf: false,
    })
    setLenisInstance(lenis)

    let frameId = 0

    const raf = (time) => {
      lenis.raf(time)
      frameId = window.requestAnimationFrame(raf)
    }

    frameId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(frameId)
      setLenisInstance(null)
      lenis.destroy()
    }
  }, [])
}
