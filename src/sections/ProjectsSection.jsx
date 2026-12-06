import { useState, useEffect, useCallback } from 'react'
import { ExternalLink, Download, X, ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { projects } from '@/utils/siteConfig'

/* ── Case Study Modal ────────────────────────────────────────────── */
function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  const cs = project.caseStudy
  const sections = [
    { label: '01 / Problem', text: cs.problem, bar: 'var(--accent-clay)' },
    { label: '02 / Solution', text: cs.solution, bar: 'var(--accent-sage)' },
    { label: '03 / Outcome', text: cs.outcome, bar: 'var(--text-primary)' },
  ]

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1000,
          backgroundColor: 'var(--modal-backdrop)',
        }}
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        className="case-study-dialog"
        style={{
          position: 'fixed',
          zIndex: 1001,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(680px, calc(100vw - 2rem))',
          maxHeight: 'calc(100vh - 3rem)',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-strong)',
          borderRadius: 10,
          boxShadow: 'var(--shadow-modal)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            padding: '1.35rem 1.5rem',
            backgroundColor: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-hairline)',
            flexShrink: 0,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                fontWeight: 500,
                color: 'var(--accent-clay-deep)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '0.35rem',
              }}
            >
              Case Study · {project.year}
            </div>
            <h3
              style={{
                margin: 0,
                fontSize: '1.2rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                lineHeight: 1.3,
                letterSpacing: '-0.015em',
              }}
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            style={{
              flexShrink: 0,
              marginLeft: '1rem',
              width: 34,
              height: 34,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
              borderRadius: 6,
              color: 'var(--text-primary)',
              cursor: 'pointer',
              transition: 'background-color 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-primary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-elevated)'
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable body */}
        <div
          style={{
            overflowY: 'auto',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.35rem',
            flex: 1,
          }}
        >
          {sections.map(({ label, text, bar }) => (
            <div
              key={label}
              style={{
                borderLeft: `2px solid ${bar}`,
                paddingLeft: '1rem',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.35rem',
                }}
              >
                {label}
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.9375rem',
                  lineHeight: 1.7,
                  color: 'var(--text-primary)',
                }}
              >
                {text}
              </p>
            </div>
          ))}

          {/* Tags inside modal */}
          <div
            style={{
              paddingTop: '1rem',
              borderTop: '1px solid var(--border-hairline)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.4rem',
            }}
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '0.2rem 0.55rem',
                  borderRadius: 4,
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-hairline)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-body-muted)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .case-study-dialog {
            top: 0 !important;
            left: 0 !important;
            transform: none !important;
            width: 100vw !important;
            height: 100vh !important;
            max-height: 100vh !important;
            border-radius: 0 !important;
            border: none !important;
          }
        }
      `}</style>
    </>
  )
}

/* ── Project Card ────────────────────────────────────────────────── */
function ProjectCard({ project, index, onOpenCase }) {
  const downloadFileName = project.downloadUrl?.split('/').pop()
  const indexLabel = String(index + 1).padStart(2, '0')

  return (
    <article
      className="fade-up"
      style={{
        animationDelay: `${index * 0.06}s`,
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-hairline)',
        borderRadius: 10,
        padding: '1.65rem',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        boxShadow: 'var(--shadow-subtle)',
        transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.borderColor = 'var(--border-strong)'
        e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = ''
        e.currentTarget.style.borderColor = 'var(--border-hairline)'
        e.currentTarget.style.boxShadow = 'var(--shadow-subtle)'
      }}
    >
      {/* Metadata Header Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          paddingBottom: '0.85rem',
          borderBottom: '1px solid var(--border-hairline)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 600,
              color: project.featured ? 'var(--accent-sage-deep)' : 'var(--text-secondary)',
            }}
          >
            {indexLabel}
          </span>
          <span style={{ color: 'var(--border-strong)' }}>/</span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--text-secondary)',
            }}
          >
            {project.year}
          </span>
        </div>

        {project.featured && (
          <span
            style={{
              padding: '0.18rem 0.55rem',
              borderRadius: 4,
              backgroundColor: 'var(--accent-clay-soft)',
              border: '1px solid var(--border-hairline)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              fontWeight: 500,
              color: 'var(--accent-clay-deep)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            Featured
          </span>
        )}
      </div>

      {/* Title & Description */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <h3
          style={{
            margin: 0,
            fontSize: '1.125rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.35,
            letterSpacing: '-0.015em',
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            margin: 0,
            fontSize: '0.9125rem',
            lineHeight: 1.65,
            color: 'var(--text-body-muted)',
          }}
        >
          {project.description}
        </p>
      </div>

      {/* Technology Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            style={{
              padding: '0.2rem 0.55rem',
              borderRadius: 4,
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-hairline)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              fontWeight: 400,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.5rem',
          paddingTop: '0.85rem',
          borderTop: '1px solid var(--border-hairline)',
        }}
      >
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.4rem 0.75rem',
              borderRadius: 6,
              border: '1px solid var(--border-strong)',
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              fontSize: '0.78rem',
              fontWeight: 500,
              transition: 'background-color 0.2s ease, border-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-primary)'
            }}
          >
            <FaGithub size={13} /> GitHub
          </a>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.4rem 0.75rem',
              borderRadius: 6,
              backgroundColor: 'var(--accent-sage-soft)',
              border: '1px solid var(--border-hairline)',
              color: 'var(--accent-sage-deep)',
              fontSize: '0.78rem',
              fontWeight: 600,
              transition: 'background-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--accent-sage-soft)'
            }}
          >
            <ExternalLink size={12} /> Live Demo
          </a>
        )}

        {project.downloadUrl && (
          <a
            href={project.downloadUrl}
            download={downloadFileName}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.4rem 0.75rem',
              borderRadius: 6,
              backgroundColor: 'var(--accent-sage-soft)',
              border: '1px solid var(--border-hairline)',
              color: 'var(--accent-sage-deep)',
              fontSize: '0.78rem',
              fontWeight: 600,
              transition: 'background-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--accent-sage-soft)'
            }}
          >
            <Download size={12} /> Download APK
          </a>
        )}

        {project.caseStudy && (
          <button
            type="button"
            onClick={() => onOpenCase(project)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              padding: '0.4rem 0.75rem',
              borderRadius: 6,
              border: '1px solid transparent',
              backgroundColor: 'transparent',
              color: 'var(--text-primary)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              marginLeft: 'auto',
              transition: 'background-color 0.2s ease, color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
              e.currentTarget.style.color = 'var(--accent-sage-deep)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = 'var(--text-primary)'
            }}
          >
            Case Study <ArrowUpRight size={13} />
          </button>
        )}
      </div>
    </article>
  )
}

/* ── Section ─────────────────────────────────────────────────────── */
export default function ProjectsSection() {
  const [activeCase, setActiveCase] = useState(null)
  const closeCase = useCallback(() => setActiveCase(null), [])

  const activeProject = activeCase ? projects.find((p) => p.id === activeCase) : null

  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-hairline py-16 md:py-24"
    >
      {/* Asymmetric Editorial Section Header */}
      <div className="fade-up flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-3">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 500,
                color: 'var(--accent-clay-deep)',
              }}
            >
              02
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--text-secondary)',
              }}
            >
              Work
            </span>
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
              fontWeight: 600,
              letterSpacing: '-0.025em',
              lineHeight: 1.12,
              color: 'var(--text-primary)',
            }}
          >
            Featured Projects
          </h2>

          <p
            style={{
              margin: 0,
              maxWidth: '52ch',
              fontSize: '1rem',
              lineHeight: 1.65,
              color: 'var(--text-body-muted)',
            }}
          >
            Real products shipped. Click &ldquo;Case Study&rdquo; on any card to read the full breakdown.
          </p>
        </div>

        <a
          href="https://github.com/dineshkarthik23"
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.55rem 1.05rem',
            borderRadius: 6,
            border: '1px solid var(--border-strong)',
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            fontSize: '0.84rem',
            fontWeight: 500,
            alignSelf: 'flex-start',
            transition: 'background-color 0.2s ease, border-color 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
            e.currentTarget.style.borderColor = 'var(--accent-sage)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--bg-elevated)'
            e.currentTarget.style.borderColor = 'var(--border-strong)'
          }}
        >
          <FaGithub size={15} /> View All on GitHub <ArrowUpRight size={14} />
        </a>
      </div>

      {/* 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            index={i}
            onOpenCase={(proj) => setActiveCase(proj.id)}
          />
        ))}
      </div>

      {activeProject && (
        <CaseStudyModal project={activeProject} onClose={closeCase} />
      )}
    </section>
  )
}
