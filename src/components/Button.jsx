import { motion } from 'framer-motion'

import { cn } from '@/utils/cn'

const MotionButton = motion.button
const MotionAnchor = motion.a

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60'

const variants = {
  primary:
    'bg-foreground text-background hover:-translate-y-0.5 hover:shadow-soft',
  outline:
    'border border-border/80 bg-background/70 text-foreground hover:border-accent/50 hover:text-accent',
  ghost: 'text-foreground hover:bg-muted',
}

export default function Button({
  as = 'button',
  variant = 'primary',
  className,
  children,
  ...props
}) {
  const classNames = cn(baseStyles, variants[variant], className)

  if (as === 'a') {
    return (
      <MotionAnchor
        whileTap={{ scale: 0.98 }}
        className={classNames}
        {...props}
      >
        {children}
      </MotionAnchor>
    )
  }

  return (
    <MotionButton
      whileTap={{ scale: 0.98 }}
      className={classNames}
      {...props}
    >
      {children}
    </MotionButton>
  )
}