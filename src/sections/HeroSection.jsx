import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { FiArrowUpRight } from 'react-icons/fi'

import Button from '@/components/Button'
import { fadeInUp, staggerContainer } from '@/utils/animations'
import { heroData } from '@/utils/siteConfig'

const MotionSection = motion.section
const MotionDiv    = motion.div

// ── Typewriter ────────────────────────────────────────────────────
function TypewriterRoles({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting]   = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let t
    if (!deleting && displayed.length < current.length) {
      t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 65)
    } else if (!deleting && displayed.length === current.length) {
      t = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
    } else {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }
    return () => clearTimeout(t)
  }, [displayed, deleting, roleIndex, roles])

  return (
    <span className="text-gradient-cyan">
      {displayed}
      <span
        className="ml-0.5 inline-block w-0.5 animate-pulse bg-current align-middle"
        style={{ height: '1em' }}
      />
    </span>
  )
}

// ── Static visual panel (replaces broken 3D canvas) ───────────────
const CODE_LINES = [
  { indent: 0, text: 'const dinesh = {',            color: 'text-accent-blue' },
  { indent: 1, text: 'role: "App & Web Dev",',      color: 'text-muted-foreground' },
  { indent: 1, text: 'stack: ["Flutter","React"],', color: 'text-muted-foreground' },
  { indent: 1, text: 'loves: "building things",',   color: 'text-muted-foreground' },
  { indent: 1, text: 'open: true,',                 color: 'text-green-400' },
  { indent: 0, text: '}',                            color: 'text-accent-blue' },
]

const FLOAT_BADGES = [
  { label: 'React + Vite',    top: '12%', left: '8%',  delay: 0 },
  { label: 'Framer Motion',   top: '28%', right: '6%', delay: 0.15 },
  { label: 'GSAP',            top: '55%', left: '6%',  delay: 0.3 },
  { label: 'Three.js',        top: '72%', right: '8%', delay: 0.45 },
  { label: 'TypeScript',      top: '88%', left: '18%', delay: 0.6 },
]

function HeroVisualPanel() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden select-none">
      {/* Radial glow behind */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 40%, hsl(var(--accent-blue) / 0.12) 0%, transparent 70%)',
        }}
      />

      {/* Decorative rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {[120, 190, 260].map((size, i) => (
          <div
            key={size}
            className="absolute rounded-full border border-accent-blue/10"
            style={{
              width:  size,
              height: size,
              top:    -size / 2,
              left:   -size / 2,
              opacity: 0.6 - i * 0.15,
              animation: `spin-slow ${20 + i * 8}s linear infinite ${i % 2 ? 'reverse' : ''}`,
            }}
          />
        ))}
        {/* Center dot */}
        <div
          className="absolute rounded-full bg-accent-blue/40 animate-pulse"
          style={{ width: 10, height: 10, top: -5, left: -5 }}
        />
      </div>

      {/* Floating tech badges */}
      {FLOAT_BADGES.map(({ label, delay, ...pos }) => (
        <MotionDiv
          key={label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute rounded-full border border-border/60 bg-panel/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-soft backdrop-blur"
          style={pos}
        >
          {label}
        </MotionDiv>
      ))}

      {/* Code card */}
      <MotionDiv
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-64 rounded-2xl border border-border/60 bg-panel/90 p-5 shadow-soft backdrop-blur font-mono text-xs leading-6"
      >
        {/* Fake window chrome */}
        <div className="mb-3 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          <span className="ml-2 text-muted-foreground/50 text-[10px]">portfolio.ts</span>
        </div>
        {CODE_LINES.map(({ indent, text, color }, i) => (
          <MotionDiv
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + i * 0.07, duration: 0.4 }}
            className={`${color}`}
            style={{ paddingLeft: indent * 16 }}
          >
            {text}
          </MotionDiv>
        ))}
        {/* Blinking cursor line */}
        <MotionDiv
          className="mt-1 h-4 w-2 rounded-sm bg-accent-blue/70 animate-pulse"
          style={{ marginLeft: 16 }}
        />
      </MotionDiv>

      {/* Bottom label */}
      <p className="absolute bottom-4 right-5 text-[10px] uppercase tracking-[0.22em] text-muted-foreground/40">
        Frontend · Motion · 3D
      </p>
    </div>
  )
}

// ── Main ──────────────────────────────────────────────────────────
export default function HeroSection() {
  return (
    <MotionSection
      id="hero"
      className="scroll-mt-28 overflow-hidden rounded-[2rem] border border-border/60 bg-panel/75 shadow-neon backdrop-blur"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <div className="grid lg:grid-cols-[1fr_420px] lg:min-h-[580px]">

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
              <span
                key={hl}
                className="rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground"
              >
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

        {/* ── Right: Static visual panel ── */}
        <div className="relative hidden overflow-hidden rounded-r-[2rem] lg:block border-l border-border/40 bg-panel/50">
          <HeroVisualPanel />
        </div>
      </div>
    </MotionSection>
  )
}
