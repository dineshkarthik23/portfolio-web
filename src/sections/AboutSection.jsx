import { aboutData } from '@/utils/siteConfig'

function SectionLabel({ children, color = '#00f5ff' }) {
  return (
    <span style={{
      display: 'inline-block', padding: '0.3rem 1rem', borderRadius: 99,
      background: `${color}14`, border: `1px solid ${color}33`,
      color, fontSize: '0.75rem', fontWeight: 700,
      letterSpacing: '0.15em', textTransform: 'uppercase',
    }}>
      {children}
    </span>
  )
}

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: '5rem 0' }}>
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ marginBottom: '2.5rem' }}>
          <SectionLabel>About Me</SectionLabel>
          <h2 style={{
            fontSize: '3.25rem', fontWeight: 700, margin: '0.75rem 0 0',
            background: 'linear-gradient(135deg,#00f5ff,#7c3aed)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            lineHeight: 1.1,
          }}>
            Crafting digital experiences
          </h2>
        </div>

        {/* Bio */}
        <div className="fade-up fade-up-delay-1" style={{ marginBottom: '2rem' }}>
          {aboutData.bio.map((para, i) => (
            <p key={i} style={{
              margin: i < aboutData.bio.length - 1 ? '0 0 1.25rem' : 0,
              fontSize: '1.1875rem', lineHeight: 1.6, color: '#94a3b8',
            }}>
              {para}
            </p>
          ))}
        </div>

        {/* Inline resume row */}
        <div className="fade-up fade-up-delay-2" style={{
          display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap',
        }}>
          <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
            B.Tech · Computer &amp; Communication Engineering · Amrita Vishwa Vidhyapeetham
          </span>
          <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
            <a href="/resume.pdf" target="_blank" rel="noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                padding: '0.4rem 1rem', borderRadius: 99,
                border: '1px solid rgba(0,245,255,0.25)',
                color: '#00f5ff', fontSize: '0.825rem', fontWeight: 600,
                textDecoration: 'none', transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,245,255,0.08)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              👁 View
            </a>
            <a href="/resume.pdf" download="Dinesh_Karthik_Resume.pdf"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                padding: '0.4rem 1rem', borderRadius: 99,
                background: 'rgba(0,245,255,0.12)',
                border: '1px solid rgba(0,245,255,0.25)',
                color: '#00f5ff', fontSize: '0.825rem', fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              ↓ Download
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
