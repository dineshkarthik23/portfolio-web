import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import SectionShell from '@/components/SectionShell'
import { skills, skillCategories } from '@/utils/siteConfig'
import { gsap, ScrollTrigger } from '@/utils/gsap'
import { cn } from '@/utils/cn'

// ── SVG circular progress ring ────────────────────────────────────
function RingProgress({ level, color, size = 52 }) {
  const radius = (size - 6) / 2
  const circ   = 2 * Math.PI * radius
  const offset = circ - (level / 100) * circ

  const colorClass = {
    blue:   'text-accent-blue',
    purple: 'text-accent-purple',
    cyan:   'text-accent-cyan',
    pink:   'text-neon-pink',
    green:  'text-neon-lime',
  }[color] ?? 'text-accent-blue'

  return (
    <svg width={size} height={size} className="-rotate-90 flex-shrink-0">
      {/* Track */}
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none" stroke="currentColor"
        strokeWidth={3}
        className="text-border opacity-40"
      />
      {/* Progress */}
      <motion.circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none" stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        whileInView={{ strokeDashoffset: offset }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className={colorClass}
      />
    </svg>
  )
}

// ── Single Skill Card ─────────────────────────────────────────────
const borderHover = {
  blue:   'hover:border-accent-blue/50  hover:shadow-glow-sm',
  purple: 'hover:border-accent-purple/50 hover:shadow-glow-purple-sm',
  cyan:   'hover:border-accent-cyan/50  hover:shadow-glow-sm',
  pink:   'hover:border-neon-pink/50 hover:shadow-[0_0_16px_rgba(236,72,153,0.35)]',
  green:  'hover:border-neon-lime/50 hover:shadow-[0_0_16px_rgba(163,230,53,0.3)]',
}

function SkillCard({ skill }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'skill-card group flex items-center gap-4 rounded-2xl border border-border/60',
        'bg-panel/80 p-4 backdrop-blur transition-all duration-300',
        borderHover[skill.color] ?? borderHover.blue,
      )}
    >
      {/* Ring + icon */}
      <div className="relative flex-shrink-0">
        <RingProgress level={skill.level} color={skill.color} />
        <span className="absolute inset-0 flex items-center justify-center text-lg leading-none select-none">
          {skill.icon}
        </span>
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-foreground truncate">{skill.name}</p>
          <span className="text-xs font-mono text-muted-foreground flex-shrink-0">{skill.level}%</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-neon-pink"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <p className="mt-1 text-xs text-muted-foreground/50">{skill.category}</p>
      </div>
    </motion.div>
  )
}

// ── Section ───────────────────────────────────────────────────────
export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? skills
    : skills.filter((s) => s.category === activeCategory)

  return (
    <SectionShell
      id="skills"
      eyebrow="Skills"
      title="Tools and technologies I work with."
      description="A curated mix of frontend, motion, 3D, and tooling skills that power my projects."
    >
      {/* Category tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {skillCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              'relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200',
              activeCategory === cat
                ? 'text-background'
                : 'border border-border/60 text-muted-foreground hover:text-foreground',
            )}
          >
            {activeCategory === cat && (
              <motion.span
                layoutId="skill-tab"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple"
                transition={{ type: 'spring', stiffness: 400, damping: 38 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        ))}
      </div>

      {/* Skill card grid */}
      <motion.div
        layout
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionShell>
  )
}
