import { useEffect, useState } from 'react'
import { Download, Mail } from 'lucide-react'
import { heroData } from '@/utils/siteConfig'

/* ── Typewriter ─────────────────────────────────────────────────── */
function TypewriterRoles({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting,  setDeleting]  = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let t
    if (!deleting && displayed.length < current.length) {
      t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 65)
    } else if (!deleting && displayed.length === current.length) {
      t = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
    } else {
      setDeleting(false)
      setRoleIndex(i => (i + 1) % roles.length)
    }
    return () => clearTimeout(t)
  }, [displayed, deleting, roleIndex, roles])

  return (
    <span style={{
      background: 'linear-gradient(135deg,#00f5ff,#7c3aed)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    }}>
      {displayed}
      <span style={{
        display: 'inline-block',
        width: 3, height: '0.9em',
        background: '#00f5ff',
        marginLeft: 3,
        verticalAlign: 'middle',
        animation: 'terminal-blink 1s step-end infinite',
      }} />
    </span>
  )
}

/* ── Particle Background ────────────────────────────────────────── */
function ParticleBackground() {
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:0 }}>
      <div className="hero-scanlines" style={{ position:'absolute', inset:0 }} />
      <div className="hero-grid"      style={{ position:'absolute', inset:0 }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 20% 40%, rgba(0,245,255,0.06) 0%, transparent 70%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 80% 60%, rgba(124,58,237,0.06) 0%, transparent 70%)',
      }} />
      {Array.from({ length: 16 }, (_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: 2 + (i % 3), height: 2 + (i % 3),
          borderRadius: '50%',
          background: i % 3 === 0 ? '#00f5ff' : i % 3 === 1 ? '#7c3aed' : '#00ff88',
          left: `${(i * 6.25 + 5) % 100}%`,
          bottom: '-10px',
          opacity: 0.5,
          animation: `particle-drift ${8 + i * 1.2}s linear ${i * 0.8}s infinite`,
        }} />
      ))}
    </div>
  )
}

/* ── Main Hero ──────────────────────────────────────────────────── */
export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '88vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'rgba(17,17,24,0.7)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 24,
        overflow: 'hidden',
        marginBottom: 0,
      }}
    >
      <ParticleBackground />

      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '2rem',
        padding: 'clamp(3rem,8vw,5rem) clamp(2rem,6vw,5rem)',
        maxWidth: 780,
      }}>


        {/* Name + role */}
        <div style={{ lineHeight: 1 }}>
          <p style={{
            margin: '0 0 0.5rem',
            fontSize: '0.85rem', fontWeight: 600,
            color: '#64748b',
            textTransform: 'uppercase', letterSpacing: '0.25em',
          }}>
            {heroData.greeting}
          </p>
          <h1 style={{
            margin: '0 0 0.5rem',
            fontSize: 'clamp(3rem,8vw,6rem)',
            fontWeight: 700,
            color: '#e2e8f0',
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
          }}>
            {heroData.name}
          </h1>
          <div style={{ fontSize: 'clamp(1.25rem,3vw,1.75rem)', fontWeight: 700, minHeight: '2.2em', display: 'flex', alignItems: 'center' }}>
            <TypewriterRoles roles={heroData.roles} />
          </div>
        </div>

        {/* Bio */}
        <p style={{
          margin: 0, maxWidth: 560,
          fontSize: '1.1875rem', lineHeight: 1.6,
          color: '#94a3b8',
        }}>
          {heroData.bio}
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a
            href="#contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.75rem 1.75rem',
              borderRadius: 99,
              background: 'linear-gradient(135deg,#00f5ff,#7c3aed)',
              color: '#0a0a0f',
              fontWeight: 700,
              fontSize: '0.95rem',
              boxShadow: '0 4px 20px rgba(0,245,255,0.3)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              textDecoration: 'none',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 30px rgba(0,245,255,0.4)' }}
            onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 4px 20px rgba(0,245,255,0.3)' }}
          >
            <Mail size={16} /> Contact Me
          </a>
          <a
            href="/resume.pdf"
            download="Dinesh_Karthik_Resume.pdf"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.75rem 1.75rem',
              borderRadius: 99,
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(255,255,255,0.04)',
              color: '#e2e8f0',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'background 0.2s, border-color 0.2s',
              textDecoration: 'none',
            }}
            onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor='rgba(0,245,255,0.3)' }}
            onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.12)' }}
          >
            <Download size={16} /> Download Resume
          </a>
        </div>
      </div>

      <style>{`
        @media(max-width:600px){
          #hero > div:last-of-type { padding: 2.5rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}
