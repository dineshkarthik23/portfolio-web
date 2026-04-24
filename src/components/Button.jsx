import { motion } from 'framer-motion'

import { cn } from '@/utils/cn'

export default function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  const sizes = {
    sm: 'px-4 py-2 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2.5',
  }

  const variants = {
    primary:
      'bg-foreground text-background hover:-translate-y-0.5 hover:shadow-soft active:translate-y-0',
    outline:
      'border border-border/80 bg-background/70 text-foreground hover:border-accent/50 hover:text-accent hover:-translate-y-0.5',
    ghost:
      'text-foreground hover:bg-muted active:bg-muted/60',
    neon:
      'bg-gradient-to-r from-accent-blue to-accent-cyan text-background font-semibold shadow-glow-sm hover:shadow-glow-md hover:-translate-y-0.5 active:translate-y-0',
    'neon-purple':
      'bg-gradient-to-r from-accent-purple to-neon-pink text-white font-semibold shadow-glow-purple-sm hover:shadow-glow-purple-md hover:-translate-y-0.5',
  }

  const base =
    'inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 ease-spring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60 select-none'

  const classNames = cn(base, sizes[size], variants[variant], className)

  const MotionComponent = as === 'a' ? motion.a : motion.button

  return (
    <MotionComponent
      whileTap={{ scale: 0.97 }}
      className={classNames}
      {...props}
    >
      {children}
    </MotionComponent>
  )
}