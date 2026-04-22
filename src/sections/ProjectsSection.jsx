import ProjectCard from '@/components/ProjectCard'
import SectionShell from '@/components/SectionShell'
import { projectPlaceholders } from '@/utils/siteConfig'

export default function ProjectsSection() {
  return (
    <SectionShell
      id="projects"
      eyebrow="Projects"
      title="Project cards are in place and ready for real case studies."
      description="The layout already supports featured work, experiments, and future 3D pieces, while keeping the first scaffold easy to expand."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {projectPlaceholders.map((project, index) => (
          <div key={project.title} data-reveal>
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </SectionShell>
  )
}
