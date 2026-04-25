import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'

import ProjectCard from '@/components/ProjectCard'
import SectionShell from '@/components/SectionShell'
import Button from '@/components/Button'
import { fadeInUp, staggerContainer } from '@/utils/animations'
import { projects as configProjects, certifications } from '@/utils/siteConfig'

const FALLBACK_PROJECTS = [
  {
    id: 'f1', featured: true,
    title: 'ChargeIQ — EV Charging & Trip Planning App',
    description: 'Real-time EV charging locator using Google Maps SDK and Places API with live station status, connector types, and distance-based sorting.',
    tags: ['Flutter', 'Firebase', 'Google Maps', 'Gemini AI'],
    github: 'https://github.com/dineshkarthik23', demo: null,
    gradient: 'from-cyan-500/20 to-blue-500/20',
    accentColor: 'cyan', year: '2025–26',
  },
  {
    id: 'f2', featured: false,
    title: 'ShowBookie — Movie Ticket Booking System',
    description: 'Web-based ticket booking platform with seat selection, secure payments, and RESTful API integration.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
    github: 'https://github.com/dineshkarthik23', demo: null,
    gradient: 'from-purple-500/20 to-pink-500/20',
    accentColor: 'purple', year: '2025',
  },
  {
    id: 'f3', featured: false,
    title: 'LifeOS — Personal Productivity App',
    description: 'Engineered a high-performance productivity suite unifying tasks, notes, expenses, and goals. Built with Firebase real-time sync and an offline-first architecture, it delivers a zero-latency UX across devices.',
    tags: ['Flutter', 'Firebase', 'Firestore', 'Dart'],
    github: 'https://github.com/dineshkarthik23/LifeOS',
    downloadUrl: '/LifeOS.apk',
    demo: null,
    gradient: 'from-violet-500/20 to-purple-500/20',
    accentColor: 'purple', year: '2026',
  },
]

const safeProjects = Array.isArray(configProjects) && configProjects.length > 0
  ? configProjects
  : FALLBACK_PROJECTS

const colorMap = {
  blue:   { badge: 'bg-accent-blue/10 text-accent-blue border-accent-blue/20',   dot: 'bg-accent-blue'   },
  cyan:   { badge: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20',   dot: 'bg-accent-cyan'   },
  purple: { badge: 'bg-accent-purple/10 text-accent-purple border-accent-purple/20', dot: 'bg-accent-purple' },
  pink:   { badge: 'bg-neon-pink/10 text-neon-pink border-neon-pink/20',         dot: 'bg-neon-pink'     },
}

const MotionDiv = motion.div

export default function ProjectsSection() {
  const featured = safeProjects.find((p) => p.featured)
  const rest = safeProjects.filter((p) => !p.featured)

  return (
    <SectionShell
      id="projects"
      eyebrow="Work"
      title="Projects & Certifications"
      description="Real projects shipped and credentials earned."
    >
      {/* ── Projects ── */}
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        Projects
      </p>

      {/* Featured project — full width */}
      {featured && (
        <motion.div
          className="mb-5"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          <ProjectCard project={featured} index={0} featured />
        </motion.div>
      )}

      {/* 3-col grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={featured ? i + 1 : i}
          />
        ))}
      </div>

      {/* GitHub CTA */}
      <motion.div
        className="mt-8 flex justify-center"
        variants={fadeInUp}
        initial="initial"
        animate="animate"
      >
        <Button
          as="a"
          href="https://github.com/dineshkarthik23"
          target="_blank"
          rel="noreferrer"
          variant="outline"
          size="lg"
        >
          View all on GitHub
          <FiArrowUpRight size={17} />
        </Button>
      </motion.div>

      {/* ── Certifications ── */}
      <div className="mt-10">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          Certifications
        </p>
        <MotionDiv
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {certifications.map((cert, i) => {
            const c = colorMap[cert.color] ?? colorMap.blue
            return (
              <MotionDiv
                key={cert.id}
                variants={fadeInUp}
                className="flex items-start gap-4 rounded-2xl border border-border/60 bg-panel/80 p-5 backdrop-blur"
              >
                {/* Icon */}
                <div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${c.badge} text-xl`}>
                  {cert.icon}
                </div>
                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold leading-snug text-foreground">{cert.title}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${c.badge}`}>
                      {cert.issuer}
                    </span>
                    <span className="text-xs text-muted-foreground">{cert.date}</span>
                  </div>
                </div>
              </MotionDiv>
            )
          })}
        </MotionDiv>
      </div>
    </SectionShell>
  )
}
