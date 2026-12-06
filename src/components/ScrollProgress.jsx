import { useSpring, useScroll, motion } from 'framer-motion'

const MotionDiv = motion.div

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <MotionDiv
      style={{
        scaleX,
        transformOrigin: 'left',
        backgroundColor: 'var(--accent-sage)',
      }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2px]"
      aria-hidden="true"
    />
  )
}
