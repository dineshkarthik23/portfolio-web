import { useMemo } from 'react'

import Navbar from '@/components/Navbar'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import AboutSection from '@/sections/AboutSection'
import ContactSection from '@/sections/ContactSection'
import HeroSection from '@/sections/HeroSection'
import ProjectsSection from '@/sections/ProjectsSection'
import SkillsSection from '@/sections/SkillsSection'
import { navItems } from '@/utils/siteConfig'

export default function AppShell({ theme, onToggleTheme }) {
  useSmoothScroll()
  const sectionIds = useMemo(
    () => navItems.map((item) => item.href.replace('#', '')),
    [],
  )
  const activeSection = useActiveSection(sectionIds)

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-neon-cyan/20 blur-3xl" />
        <div className="absolute right-0 top-48 h-80 w-80 rounded-full bg-neon-pink/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-neon-lime/10 blur-3xl" />
        <div className="absolute inset-0 bg-grid bg-[size:80px_80px] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      <Navbar
        navItems={navItems}
        theme={theme}
        onToggleTheme={onToggleTheme}
        activeSection={activeSection}
      />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </div>
  )
}
