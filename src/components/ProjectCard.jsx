import { useRef, useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Download } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

import { cn } from '@/utils/cn'

const accentMap = {
  blue: { tag: 'bg-accent-blue/10 text-accent-blue border-accent-blue/20', num: 'text-accent-blue', border: 'hover:border-accent-blue/40', shadow: 'hover:shadow-glow-sm' },
  purple: { tag: 'bg-accent-purple/10 text-accent-purple border-accent-purple/20', num: 'text-accent-purple', border: 'hover:border-accent-purple/40', shadow: 'hover:shadow-glow-purple-sm' },
  cyan: { tag: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20', num: 'text-accent-cyan', border: 'hover:border-accent-cyan/40', shadow: 'hover:shadow-glow-sm' },
  pink: { tag: 'bg-neon-pink/10 text-neon-pink border-neon-pink/20', num: 'text-neon-pink', border: 'hover:border-neon-pink/40', shadow: '' },
}

// Fallback data for safety
const PLACEHOLDER_PROJECTS = [
  {
    id: 'placeholder-1', title: 'Project One', description: 'A placeholder project card.',
    tags: ['React', 'Tailwind'], github: null, demo: null,
    gradient: 'from-accent-blue/20 to-accent-purple/20', accentColor: 'blue', year: '2024', featured: false,
  },
  {
    id: 'placeholder-2', title: 'Project Two', description: 'Another placeholder project card.',
    tags: ['Vite', 'GSAP'], github: null, demo: null,
    gradient: 'from-accent-purple/20 to-neon-pink/20', accentColor: 'purple', year: '2024', featured: false,
  },
]

export default function ProjectCard({ project: projectProp, index, featured = false }) {
  // Safe guard — use placeholder if project prop is missing/undefined
  const project = projectProp ?? PLACEHOLDER_PROJECTS[index % 2]
  const cardRef = useRef(null)
  const downloadFileName = project.downloadUrl?.split('/').pop()

  // Glow position state — plain state, no Framer Motion values needed
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })

  const accent = accentMap[project.accentColor] ?? accentMap.blue

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setGlowPos({ x: 50, y: 50 })
  }, [])

  const glowStyle = {
    background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, hsl(var(--accent-blue) / 0.12) 0%, transparent 65%)`,
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: Math.min(index * 0.07, 0.3) }}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-[1.75rem]',
        'border border-border/60 bg-panel/80 backdrop-blur',
        'transition-all duration-300 hover:-translate-y-1',
        accent.shadow,
        accent.border,
        featured ? 'min-h-72' : 'min-h-64',
      )}
    >
      {/* Dynamic mouse-follow glow — plain CSS, no motion values */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={glowStyle}
      />

      {/* Gradient top band */}
      <div className={cn('relative h-1.5 w-full flex-shrink-0 bg-gradient-to-r', project.gradient)} />

      <div className="relative z-10 flex flex-1 flex-col p-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <span className={cn('inline-flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold border-border bg-panel', accent.num)}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1.5">
            {project.year && (
              <span className="rounded-full border border-border/60 bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                {project.year}
              </span>
            )}
            {project.featured && (
              <span className="rounded-full bg-accent-blue/10 px-2 py-0.5 text-xs font-semibold text-accent-blue">
                Featured
              </span>
            )}
          </div>
        </div>

        <h3 className="mt-4 text-base font-semibold text-foreground leading-snug">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-7 text-muted-foreground">{project.description}</p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className={cn('rounded-full border px-2.5 py-0.5 text-xs font-medium', accent.tag)}>
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/40 pt-4">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs text-muted-foreground transition hover:border-accent/50 hover:text-foreground">
              <FaGithub size={11} /> Code
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-accent-blue/30 bg-accent-blue/10 px-3 py-1.5 text-xs font-semibold text-accent-blue transition hover:bg-accent-blue/20">
              <ExternalLink size={11} /> Live Demo
            </a>
          )}
          {project.downloadUrl && (
            <a
              href={project.downloadUrl}
              download={downloadFileName}
              className="inline-flex items-center gap-1.5 rounded-full border border-neon-lime/30 bg-neon-lime/10 px-3 py-1.5 text-xs font-semibold text-neon-lime transition hover:bg-neon-lime/20"
            >
              <Download size={11} /> Download APK
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
