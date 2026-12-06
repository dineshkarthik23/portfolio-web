import { ExternalLink, Download } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { cn } from '@/utils/cn'

export default function ProjectCard({ project, index, featured = false }) {
  if (!project) return null
  const downloadFileName = project.downloadUrl?.split('/').pop()

  return (
    <article
      className={cn(
        'flex flex-col rounded-lg border border-hairline bg-paper p-6 shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-card',
        featured ? 'min-h-72' : 'min-h-64',
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="font-mono text-xs font-medium text-muted">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-2">
          {project.year && (
            <span className="font-mono text-xs text-muted">{project.year}</span>
          )}
          {project.featured && (
            <span className="rounded bg-[var(--accent-clay-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-clay-deep)]">
              Featured
            </span>
          )}
        </div>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug text-graphite">
        {project.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-body-muted)]">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded border border-hairline bg-sand px-2.5 py-0.5 font-mono text-xs text-graphite"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-hairline pt-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-ivory px-3 py-1.5 text-xs font-medium text-graphite transition hover:bg-sand"
          >
            <FaGithub size={12} /> Code
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-[var(--accent-sage-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-sage-deep)] transition hover:bg-sand"
          >
            <ExternalLink size={12} /> Live Demo
          </a>
        )}
        {project.downloadUrl && (
          <a
            href={project.downloadUrl}
            download={downloadFileName}
            className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-[var(--accent-sage-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-sage-deep)] transition hover:bg-sand"
          >
            <Download size={12} /> Download APK
          </a>
        )}
      </div>
    </article>
  )
}
