import { motion } from 'framer-motion'

import { fadeInUp } from '@/utils/animations'

const MotionDiv = motion.div

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <MotionDiv
      className="mb-8 space-y-3"
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
    >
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
    </MotionDiv>
  )
}