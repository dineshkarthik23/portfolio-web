import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FileDown, Eye } from 'lucide-react'

import SectionShell from '@/components/SectionShell'
import { gsap, ScrollTrigger } from '@/utils/gsap'
import { aboutData } from '@/utils/siteConfig'
import { fadeInUp, slideInLeft, staggerContainer } from '@/utils/animations'
import { cn } from '@/utils/cn'

const MotionDiv = motion.div

const colorMap = {
  blue: { dot: 'bg-accent-blue', line: 'bg-accent-blue/30', badge: 'bg-accent-blue/10 text-accent-blue border-accent-blue/20' },
  purple: { dot: 'bg-accent-purple', line: 'bg-accent-purple/30', badge: 'bg-accent-purple/10 text-accent-purple border-accent-purple/20' },
  cyan: { dot: 'bg-accent-cyan', line: 'bg-accent-cyan/30', badge: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20' },
  pink: { dot: 'bg-neon-pink', line: 'bg-neon-pink/30', badge: 'bg-neon-pink/10 text-neon-pink border-neon-pink/20' },
}

function StatCard({ label, value, delay = 0 }) {
  return (
    <MotionDiv
      variants={fadeInUp}
      transition={{ delay }}
      className="flex flex-col items-center justify-center rounded-2xl border border-border/60 bg-panel/80 p-6 text-center backdrop-blur"
    >
      <span className="text-3xl font-bold text-gradient-multi">{value}</span>
      <span className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
    </MotionDiv>
  )
}

function TimelineItem({ item, index, isLast }) {
  const c = colorMap[item.color] ?? colorMap.blue
  return (
    <div className="relative flex gap-5 timeline-item">
      {/* Line + dot */}
      <div className="flex flex-col items-center">
        <div className={cn('h-3 w-3 rounded-full ring-2 ring-background flex-shrink-0 mt-1', c.dot)} />
        {!isLast && <div className={cn('mt-1 w-0.5 flex-1 min-h-[3rem]', c.line)} />}
      </div>

      {/* Content */}
      <div className="pb-8">
        <span className={cn('inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold mb-2', c.badge)}>
          {item.year}
        </span>
        <h4 className="text-base font-semibold text-foreground">{item.title}</h4>
        <p className="text-xs text-muted-foreground mt-0.5 mb-2 font-medium">{item.place}</p>
        <p className="text-sm leading-7 text-muted-foreground">{item.description}</p>
      </div>
    </div>
  )
}

export default function AboutSection() {
  const timelineRef = useRef(null)

  useEffect(() => {
    if (!timelineRef.current) return

    const items = timelineRef.current.querySelectorAll('.timeline-item')
    if (!items.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
          },
        },
      )
    }, timelineRef)

    return () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <SectionShell
      id="about"
      eyebrow="About Me"
      title="Turning ideas into engaging digital experiences."
      description="Frontend engineer focused on motion design, 3D web, and clean UI systems."
    >
      {/* ── Main content grid ── */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)]">
        {/* Left: Bio */}
        <MotionDiv
          variants={slideInLeft}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-5 rounded-2xl border border-border/60 bg-panel/80 p-6 backdrop-blur xl:p-8"
        >
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 border border-border/50 flex items-center justify-center text-3xl select-none">
            👨‍💻
          </div>
          {aboutData.bio.map((para, i) => (
            <p key={i} className="text-base leading-8 text-muted-foreground">
              {para}
            </p>
          ))}


        </MotionDiv>

        {/* Right: Timeline */}
        <div
          ref={timelineRef}
          className="rounded-2xl border border-border/60 bg-panel/80 p-6 backdrop-blur xl:p-8"
        >
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Experience &amp; Education
          </h3>
          {aboutData.timeline.map((item, i) => (
            <TimelineItem
              key={item.year + item.title}
              item={item}
              index={i}
              isLast={i === aboutData.timeline.length - 1}
            />
          ))}
        </div>
      </div>

      {/* ── Stats row ── */}
      <MotionDiv
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4"
      >
        {aboutData.stats.map((s, i) => (
          <StatCard key={s.label} label={s.label} value={s.value} delay={i * 0.06} />
        ))}
      </MotionDiv>

      {/* ── Resume ── */}
      <MotionDiv
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-accent-blue/20 bg-accent-blue/5 p-6 sm:flex-row sm:justify-between backdrop-blur"
      >
        <div>
          <p className="text-sm font-semibold text-foreground">My Resume</p>
          <p className="mt-0.5 text-xs text-muted-foreground">B.Tech · Computer & Communication Engineering · Amrita Vishwa Vidhyapeetham</p>
        </div>
        <div className="flex shrink-0 gap-3">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-accent-blue/30 bg-panel/80 px-4 py-2 text-sm font-medium text-accent-blue transition hover:bg-accent-blue/10"
          >
            <Eye size={14} /> View
          </a>
          <a
            href="/resume.pdf"
            download="Dinesh_Karthik_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-accent-blue/30 bg-accent-blue/10 px-4 py-2 text-sm font-semibold text-accent-blue transition hover:bg-accent-blue/20"
          >
            <FileDown size={14} /> Download
          </a>
        </div>
      </MotionDiv>
    </SectionShell>
  )
}
