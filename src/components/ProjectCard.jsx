import { ArrowUpRight } from 'lucide-react'

import Button from '@/components/Button'
import Card from '@/components/Card'

export default function ProjectCard({ project, index }) {
  return (
    <Card className="group flex min-h-72 flex-col justify-between transition hover:-translate-y-1 hover:border-accent/40">
      <div>
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-panel text-sm font-semibold text-foreground">
          0{index + 1}
        </div>
        <h3 className="mt-6 text-lg font-semibold text-foreground">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {project.description}
        </p>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-panel px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <Button
          as="a"
          href={project.cta}
          variant="outline"
          className="w-full justify-center"
        >
          View case study
          <ArrowUpRight size={15} />
        </Button>
      </div>
    </Card>
  )
}