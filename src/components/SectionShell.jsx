import { motion } from 'framer-motion'

import { cn } from '@/utils/cn'
import { fadeInUp } from '@/utils/animations'

const MotionSection = motion.section

export default function SectionShell({
  id,
  eyebrow,
  title,
  description,
  className,
  children,
}) {
  return (
    <MotionSection
      id={id}
      className={cn(
        'scroll-mt-28 rounded-[2rem] border border-border/70 bg-panel/75 p-6 shadow-soft backdrop-blur xl:p-8',
        className,
      )}
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="mb-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          {eyebrow}
        </p>
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>
      </div>
      {children}
    </MotionSection>
  )
}
