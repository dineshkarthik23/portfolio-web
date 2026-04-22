import { cn } from '@/utils/cn'

export default function Card({ className, children, ...props }) {
  return (
    <article
      className={cn(
        'rounded-[1.5rem] border border-border/70 bg-background/75 p-5 shadow-soft backdrop-blur',
        className,
      )}
      {...props}
    >
      {children}
    </article>
  )
}