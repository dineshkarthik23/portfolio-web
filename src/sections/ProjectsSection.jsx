import { useState } from 'react'
import { ExternalLink, ChevronDown, ChevronUp, Download } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { projects } from '@/utils/siteConfig'

const ACCENT = { cyan:'#00f5ff', purple:'#7c3aed', blue:'#3b82f6' }

function CaseStudy({ cs }) {
  return (
    <div style={{
      marginTop:'1.25rem',
      borderTop:'1px solid rgba(255,255,255,0.06)',
      paddingTop:'1.25rem',
      display:'flex', flexDirection:'column', gap:'1rem',
    }}>
      {[
        { label:'🔍 Problem',      text: cs.problem      },
        { label:'💡 Solution',     text: cs.solution     },
        { label:'🏗 Architecture', text: cs.architecture },
        { label:'✅ Outcome',      text: cs.outcome      },
      ].map(({ label, text }) => (
        <div key={label}>
          <div style={{ fontSize:'0.72rem', fontWeight:700, color:'#00f5ff', letterSpacing:'0.05em', marginBottom:'0.35rem' }}>
            {label}
          </div>
          <p style={{ margin:0, fontSize:'0.83rem', lineHeight:1.7, color:'#94a3b8' }}>{text}</p>
        </div>
      ))}
    </div>
  )
}

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)
  const accent = ACCENT[project.accentColor] || '#00f5ff'
  const downloadFileName = project.downloadUrl?.split('/').pop()

  return (
    <div
      className="fade-up"
      style={{ animationDelay:`${index * 0.12}s` }}
    >
      <div style={{
        background:'rgba(17,17,24,0.85)',
        border:`1px solid rgba(255,255,255,0.07)`,
        borderTop:`3px solid ${accent}`,
        borderRadius:18,
        padding:'1.75rem',
        backdropFilter:'blur(12px)',
        height:'100%',
        display:'flex',
        flexDirection:'column',
        gap:'1rem',
        transition:'transform 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform='translateY(-4px)'
        e.currentTarget.style.boxShadow=`0 16px 48px ${accent}12`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform=''
        e.currentTarget.style.boxShadow=''
      }}
      >
        {/* Header */}
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:'0.75rem' }}>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:'0.65rem', fontWeight:700, color: accent, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'0.4rem' }}>
              {project.year}
            </div>
            <h3 style={{ margin:0, fontSize:'1rem', fontWeight:700, color:'#e2e8f0', lineHeight:1.4 }}>
              {project.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p style={{ margin:0, fontSize:'0.85rem', lineHeight:1.7, color:'#94a3b8', flex:1 }}>
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:'0.4rem' }}>
          {project.tags.map(tag => (
            <span key={tag} style={{
              padding:'0.2rem 0.6rem',
              borderRadius:99,
              background:`${accent}10`,
              border:`1px solid ${accent}25`,
              color: accent,
              fontSize:'0.68rem',
              fontWeight:600,
            }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" style={{
              display:'inline-flex', alignItems:'center', gap:'0.35rem',
              padding:'0.4rem 0.85rem', borderRadius:99,
              border:'1px solid rgba(255,255,255,0.1)',
              background:'rgba(255,255,255,0.04)',
              color:'#94a3b8', fontSize:'0.75rem', fontWeight:600,
              transition:'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color='#e2e8f0'; e.currentTarget.style.borderColor='rgba(255,255,255,0.2)' }}
            onMouseLeave={e => { e.currentTarget.style.color='#94a3b8'; e.currentTarget.style.borderColor='rgba(255,255,255,0.1)' }}
            >
              <FaGithub size={13} /> GitHub
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" style={{
              display:'inline-flex', alignItems:'center', gap:'0.35rem',
              padding:'0.4rem 0.85rem', borderRadius:99,
              background:`${accent}15`, border:`1px solid ${accent}30`,
              color: accent, fontSize:'0.75rem', fontWeight:600,
              transition:'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background=`${accent}28`)}
            onMouseLeave={e => (e.currentTarget.style.background=`${accent}15`)}
            >
              <ExternalLink size={13} /> Live Demo
            </a>
          )}
          {project.downloadUrl && (
            <a
              href={project.downloadUrl}
              download={downloadFileName}
              style={{
                display:'inline-flex', alignItems:'center', gap:'0.35rem',
                padding:'0.4rem 0.85rem', borderRadius:99,
                background:`${accent}15`, border:`1px solid ${accent}30`,
                color: accent, fontSize:'0.75rem', fontWeight:600,
                transition:'background 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background=`${accent}28`)}
              onMouseLeave={e => (e.currentTarget.style.background=`${accent}15`)}
            >
              <Download size={13} /> Download APK
            </a>
          )}

          {/* Case study toggle */}
          {project.caseStudy && (
            <button
              onClick={() => setExpanded(e => !e)}
              style={{
                display:'inline-flex', alignItems:'center', gap:'0.35rem',
                padding:'0.4rem 0.85rem', borderRadius:99,
                border:`1px solid ${accent}30`,
                background:'transparent',
                color: accent, fontSize:'0.75rem', fontWeight:600,
                cursor:'none',
                transition:'background 0.2s',
                marginLeft:'auto',
              }}
              onMouseEnter={e => (e.currentTarget.style.background=`${accent}10`)}
              onMouseLeave={e => (e.currentTarget.style.background='transparent')}
            >
              {expanded ? <><ChevronUp size={13} /> Hide Case Study</> : <><ChevronDown size={13} /> Case Study</>}
            </button>
          )}
        </div>

        {/* Case study panel */}
        {expanded && project.caseStudy && (
          <div style={{ animation:'slide-in-up 0.3s ease both' }}>
            <CaseStudy cs={project.caseStudy} />
          </div>
        )}
      </div>
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section id="work" style={{ padding:'5rem 0' }}>
      <div style={{ maxWidth:1000, margin:'0 auto', padding:'0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign:'center', marginBottom:'3rem' }}>
          <span style={{
            display:'inline-block', padding:'0.3rem 1rem', borderRadius:99,
            background:'rgba(0,245,255,0.08)', border:'1px solid rgba(0,245,255,0.2)',
            color:'#00f5ff', fontSize:'0.75rem', fontWeight:700,
            letterSpacing:'0.15em', textTransform:'uppercase', marginBottom:'1rem',
          }}>
            Work
          </span>
          <h2 style={{
            fontSize:'3.25rem', fontWeight:700, margin:'0.75rem 0 0',
            background:'linear-gradient(135deg,#00f5ff,#7c3aed)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
            lineHeight:1.1,
          }}>
            Featured Projects
          </h2>
          <p style={{ color:'#64748b', marginTop:'0.75rem', fontSize:'1.1875rem', lineHeight:1.6 }}>
            Real products shipped. Expand each card to read the full case study.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',
          gap:'1.25rem',
        }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="fade-up" style={{ textAlign:'center', marginTop:'2.5rem' }}>
          <a
            href="https://github.com/dineshkarthik23"
            target="_blank"
            rel="noreferrer"
            style={{
              display:'inline-flex', alignItems:'center', gap:'0.5rem',
              padding:'0.65rem 1.75rem', borderRadius:99,
              border:'1px solid rgba(255,255,255,0.12)',
              background:'rgba(255,255,255,0.04)',
              color:'#e2e8f0', fontWeight:600, fontSize:'0.875rem',
              transition:'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.08)'; e.currentTarget.style.transform='translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.04)'; e.currentTarget.style.transform='' }}
          >
            <FaGithub size={16} /> View All on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
