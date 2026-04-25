import { lazy, Suspense, useMemo, Component } from 'react'

import Navbar from '@/components/Navbar'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
// Direct imports for all five sections — no lazy() swallowing errors silently
import HeroSection     from '@/sections/HeroSection'
import AboutSection    from '@/sections/AboutSection'
import SkillsSection   from '@/sections/SkillsSection'
import ProjectsSection from '@/sections/ProjectsSection'
import ContactSection  from '@/sections/ContactSection'
import { navItems } from '@/utils/siteConfig'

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
        <div className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-[2rem] border border-border/40 bg-panel/40 p-4 text-sm text-muted-foreground">
          <span>⚠ Section failed to load.</span>
          <code className="max-w-full overflow-auto text-xs text-neon-pink/70">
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

  const sectionIds = useMemo(
    () => navItems.map((item) => item.href.replace('#', '')),
    [],
  )
  const activeSection = useActiveSection(sectionIds)

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      {/* Fixed ambient blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute left-[-10%] top-[-5%] h-[500px] w-[500px] rounded-full bg-accent-blue/8 blur-[120px]" />
        <div className="absolute right-[-8%] top-[15%] h-[400px] w-[400px] rounded-full bg-accent-purple/8 blur-[100px]" />
        <div className="absolute bottom-[-5%] left-[30%] h-[400px] w-[400px] rounded-full bg-neon-lime/5 blur-[100px]" />
        <div className="absolute inset-0 bg-grid bg-[size:72px_72px] opacity-30 [mask-image:linear-gradient(to_bottom,transparent,white_8%,white_92%,transparent)]" />
      </div>

      <Navbar
        navItems={navItems}
        theme={theme}
        onToggleTheme={onToggleTheme}
        activeSection={activeSection}
      />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <SectionErrorBoundary><HeroSection /></SectionErrorBoundary>
        <SectionErrorBoundary><AboutSection /></SectionErrorBoundary>
        <SectionErrorBoundary><SkillsSection /></SectionErrorBoundary>
        <SectionErrorBoundary><ProjectsSection /></SectionErrorBoundary>
        <SectionErrorBoundary><ContactSection /></SectionErrorBoundary>
      </main>

      <footer className="border-t border-border/40 py-8 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground/50">
          Designed &amp; built by Dinesh Karthik · {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  )
}
