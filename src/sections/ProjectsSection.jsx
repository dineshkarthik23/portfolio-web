import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'

import ProjectCard from '@/components/ProjectCard'
import SectionShell from '@/components/SectionShell'
import Button from '@/components/Button'
import { fadeInUp } from '@/utils/animations'
// Direct synchronous import — safe, siteConfig.js is confirmed working
import { projects as configProjects } from '@/utils/siteConfig'

const FALLBACK_PROJECTS = [
  {
    id: 'f1', featured: true,
    title: 'NeonCommerce — Headless Storefront',
    description: 'A full-stack e-commerce platform with headless CMS, real-time inventory, and a glassmorphism UI system.',
    tags: ['React', 'Next.js', 'Tailwind', 'Stripe'],
    github: 'https://github.com/dineshkarthik23', demo: null,
    gradient: 'from-cyan-500/20 to-purple-500/20',
    accentColor: 'blue', year: '2024',
  },
  {
    id: 'f2', featured: false,
    title: 'Creative Studio Landing',
    description: 'Scroll-driven marketing page with parallax, custom cursor, and WebGL distortion. 99 Lighthouse score.',
    tags: ['Vite', 'GSAP', 'Three.js', 'Lenis'],
    github: 'https://github.com/dineshkarthik23', demo: null,
    gradient: 'from-purple-500/20 to-pink-500/20',
    accentColor: 'purple', year: '2023',
  },
  {
    id: 'f3', featured: false,
    title: 'LifeOS — Personal Productivity App',
    description: 'Engineered a high-performance productivity suite unifying tasks, notes, expenses, and goals. Built with Firebase real-time sync and an offline-first architecture, it delivers a zero-latency UX across devices. Features a premium dark-mode UI with integrated budget analytics and goal tracking.',
    tags: ['Flutter', 'Firebase', 'Firestore', 'Dart'],
    github: 'https://github.com/dineshkarthik23/LifeOS',
    downloadUrl: '/LifeOS.apk',
    demo: null,
    gradient: 'from-violet-500/20 to-purple-500/20',
    accentColor: 'purple', year: '2024',
  },
]

const safeProjects = Array.isArray(configProjects) && configProjects.length > 0
  ? configProjects
  : FALLBACK_PROJECTS

export default function ProjectsSection() {
  const featured = safeProjects.find((p) => p.featured)
  const rest = safeProjects.filter((p) => !p.featured)

  return (
    <SectionShell
      id="projects"
      eyebrow="Projects"
      title="Things I've built and shipped."
      description="A selection of real projects — from SaaS platforms to creative experiments."
    >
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
    </SectionShell>
  )
}
