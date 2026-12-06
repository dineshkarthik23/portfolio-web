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
    sm: 'px-3.5 py-2 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2',
  }

  const variants = {
    primary:
      'bg-graphite text-ivory hover:bg-sage active:translate-y-0',
    outline:
      'border border-[var(--border-strong)] bg-paper text-graphite hover:border-sage hover:bg-sand',
    ghost:
      'text-graphite hover:bg-sand',
    sage:
      'bg-sage text-ivory hover:bg-[var(--accent-sage-deep)]',
  }

  const base =
    'inline-flex items-center justify-center rounded-md font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage disabled:pointer-events-none disabled:opacity-60 select-none'

  const classNames = cn(base, sizes[size], variants[variant] ?? variants.primary, className)
  const MotionComponent = as === 'a' ? motion.a : motion.button

  return (
    <MotionComponent
      whileTap={{ scale: 0.98 }}
      className={classNames}
      {...props}
    >
      {children}
    </MotionComponent>
  )
}
