import { motion } from 'framer-motion'
import SectionHeading from '@/components/SectionHeading'
import { cn } from '@/utils/cn'
import { fadeInUp } from '@/utils/animations'

const MotionSection = motion.section

export default function SectionShell({
  id,
  index,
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
        'scroll-mt-24 border-t border-hairline py-16 md:py-24',
        className,
      )}
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.12 }}
    >
      <SectionHeading index={index} eyebrow={eyebrow} title={title} description={description} />
      {children}
    </MotionSection>
  )
}
