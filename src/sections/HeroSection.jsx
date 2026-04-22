import { motion } from 'framer-motion'
import { ArrowRight, Layers3, Orbit, Sparkles } from 'lucide-react'
import { FiArrowUpRight } from 'react-icons/fi'

import { fadeInUp, staggerContainer } from '@/utils/animations'
import { heroHighlights, heroStats } from '@/utils/siteConfig'

const MotionSection = motion.section
const MotionDiv = motion.div

export default function HeroSection() {
  return (
    <MotionSection
      id="hero"
      className="scroll-mt-28 overflow-hidden rounded-[2rem] border border-border/70 bg-panel/80 p-6 shadow-neon backdrop-blur xl:p-8"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:items-end">
        <div className="space-y-8">
          <MotionDiv
            variants={fadeInUp}
            className="inline-flex animate-in items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-accent fade-in-0 slide-in-from-bottom-4 duration-700"
          >
            <Sparkles size={14} />
            Portfolio Starter Shell
          </MotionDiv>

          <MotionDiv variants={fadeInUp} className="space-y-5">
            <p className="text-sm uppercase tracking-[0.28em] text-muted-foreground">
              Creative frontend base
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              A clean portfolio scaffold with room for motion, neon accents,
              and future 3D scenes.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              This first pass sets the layout, theme system, responsive
              navigation, section flow, and animation-ready structure without
              locking us into heavy interactions yet.
            </p>
          </MotionDiv>

          <MotionDiv variants={fadeInUp} className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:translate-y-[-1px]"
            >
              View project slots
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background/70 px-6 py-3 text-sm font-medium text-foreground transition hover:border-accent/40 hover:text-accent"
            >
              Contact section
              <FiArrowUpRight size={16} />
            </a>
          </MotionDiv>

          <MotionDiv
            variants={fadeInUp}
            className="flex flex-wrap gap-3"
          >
            {heroHighlights.map((highlight) => (
              <span
                key={highlight}
                className="rounded-full border border-border/80 bg-background/80 px-4 py-2 text-sm text-muted-foreground"
              >
                {highlight}
              </span>
            ))}
          </MotionDiv>
        </div>

        <MotionDiv
          variants={fadeInUp}
          className="grid gap-4 rounded-[1.75rem] border border-border/70 bg-background/70 p-5"
        >
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-[1.5rem] border border-neon-cyan/30 bg-neon-cyan/10 p-4">
              <Layers3 className="mb-6 text-neon-cyan" size={24} />
              <h3 className="text-lg font-semibold text-foreground">
                Layout First
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Section shells, spacing rules, and reusable UI blocks are in
                place for fast iteration.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-neon-pink/30 bg-neon-pink/10 p-4">
              <Sparkles className="mb-6 text-neon-pink" size={24} />
              <h3 className="text-lg font-semibold text-foreground">
                Motion Ready
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Framer Motion is already in the section flow and GSAP plugins
                are registered for later scenes.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-neon-lime/40 bg-neon-lime/10 p-4">
              <Orbit className="mb-6 text-neon-lime" size={24} />
              <h3 className="text-lg font-semibold text-foreground">
                3D Ready
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Three.js dependencies are installed now, while the actual 3D
                content can stay scoped for later.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[1.25rem] border border-border/70 bg-panel px-4 py-5"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  {stat.label}
                </p>
                <p className="mt-3 text-xl font-semibold text-foreground">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </MotionDiv>
      </div>
    </MotionSection>
  )
}
