import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Code2 } from 'lucide-react'

import ScrollProgress from '@/components/ScrollProgress'
import ThemeToggle from '@/components/ThemeToggle'
import { cn } from '@/utils/cn'
import { getLenisInstance } from '@/utils/lenis'

export default function Navbar({ navItems, theme, onToggleTheme, activeSection }) {
  const [isOpen, setIsOpen]           = useState(false)
  const [isScrolled, setIsScrolled]   = useState(false)
  const [pendingSection, setPendingSection] = useState(null)
  const pendingResetRef = useRef(null)

  const resolvedActive = pendingSection ?? activeSection

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => () => {
    if (pendingResetRef.current) clearTimeout(pendingResetRef.current)
  }, [])

  function handleNavClick(event, href) {
    event.preventDefault()
    const id     = href.replace('#', '')
    const target = document.getElementById(id)
    const lenis  = getLenisInstance()

    if (!target) return

    setPendingSection(id)
    if (pendingResetRef.current) clearTimeout(pendingResetRef.current)
    pendingResetRef.current = setTimeout(() => setPendingSection(null), 800)

    if (lenis) {
      lenis.scrollTo(target, { offset: -88, duration: 1.2 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    window.history.replaceState(null, '', href)
    setIsOpen(false)
  }

  return (
    <>
      <ScrollProgress />

      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-300',
          isScrolled
            ? 'border-b border-border/60 bg-background/80 backdrop-blur-xl shadow-soft'
            : 'bg-transparent',
        )}
      >
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="group inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-foreground"
          >
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-accent-blue/30 bg-accent-blue/10 text-accent-blue shadow-glow-sm transition group-hover:shadow-glow-md">
              <Code2 size={16} />
            </span>
            <span className="text-gradient-cyan hidden sm:inline">Dheen</span>
            <span className="text-muted-foreground hidden sm:inline">/</span>
            <span className="hidden text-sm font-normal text-muted-foreground sm:inline">portfolio</span>
          </a>


          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = resolvedActive === item.href.replace('#', '')
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-base font-medium transition-all duration-200',
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-muted border border-border/60"
                      transition={{ type: 'spring', stiffness: 380, damping: 38 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-background/80 text-foreground transition hover:border-accent/50 hover:text-accent md:hidden"
              onClick={() => setIsOpen((o) => !o)}
            >
              {isOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
                {navItems.map((item) => {
                  const isActive = resolvedActive === item.href.replace('#', '')
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={cn(
                        'rounded-xl px-4 py-3 text-base font-medium transition',
                        isActive
                          ? 'bg-accent-blue/10 text-accent-blue border border-accent-blue/20'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                      )}
                    >
                      {item.label}
                    </a>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
