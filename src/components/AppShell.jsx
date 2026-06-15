import { Component, useMemo } from 'react'
import Navbar from '@/components/Navbar'
import CustomCursor from '@/components/CustomCursor'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { useFadeUpObserver } from '@/hooks/useFadeUpObserver'
import { navItems } from '@/utils/siteConfig'

// ── Section imports ───────────────────────────────────────────────
import HeroSection           from '@/sections/HeroSection'
import AboutSection          from '@/sections/AboutSection'
import TechStackSection      from '@/sections/TechStackSection'
import SkillsSection         from '@/sections/SkillsSection'
import ProjectsSection       from '@/sections/ProjectsSection'
import CertificationsSection from '@/sections/CertificationsSection'
import GitHubSection         from '@/sections/GitHubSection'
import ContactSection        from '@/sections/ContactSection'

// ── Per-section error boundary ────────────────────────────────────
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
        <div style={{
          minHeight: 160,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          borderRadius: 20,
          border: '1px solid rgba(255,107,107,0.2)',
          background: 'rgba(255,107,107,0.05)',
          padding: '2rem',
          margin: '1rem 0',
        }}>
          <span style={{ color: '#ff6b6b', fontSize: '0.9rem' }}>⚠ Section failed to load.</span>
          <code style={{ fontSize: '0.75rem', color: '#64748b', maxWidth: 600, textAlign: 'center' }}>
            {this.state.message}
          </code>
        </div>
      )
    }
    return this.props.children
  }
}

export default function AppShell({ theme, onToggleTheme }) {
  useSmoothScroll()
  useFadeUpObserver()

  const sectionIds = useMemo(
    () => navItems.map(item => item.href.replace('#', '')),
    [],
  )
  const activeSection = useActiveSection(sectionIds)

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      color: 'var(--text)',
      overflowX: 'clip',
    }}>
      {/* Custom cursor */}
      <CustomCursor />

      {/* Fixed ambient blobs */}
      <div style={{ pointerEvents:'none', position:'fixed', inset:0, zIndex:0, overflow:'hidden' }} aria-hidden="true">
        <div style={{ position:'absolute', left:'-10%', top:'-5%', width:500, height:500, borderRadius:'50%', background:'rgba(0,245,255,0.04)', filter:'blur(120px)' }} />
        <div style={{ position:'absolute', right:'-8%', top:'15%', width:400, height:400, borderRadius:'50%', background:'rgba(124,58,237,0.04)', filter:'blur(100px)' }} />
        <div style={{ position:'absolute', bottom:'-5%', left:'30%', width:400, height:400, borderRadius:'50%', background:'rgba(0,255,136,0.03)', filter:'blur(100px)' }} />
      </div>

      {/* Navbar */}
      <Navbar
        navItems={navItems}
        theme={theme}
        onToggleTheme={onToggleTheme}
        activeSection={activeSection}
      />

      {/* Main content */}
      <main style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: 1100,
        margin: '0 auto',
        padding: '1.5rem 1.5rem 5rem',
      }}>
        <SectionErrorBoundary><HeroSection /></SectionErrorBoundary>
        <SectionErrorBoundary><AboutSection /></SectionErrorBoundary>
        <SectionErrorBoundary><TechStackSection /></SectionErrorBoundary>
        <SectionErrorBoundary><SkillsSection /></SectionErrorBoundary>
        <SectionErrorBoundary><ProjectsSection /></SectionErrorBoundary>
        <SectionErrorBoundary><CertificationsSection /></SectionErrorBoundary>
        <SectionErrorBoundary><GitHubSection /></SectionErrorBoundary>
        <SectionErrorBoundary><ContactSection /></SectionErrorBoundary>
      </main>

      {/* Footer */}
      <footer style={{
        position: 'relative', zIndex: 1,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '2rem',
        textAlign: 'center',
      }}>
        <p style={{ fontSize:'0.72rem', color:'rgba(100,116,139,0.5)', textTransform:'uppercase', letterSpacing:'0.25em', margin:0 }}>
          Designed & built by Dinesh Karthik · {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  )
}
