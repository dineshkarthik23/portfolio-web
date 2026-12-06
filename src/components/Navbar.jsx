import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react'

import ScrollProgress from '@/components/ScrollProgress'
import { getLenisInstance } from '@/utils/lenis'

const MotionSpan = motion.span
const MotionDiv = motion.div

export default function Navbar({ navItems, activeSection, theme = 'light', onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [pendingSection, setPendingSection] = useState(null)
  const pendingResetRef = useRef(null)

  const resolvedActive = pendingSection ?? activeSection

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => () => {
    if (pendingResetRef.current) clearTimeout(pendingResetRef.current)
  }, [])

  function handleNavClick(event, href) {
    event.preventDefault()
    const id = href.replace('#', '')
    const target = document.getElementById(id)
    const lenis = getLenisInstance()

    if (!target) return

    setPendingSection(id)
    if (pendingResetRef.current) clearTimeout(pendingResetRef.current)
    pendingResetRef.current = setTimeout(() => setPendingSection(null), 800)

    if (lenis) {
      lenis.scrollTo(target, { offset: -76, duration: 1.1 })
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
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backgroundColor: 'var(--bg-primary)',
          borderBottom: isScrolled
            ? '1px solid var(--border-hairline)'
            : '1px solid transparent',
          transition: 'border-color 0.25s ease',
        }}
      >
        <nav
          aria-label="Primary"
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.95rem 1.5rem',
            gap: '1.5rem',
          }}
        >
          {/* Editorial Brand Mark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.7rem',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 32,
                height: 32,
                borderRadius: 6,
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-strong)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                color: 'var(--text-primary)',
              }}
            >
              DK
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: -3,
                  right: -3,
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-sage)',
                  border: '1.5px solid var(--bg-primary)',
                }}
              />
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
              <span
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  letterSpacing: '-0.015em',
                  color: 'var(--text-primary)',
                }}
              >
                Dinesh Karthik
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--text-secondary)',
                  letterSpacing: '0.04em',
                }}
              >
                Portfolio
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const isActive = resolvedActive === item.href.replace('#', '')
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  style={{
                    position: 'relative',
                    padding: '0.45rem 0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    transition: 'color 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'var(--text-primary)'
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)'
                  }}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <MotionSpan
                      layoutId="nav-underline"
                      style={{
                        position: 'absolute',
                        left: '0.75rem',
                        right: '0.75rem',
                        bottom: 2,
                        height: 2,
                        borderRadius: 1,
                        backgroundColor: 'var(--accent-sage)',
                      }}
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </a>
              )
            })}
          </div>

          {/* Right Controls: Resume link (desktop) + Theme switch + Mobile toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexShrink: 0 }}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-1.5"
              style={{
                padding: '0.45rem 0.9rem',
                borderRadius: 6,
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                fontSize: '0.8125rem',
                fontWeight: 500,
                transition: 'border-color 0.2s ease, background-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-sage)'
                e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-strong)'
                e.currentTarget.style.backgroundColor = 'var(--bg-elevated)'
              }}
            >
              Resume <ArrowUpRight size={13} style={{ color: 'var(--accent-sage)' }} />
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 36,
                height: 36,
                borderRadius: 6,
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                transition: 'border-color 0.2s ease, background-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-sage)'
                e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-strong)'
                e.currentTarget.style.backgroundColor = 'var(--bg-elevated)'
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <MotionSpan
                  key={theme}
                  initial={{ opacity: 0, rotate: -24, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 24, scale: 0.8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  {theme === 'dark' ? (
                    <Sun size={15} style={{ color: 'var(--accent-clay)' }} />
                  ) : (
                    <Moon size={15} style={{ color: 'var(--text-primary)' }} />
                  )}
                </MotionSpan>
              </AnimatePresence>
            </button>

            <button
              type="button"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((o) => !o)}
              className="inline-flex md:hidden items-center justify-center"
              style={{
                width: 36,
                height: 36,
                borderRadius: 6,
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
            >
              {isOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <MotionDiv
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{
                overflow: 'hidden',
                backgroundColor: 'var(--bg-secondary)',
                borderTop: '1px solid var(--border-hairline)',
                borderBottom: '1px solid var(--border-hairline)',
              }}
            >
              <div
                style={{
                  padding: '0.85rem 1.5rem 1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.25rem',
                }}
              >
                {navItems.map((item, idx) => {
                  const isActive = resolvedActive === item.href.replace('#', '')
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.7rem 0.85rem',
                        borderRadius: 6,
                        fontSize: '0.9375rem',
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? 'var(--text-primary)' : 'var(--text-body-muted)',
                        backgroundColor: isActive ? 'var(--bg-primary)' : 'transparent',
                        borderLeft: isActive
                          ? '2px solid var(--accent-sage)'
                          : '2px solid transparent',
                      }}
                    >
                      <span>{item.label}</span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </a>
                  )
                })}
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    marginTop: '0.5rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    padding: '0.65rem 1rem',
                    borderRadius: 6,
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-primary)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                  }}
                >
                  View Resume <ArrowUpRight size={14} />
                </a>
              </div>
            </MotionDiv>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
