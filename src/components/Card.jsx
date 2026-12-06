import { cn } from '@/utils/cn'

export default function Card({ className, children, ...props }) {
  return (
    <article
      className={cn(
        'rounded-lg border border-hairline bg-paper p-6 shadow-subtle',
        className,
      )}
      {...props}
    >
      {children}
    </article>
  )
}
