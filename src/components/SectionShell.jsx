import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

import SectionHeading from '@/components/SectionHeading'
import { cn } from '@/utils/cn'
import { fadeInUp } from '@/utils/animations'
import { gsap, ScrollTrigger } from '@/utils/gsap'

const MotionSection = motion.section

export default function SectionShell({
  id,
  eyebrow,
  title,
  description,
  className,
  children,
}) {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      const revealItems = sectionRef.current.querySelectorAll('[data-reveal]')
      if (!revealItems.length) return

      gsap.fromTo(
        revealItems,
        { opacity: 0, y: 24, scale: 0.98 },
        {
          opacity:  1,
          y:        0,
          scale:    1,
          duration: 0.65,
          ease:     'power3.out',
          stagger:  0.09,
          scrollTrigger: {
            trigger: sectionRef.current,
            start:   'top 78%',
          },
        },
      )
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <MotionSection
      ref={sectionRef}
      id={id}
      className={cn(
        'scroll-mt-28 rounded-[2rem] border border-border/60 bg-panel/75 p-6 backdrop-blur shadow-soft xl:p-8',
        className,
      )}
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.15 }}
    >
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      {children}
    </MotionSection>
  )
}
