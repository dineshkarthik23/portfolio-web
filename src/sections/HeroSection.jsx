import { useEffect, useRef, useState } from 'react'
import { Download, Mail, Sparkles } from 'lucide-react'
import { heroData } from '@/utils/siteConfig'

/* ── IST Clock ─────────────────────────────────────────────────── */
function ISTClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }))
      const h = String(ist.getHours()).padStart(2, '0')
      const m = String(ist.getMinutes()).padStart(2, '0')
      const s = String(ist.getSeconds()).padStart(2, '0')
      setTime(`${h}:${m}:${s} IST`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.8rem', color: '#00f5ff', fontWeight: 600 }}>
      {time}
    </span>
  )
}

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
        width: 3, height: '1em',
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
      {/* Scanlines */}
      <div className="hero-scanlines" style={{ position:'absolute', inset:0 }} />
      {/* Grid */}
      <div className="hero-grid" style={{ position:'absolute', inset:0 }} />

      {/* Radial glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 20% 40%, rgba(0,245,255,0.06) 0%, transparent 70%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 80% 60%, rgba(124,58,237,0.06) 0%, transparent 70%)',
      }} />

      {/* Floating particles */}
      {Array.from({ length: 16 }, (_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: 2 + (i % 3),
          height: 2 + (i % 3),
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

/* ── Code Card (right panel) ────────────────────────────────────── */
const CODE_LINES = [
  { indent:0, text:'const dinesh = {',             color:'#00f5ff' },
  { indent:1, text:'role: "Full Stack Dev",',      color:'#94a3b8' },
  { indent:1, text:'stack: ["React","Node.js"],',  color:'#94a3b8' },
  { indent:1, text:'database: "PostgreSQL",',      color:'#94a3b8' },
  { indent:1, text:'cloud: "AWS",',                color:'#94a3b8' },
  { indent:1, text:'openToWork: true,',            color:'#00ff88' },
  { indent:0, text:'}',                             color:'#00f5ff' },
]

function HeroCodePanel() {
  return (
    <div style={{ position:'relative', display:'flex', height:'100%', alignItems:'center', justifyContent:'center', padding:'2rem' }}>
      {/* Rings */}
      {[180, 260, 340].map((sz, i) => (
        <div key={sz} style={{
          position:'absolute',
          width:sz, height:sz,
          borderRadius:'50%',
          border:`1px solid rgba(0,245,255,${0.08 - i * 0.02})`,
          top:'50%', left:'50%',
          transform:'translate(-50%,-50%)',
          animation:`spin-slow ${20 + i * 10}s linear ${i % 2 ? 'reverse' : ''} infinite`,
        }} />
      ))}

      {/* Code card */}
      <div style={{
        position:'relative', zIndex:2,
        background:'rgba(13,13,20,0.9)',
        border:'1px solid rgba(0,245,255,0.15)',
        borderRadius:16,
        padding:'1.25rem 1.5rem',
        fontFamily:"'IBM Plex Mono',monospace",
        fontSize:'0.8rem',
        lineHeight:1.9,
        minWidth:240,
        backdropFilter:'blur(12px)',
        boxShadow:'0 0 40px rgba(0,245,255,0.06)',
      }}>
        {/* Window chrome */}
        <div style={{ display:'flex', gap:6, marginBottom:12, alignItems:'center' }}>
          {['#ff5f57','#febc2e','#28c840'].map(c => (
            <span key={c} style={{ width:10, height:10, borderRadius:'50%', background:c, display:'inline-block' }} />
          ))}
          <span style={{ marginLeft:'auto', fontSize:'0.65rem', color:'rgba(100,116,139,0.6)' }}>portfolio.ts</span>
        </div>

        {CODE_LINES.map(({ indent, text, color }, i) => (
          <div key={i} style={{
            paddingLeft: indent * 18,
            color,
            animation:`slide-in-up 0.4s ease ${0.3 + i * 0.08}s both`,
          }}>
            {text}
          </div>
        ))}

        {/* Cursor */}
        <div style={{
          marginTop:4, marginLeft:18,
          display:'inline-block', width:8, height:14,
          background:'rgba(0,245,255,0.7)',
          borderRadius:2,
          animation:'terminal-blink 1s step-end infinite',
        }} />
      </div>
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
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) minmax(0,420px)',
        minHeight: '88vh',
        gap: 0,
      }}>

        {/* ── Left: Text ── */}
        <div style={{
          display:'flex', flexDirection:'column', justifyContent:'center',
          gap:'1.5rem', padding:'4rem 3rem',
        }}>

          {/* Status bar */}
          <div style={{ display:'flex', alignItems:'center', gap:'1rem', flexWrap:'wrap' }}>
            {/* Available badge */}
            <div
              className="animate-hire-pulse"
              style={{
                display:'inline-flex', alignItems:'center', gap:'0.5rem',
                padding:'0.35rem 0.85rem',
                borderRadius:99,
                background:'rgba(0,255,136,0.1)',
                border:'1px solid rgba(0,255,136,0.3)',
              }}
            >
              <span style={{
                width:8, height:8, borderRadius:'50%',
                background:'#00ff88',
                display:'inline-block',
                boxShadow:'0 0 8px #00ff88',
              }} />
              <span style={{ color:'#00ff88', fontSize:'0.75rem', fontWeight:700, letterSpacing:'0.05em' }}>
                Available for hire
              </span>
            </div>

            {/* Clock */}
            <div style={{
              display:'inline-flex', alignItems:'center', gap:'0.4rem',
              padding:'0.3rem 0.75rem',
              borderRadius:99,
              background:'rgba(0,245,255,0.06)',
              border:'1px solid rgba(0,245,255,0.15)',
            }}>
              <span style={{ fontSize:'0.65rem' }}>🕐</span>
              <ISTClock />
            </div>
          </div>

          {/* Greeting + Name */}
          <div style={{ lineHeight:1 }}>
            <p style={{
              margin:'0 0 0.5rem',
              fontSize:'0.85rem', fontWeight:600,
              color:'#64748b',
              textTransform:'uppercase', letterSpacing:'0.25em',
            }}>
              {heroData.greeting}
            </p>
            <h1 style={{
              margin:'0 0 0.5rem',
              fontSize:'clamp(2.5rem,6vw,4.5rem)',
              fontWeight:900,
              color:'#e2e8f0',
              lineHeight:1.05,
              letterSpacing:'-0.02em',
            }}>
              {heroData.name}
            </h1>
            <div style={{ fontSize:'clamp(1.25rem,3vw,1.75rem)', fontWeight:700, minHeight:'2.2em', display:'flex', alignItems:'center' }}>
              <TypewriterRoles roles={heroData.roles} />
            </div>
          </div>

          {/* Bio */}
          <p style={{
            margin:0, maxWidth:500,
            fontSize:'1rem', lineHeight:1.8,
            color:'#94a3b8',
          }}>
            {heroData.bio}
          </p>

          {/* CTAs */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:'0.75rem' }}>
            <a
              href="#contact"
              style={{
                display:'inline-flex', alignItems:'center', gap:'0.5rem',
                padding:'0.75rem 1.75rem',
                borderRadius:99,
                background:'linear-gradient(135deg,#00f5ff,#7c3aed)',
                color:'#0a0a0f',
                fontWeight:700,
                fontSize:'0.9rem',
                boxShadow:'0 4px 20px rgba(0,245,255,0.3)',
                transition:'transform 0.2s, box-shadow 0.2s',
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
                display:'inline-flex', alignItems:'center', gap:'0.5rem',
                padding:'0.75rem 1.75rem',
                borderRadius:99,
                border:'1px solid rgba(255,255,255,0.12)',
                background:'rgba(255,255,255,0.04)',
                color:'#e2e8f0',
                fontWeight:600,
                fontSize:'0.9rem',
                transition:'background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor='rgba(0,245,255,0.3)' }}
              onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.12)' }}
            >
              <Download size={16} /> Download Resume
            </a>
          </div>

          {/* Stats */}
          <div style={{
            display:'flex', flexWrap:'wrap', gap:'2rem',
            paddingTop:'1.5rem',
            borderTop:'1px solid rgba(255,255,255,0.06)',
          }}>
            {heroData.stats.map(stat => (
              <div key={stat.label}>
                <div style={{ fontSize:'1.75rem', fontWeight:900, color:'#e2e8f0' }}>{stat.value}</div>
                <div style={{ fontSize:'0.7rem', color:'#475569', textTransform:'uppercase', letterSpacing:'0.15em', fontWeight:600 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Code Panel ── */}
        <div style={{
          display:'flex',
          alignItems:'center',
          justifyContent:'center',
          borderLeft:'1px solid rgba(255,255,255,0.05)',
          background:'rgba(10,10,15,0.4)',
        }}>
          <HeroCodePanel />
        </div>
      </div>

      {/* Responsive: hide right panel on mobile */}
      <style>{`
        @media(max-width:768px){
          #hero > div { grid-template-columns:1fr !important; }
          #hero > div > div:last-child { display:none !important; }
          #hero > div > div:first-child { padding:2.5rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}
