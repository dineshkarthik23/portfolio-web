import { Component, useMemo } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from '@/components/Navbar'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { useFadeUpObserver } from '@/hooks/useFadeUpObserver'
import { useTheme } from '@/hooks/useTheme'
import { navItems } from '@/utils/siteConfig'
import { getLenisInstance } from '@/utils/lenis'

import HeroSection from '@/sections/HeroSection'
import AboutSection from '@/sections/AboutSection'
import ProjectsSection from '@/sections/ProjectsSection'
import SkillsSection from '@/sections/SkillsSection'
import CredentialsSection from '@/sections/CredentialsSection'
import ContactSection from '@/sections/ContactSection'

class SectionErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message ?? String(error) }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: 140,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            borderRadius: 8,
            border: '1px solid var(--border-hairline)',
            backgroundColor: 'var(--danger-soft)',
            padding: '2rem',
            margin: '1.5rem 0',
          }}
        >
          <span style={{ color: 'var(--danger)', fontSize: '0.9rem', fontWeight: 600 }}>
            Section failed to load.
          </span>
          <code style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', maxWidth: 600, textAlign: 'center' }}>
            {this.state.message}
          </code>
        </div>
      )
    }
    return this.props.children
  }
}

export default function AppShell() {
  useSmoothScroll()
  useFadeUpObserver()
  const { theme, toggleTheme } = useTheme()

  const sectionIds = useMemo(
    () => navItems.map((item) => item.href.replace('#', '')),
    [],
  )
  const activeSection = useActiveSection(sectionIds)

  const handleBackToTop = (e) => {
    e.preventDefault()
    const target = document.getElementById('hero')
    const lenis = getLenisInstance()
    if (lenis && target) {
      lenis.scrollTo(target, { offset: -76, duration: 1.0 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        overflowX: 'clip',
      }}
    >
      <Navbar
        navItems={navItems}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main
        style={{
          position: 'relative',
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '0 1.5rem',
        }}
      >
        <SectionErrorBoundary><HeroSection /></SectionErrorBoundary>
        <SectionErrorBoundary><AboutSection /></SectionErrorBoundary>
        <SectionErrorBoundary><ProjectsSection /></SectionErrorBoundary>
        <SectionErrorBoundary><SkillsSection /></SectionErrorBoundary>
        <SectionErrorBoundary><CredentialsSection /></SectionErrorBoundary>
        <SectionErrorBoundary><ContactSection /></SectionErrorBoundary>
      </main>

      <footer
        style={{
          borderTop: '1px solid var(--border-hairline)',
          backgroundColor: 'var(--bg-primary)',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '2rem 1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              letterSpacing: '0.04em',
            }}
          >
            © {new Date().getFullYear()} Dinesh Karthik V · Built with React &amp; Vite
          </p>

          <a
            href="#hero"
            onClick={handleBackToTop}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </footer>
    </div>
  )
}
