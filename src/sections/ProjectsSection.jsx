import { useState, useEffect, useCallback } from 'react'
import { ExternalLink, Download, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { projects } from '@/utils/siteConfig'

const ACCENT = { cyan: '#00f5ff', purple: '#7c3aed', blue: '#3b82f6' }

/* ── Case Study Modal ────────────────────────────────────────────── */
function CaseStudyModal({ project, accent, onClose }) {
  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  // Lock body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  const cs = project.caseStudy
  const sections = [
    { label: 'Problem',      text: cs.problem      },
    { label: 'Solution',     text: cs.solution     },
    { label: 'Outcome',      text: cs.outcome      },
  ]

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(0,0,0,0.72)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
        }}
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        style={{
          position: 'fixed', zIndex: 1001,
          /* Desktop: centered box; Mobile: full screen sheet */
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(680px, 100vw)',
          maxHeight: 'calc(100vh - clamp(0px, 10vh, 96px))',
          display: 'flex',
          flexDirection: 'column',
          background: '#111118',
          border: `1px solid ${accent}30`,
          borderRadius: 'clamp(0px, 2vw, 20px)',
          boxShadow: `0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px ${accent}15`,
          overflow: 'hidden',
          animation: 'case-study-in 0.28s cubic-bezier(0.22,1,0.36,1) both',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          padding: '1.5rem 1.75rem 1.25rem',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          flexShrink: 0,
        }}>
          <div>
            <div style={{
              fontSize: '0.65rem', fontWeight: 700, color: accent,
              letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.35rem',
            }}>
              Case Study · {project.year}
            </div>
            <h2 style={{
              margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#e2e8f0', lineHeight: 1.3,
            }}>
              {project.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close case study"
            style={{
              flexShrink: 0, marginLeft: '1rem', marginTop: '0.1rem',
              width: 34, height: 34,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8,
              color: '#94a3b8',
              cursor: 'pointer',
              transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#e2e8f0' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#94a3b8' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable body */}
        <div style={{
          overflowY: 'auto',
          padding: '1.5rem 1.75rem',
          display: 'flex', flexDirection: 'column', gap: '1.5rem',
          flex: 1,
        }}>
          {sections.map(({ label, text }) => (
            <div key={label}>
              <div style={{
                fontSize: '0.7rem', fontWeight: 700,
                color: accent,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                marginBottom: '0.4rem',
              }}>
                {label}
              </div>
              <p style={{
                margin: 0, fontSize: '0.9rem', lineHeight: 1.75, color: '#94a3b8',
              }}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes case-study-in {
          from { opacity: 0; transform: translate(-50%, calc(-50% + 20px)); }
          to { opacity: 1; transform: translate(-50%, -50%); }
        }

        @media (max-width: 600px) {
          [aria-label$="case study"] {
            top: 0 !important;
            left: 0 !important;
            transform: none !important;
            width: 100vw !important;
            max-height: 100vh !important;
            border-radius: 0 !important;
            border-left: none !important;
            border-right: none !important;
            border-top: none !important;
          }
        }
      `}</style>
    </>
  )
}

/* ── Project Card ────────────────────────────────────────────────── */
function ProjectCard({ project, index, onOpenCase }) {
  const accent = ACCENT[project.accentColor] || '#00f5ff'
  const downloadFileName = project.downloadUrl?.split('/').pop()

  return (
    <div className="fade-up" style={{ animationDelay: `${index * 0.12}s` }}>
      <div style={{
        background: 'rgba(17,17,24,0.85)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderTop: `3px solid ${accent}`,
        borderRadius: 18,
        padding: '1.75rem',
        backdropFilter: 'blur(12px)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 16px 48px ${accent}12` }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: accent, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
              {project.year}
            </div>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#e2e8f0', lineHeight: 1.4 }}>
              {project.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.7, color: '#94a3b8', flex: 1 }}>
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {project.tags.map(tag => (
            <span key={tag} style={{
              padding: '0.2rem 0.6rem', borderRadius: 99,
              background: `${accent}10`, border: `1px solid ${accent}25`,
              color: accent, fontSize: '0.68rem', fontWeight: 600,
            }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Links + Case Study button */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
              padding: '0.4rem 0.85rem', borderRadius: 99,
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.04)',
              color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600,
              transition: 'all 0.2s', textDecoration: 'none',
            }}
              onMouseEnter={e => { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
            >
              <FaGithub size={13} /> GitHub
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
              padding: '0.4rem 0.85rem', borderRadius: 99,
              background: `${accent}15`, border: `1px solid ${accent}30`,
              color: accent, fontSize: '0.75rem', fontWeight: 600,
              transition: 'background 0.2s', textDecoration: 'none',
            }}
              onMouseEnter={e => e.currentTarget.style.background = `${accent}28`}
              onMouseLeave={e => e.currentTarget.style.background = `${accent}15`}
            >
              <ExternalLink size={13} /> Live Demo
            </a>
          )}
          {project.downloadUrl && (
            <a href={project.downloadUrl} download={downloadFileName} style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
              padding: '0.4rem 0.85rem', borderRadius: 99,
              background: `${accent}15`, border: `1px solid ${accent}30`,
              color: accent, fontSize: '0.75rem', fontWeight: 600,
              transition: 'background 0.2s', textDecoration: 'none',
            }}
              onMouseEnter={e => e.currentTarget.style.background = `${accent}28`}
              onMouseLeave={e => e.currentTarget.style.background = `${accent}15`}
            >
              <Download size={13} /> Download APK
            </a>
          )}

          {/* Case Study → opens modal */}
          {project.caseStudy && (
            <button
              onClick={() => onOpenCase(project)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                padding: '0.4rem 0.85rem', borderRadius: 99,
                border: `1px solid ${accent}30`,
                background: 'transparent',
                color: accent, fontSize: '0.75rem', fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.2s',
                marginLeft: 'auto',
              }}
              onMouseEnter={e => e.currentTarget.style.background = `${accent}10`}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              Case Study ↗
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Section ─────────────────────────────────────────────────────── */
export default function ProjectsSection() {
  const [activeCase, setActiveCase] = useState(null)
  const closeCase = useCallback(() => setActiveCase(null), [])

  const activeProject = activeCase ? projects.find(p => p.id === activeCase) : null
  const activeAccent  = activeProject ? (ACCENT[activeProject.accentColor] || '#00f5ff') : '#00f5ff'

  return (
    <section id="work" style={{ padding: '5rem 0' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{
            display: 'inline-block', padding: '0.3rem 1rem', borderRadius: 99,
            background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.2)',
            color: '#00f5ff', fontSize: '0.75rem', fontWeight: 700,
            letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem',
          }}>
            Work
          </span>
          <h2 style={{
            fontSize: '3.25rem', fontWeight: 700, margin: '0.75rem 0 0',
            background: 'linear-gradient(135deg,#00f5ff,#7c3aed)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            lineHeight: 1.1,
          }}>
            Featured Projects
          </h2>
          <p style={{ color: '#64748b', marginTop: '0.75rem', fontSize: '1.1875rem', lineHeight: 1.6 }}>
            Real products shipped. Click "Case Study" on any card to read the full breakdown.
          </p>
        </div>

        {/* Cards grid — never reflowed by expand */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              onOpenCase={(proj) => setActiveCase(proj.id)}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="fade-up" style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <a
            href="https://github.com/dineshkarthik23"
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.65rem 1.75rem', borderRadius: 99,
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(255,255,255,0.04)',
              color: '#e2e8f0', fontWeight: 600, fontSize: '0.875rem',
              transition: 'all 0.2s', textDecoration: 'none',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.transform = '' }}
          >
            <FaGithub size={16} /> View All on GitHub
          </a>
        </div>
      </div>

      {/* Modal — rendered outside grid, at top of section stacking context */}
      {activeProject && (
        <CaseStudyModal
          project={activeProject}
          accent={activeAccent}
          onClose={closeCase}
        />
      )}
    </section>
  )
}
