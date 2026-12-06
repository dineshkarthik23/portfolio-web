import { motion } from 'framer-motion'
import { fadeInUp } from '@/utils/animations'

const MotionDiv = motion.div

export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <MotionDiv
      className="mb-10 space-y-3"
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex items-center gap-3">
        {index && (
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 500,
              color: 'var(--accent-clay)',
            }}
          >
            {index}
          </span>
        )}
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            fontWeight: 500,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--text-secondary)',
          }}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        style={{
          fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
          fontWeight: 600,
          letterSpacing: '-0.025em',
          lineHeight: 1.12,
          color: 'var(--text-primary)',
          margin: 0,
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          style={{
            maxWidth: '58ch',
            fontSize: '1rem',
            lineHeight: 1.65,
            color: 'var(--text-body-muted)',
            margin: 0,
          }}
        >
          {description}
        </p>
      )}
    </MotionDiv>
  )
}
