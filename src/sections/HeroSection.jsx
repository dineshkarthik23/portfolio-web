import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { FiArrowUpRight } from 'react-icons/fi'

import Button from '@/components/Button'
import { fadeInUp, staggerContainer } from '@/utils/animations'
import { heroData } from '@/utils/siteConfig'

const MotionSection = motion.section
const MotionDiv    = motion.div

// ── Typewriter for cycling roles ─────────────────────────────────
function TypewriterRoles({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting]   = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 65)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
    } else {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex, roles])

  return (
    <span className="text-gradient-cyan">
      {displayed}
      <span className="ml-0.5 inline-block w-0.5 animate-pulse bg-accent-blue align-middle" style={{ height: '1em' }} />
    </span>
  )
}

// ── 3D scene — lazy-loaded, fully isolated ───────────────────────
function HeroCanvas({ mouseRef }) {
  const [Scene, setScene]     = useState(null)
  const [failed, setFailed]   = useState(false)

  useEffect(() => {
    let cancelled = false
    import('@/components/three/HeroScene')
      .then((mod) => { if (!cancelled) setScene(() => mod.default) })
      .catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [])

  if (failed) {
    // Static decorative fallback — no crash
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative h-48 w-48">
          <div className="absolute inset-0 rounded-full border border-accent-blue/30 animate-pulse" />
          <div className="absolute inset-6 rounded-full border border-accent-purple/40 animate-spin-slow" />
          <div className="absolute inset-12 rounded-full bg-accent-blue/10" />
        </div>
      </div>
    )
  }

  if (!Scene) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative h-36 w-36">
          <div className="absolute inset-0 rounded-full border border-accent-blue/20 animate-pulse" />
          <div className="absolute inset-4 rounded-full border border-accent-purple/30 animate-spin-slow" />
          <div className="absolute inset-8 rounded-full bg-accent-blue/8" />
        </div>
      </div>
    )
  }

  return <Scene mouseRef={mouseRef} />
}

// ── Main HeroSection ─────────────────────────────────────────────
export default function HeroSection() {
  const canvasRef = useRef(null)
  const mouseRef  = useRef({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e) => {
    const el = canvasRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width  - 0.5) * 2,
      y: ((e.clientY - rect.top)  / rect.height - 0.5) * 2,
    }
  }, [])

  return (
    <MotionSection
      id="hero"
      className="scroll-mt-28 overflow-hidden rounded-[2rem] border border-border/60 bg-panel/75 shadow-neon backdrop-blur"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <div className="grid lg:grid-cols-[1fr_440px] lg:min-h-[580px]">

        {/* ── Left: Text ── */}
        <div className="flex flex-col justify-center gap-6 p-8 xl:p-12">

          <MotionDiv variants={fadeInUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-blue/25 bg-accent-blue/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-blue">
              <Sparkles size={12} />
              Available for projects
            </span>
          </MotionDiv>

          <MotionDiv variants={fadeInUp} className="space-y-2">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground">
              {heroData.greeting}
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl xl:text-7xl">
              {heroData.name}
            </h1>
            <div className="flex min-h-10 items-center text-2xl font-semibold sm:text-3xl">
              <TypewriterRoles roles={heroData.roles} />
            </div>
          </MotionDiv>

          <MotionDiv variants={fadeInUp}>
            <p className="max-w-xl text-base leading-8 text-muted-foreground">
              {heroData.bio}
            </p>
          </MotionDiv>

          <MotionDiv variants={fadeInUp} className="flex flex-wrap gap-3">
            <Button as="a" href={heroData.ctaPrimary.href} variant="neon" size="lg">
              {heroData.ctaPrimary.label} <ArrowRight size={16} />
            </Button>
            <Button as="a" href={heroData.ctaSecondary.href} variant="outline" size="lg">
              {heroData.ctaSecondary.label} <FiArrowUpRight size={16} />
            </Button>
          </MotionDiv>

          <MotionDiv variants={fadeInUp} className="flex flex-wrap gap-2">
            {heroData.highlights.map((hl) => (
              <span key={hl} className="rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
                {hl}
              </span>
            ))}
          </MotionDiv>

          <MotionDiv variants={fadeInUp} className="flex flex-wrap gap-8 border-t border-border/40 pt-6">
            {heroData.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </MotionDiv>
        </div>

        {/* ── Right: 3D Canvas (hidden on mobile) ── */}
        <MotionDiv
          variants={fadeInUp}
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          className="relative hidden overflow-hidden lg:block bg-gradient-to-br from-accent-blue/5 via-transparent to-accent-purple/5"
        >
          <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-20" />
          <HeroCanvas mouseRef={mouseRef} />
          <p className="pointer-events-none absolute bottom-4 right-5 text-xs uppercase tracking-[0.2em] text-muted-foreground/40">
            Three.js · R3F
          </p>
        </MotionDiv>
      </div>
    </MotionSection>
  )
}
