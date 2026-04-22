import SectionShell from '@/components/SectionShell'
import { skillGroups } from '@/utils/siteConfig'

export default function SkillsSection() {
  return (
    <SectionShell
      id="skills"
      eyebrow="Skills"
      title="Stack placeholders grouped around the tools you chose."
      description="This section is already organized for future refinement into skill clusters, service areas, or workflow highlights."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-[1.5rem] border border-border/70 bg-background/75 p-5"
          >
            <h3 className="text-lg font-semibold text-foreground">
              {group.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-panel px-3 py-2 text-sm text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}
