import { useEffect, useRef, useState } from 'react'
import { Menu, Sparkles, X } from 'lucide-react'

import ThemeToggle from '@/components/ThemeToggle'
import { cn } from '@/utils/cn'
import { getLenisInstance } from '@/utils/lenis'

export default function Navbar({
  navItems,
  theme,
  onToggleTheme,
  activeSection,
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [pendingSection, setPendingSection] = useState(null)
  const pendingResetRef = useRef(null)

  const resolvedActiveSection = pendingSection ?? activeSection

  const linkClasses =
    'relative pb-1 text-lg font-bold text-muted-foreground transition hover:text-foreground'

  function handleClose() {
    setIsOpen(false)
  }

  useEffect(() => {
    return () => {
      if (pendingResetRef.current) {
        window.clearTimeout(pendingResetRef.current)
      }
    }
  }, [])

  function handleNavClick(event, href) {
    event.preventDefault()
    const targetId = href.replace('#', '')
    const target = document.getElementById(targetId)
    const lenis = getLenisInstance()

    if (!target) {
      return
    }

    setPendingSection(targetId)
    if (pendingResetRef.current) {
      window.clearTimeout(pendingResetRef.current)
    }
    pendingResetRef.current = window.setTimeout(() => {
      setPendingSection(null)
    }, 700)

    if (lenis) {
      lenis.scrollTo(target, { offset: -88 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    window.history.replaceState(null, '', href)
    handleClose()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="inline-flex items-center gap-2 text-base font-bold uppercase tracking-[0.24em] text-foreground"
          onClick={(event) => handleNavClick(event, '#hero')}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent shadow-neon">
            <Sparkles size={16} />
          </span>
          Portfolio
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                linkClasses,
                resolvedActiveSection === item.href.replace('#', '') &&
                  'text-foreground after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-accent',
              )}
              onClick={(event) => handleNavClick(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/80 text-foreground transition hover:border-accent/50 hover:text-accent md:hidden"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          'overflow-hidden border-t border-border/60 bg-background/95 transition-[max-height,opacity] duration-300 md:hidden',
          isOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-4 sm:px-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                'rounded-2xl border border-transparent px-4 py-3 text-muted-foreground transition hover:border-border hover:bg-panel hover:text-foreground',
                'text-lg font-bold',
                resolvedActiveSection === item.href.replace('#', '') &&
                  'border-accent/30 bg-accent/10 text-foreground',
              )}
              onClick={(event) => handleNavClick(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
