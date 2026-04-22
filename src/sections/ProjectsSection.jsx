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
          <article
            key={project.title}
            className="group flex min-h-64 flex-col rounded-[1.5rem] border border-border/70 bg-background/80 p-5 transition hover:-translate-y-1 hover:border-accent/30"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-panel text-sm font-semibold text-foreground">
              0{index + 1}
            </div>
            <div className="mt-8 flex flex-1 flex-col justify-between gap-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {project.description}
                </p>
              </div>
              <p className="text-xs uppercase tracking-[0.24em] text-accent">
                Placeholder content
              </p>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  )
}
