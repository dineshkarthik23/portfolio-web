import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Code2 } from 'lucide-react'

import ScrollProgress from '@/components/ScrollProgress'
import ThemeToggle from '@/components/ThemeToggle'
import { getLenisInstance } from '@/utils/lenis'

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Navbar({ navItems, theme, onToggleTheme, activeSection }) {
  const [isOpen,      setIsOpen]      = useState(false)
  const [isScrolled,  setIsScrolled]  = useState(false)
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
      lenis.scrollTo(target, { offset: -72, duration: 1.2 })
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
          transition: 'all 0.3s ease',
          background: isScrolled ? 'rgba(10,10,15,0.88)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
      >
        <nav style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.75rem 1.5rem',
          gap: '1rem',
        }}>
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontWeight: 800,
              fontSize: '1rem',
              color: '#e2e8f0',
              textDecoration: 'none',
              flexShrink: 0,
              cursor: 'none',
            }}
          >
            <span style={{
              display: 'inline-flex',
              width: 34, height: 34,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 10,
              background: 'rgba(0,245,255,0.1)',
              border: '1px solid rgba(0,245,255,0.25)',
              color: '#00f5ff',
            }}>
              <Code2 size={15} />
            </span>
            <span style={{
              background: 'linear-gradient(135deg,#00f5ff,#7c3aed)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              DK
            </span>
            <span style={{ color: 'rgba(100,116,139,0.6)', fontWeight: 400, fontSize: '0.85rem' }}>/ portfolio</span>
          </a>

          {/* Desktop nav — scrollable */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.15rem',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            flex: '1',
            justifyContent: 'center',
          }}
          className="hide-scrollbar md-flex"
          >
            {navItems.map((item) => {
              const isActive = resolvedActive === item.href.replace('#', '')
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  style={{
                    position: 'relative',
                    padding: '0.4rem 0.75rem',
                    borderRadius: 99,
                    fontSize: '15px',
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: '0.02em',
                    color: isActive ? '#e2e8f0' : '#64748b',
                    textDecoration: 'none',
                    cursor: 'none',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.2s',
                    flexShrink: 0,
                  }}
                  onMouseEnter={e => !isActive && (e.currentTarget.style.color = '#e2e8f0')}
                  onMouseLeave={e => !isActive && (e.currentTarget.style.color = '#64748b')}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 99,
                        background: 'rgba(255,255,255,0.07)',
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 38 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
                </a>
              )
            })}
          </div>

          {/* Right controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setIsOpen(o => !o)}
              style={{
                display: 'none',
                width: 38, height: 38,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.04)',
                color: '#e2e8f0',
                cursor: 'none',
              }}
              id="mobile-menu-btn"
            >
              {isOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{
                overflow: 'hidden',
                background: 'rgba(10,10,15,0.97)',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <div style={{ padding: '0.75rem 1.5rem 1rem', display:'flex', flexDirection:'column', gap:'0.25rem' }}>
                {navItems.map(item => {
                  const isActive = resolvedActive === item.href.replace('#', '')
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      style={{
                        padding: '0.65rem 1rem',
                        borderRadius: 10,
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        color: isActive ? '#00f5ff' : '#94a3b8',
                        background: isActive ? 'rgba(0,245,255,0.08)' : 'transparent',
                        border: isActive ? '1px solid rgba(0,245,255,0.15)' : '1px solid transparent',
                        textDecoration: 'none',
                        cursor: 'none',
                        transition: 'all 0.15s',
                      }}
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

      {/* Responsive + scrollbar hide */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display:none; }
        @media(max-width:768px){
          .md-flex { display:none !important; }
          #mobile-menu-btn { display:inline-flex !important; }
        }
        @media(max-width:768px){
          .nav-link-item { font-size:14px !important; }
        }
      `}</style>
    </>
  )
}
