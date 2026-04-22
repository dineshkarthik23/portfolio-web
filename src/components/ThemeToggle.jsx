import { MoonStar, SunMedium } from 'lucide-react'

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/80 text-foreground transition hover:border-accent/50 hover:text-accent backdrop-blur"
    >
      {isDark ? <SunMedium size={18} /> : <MoonStar size={18} />}
    </button>
  )
}
