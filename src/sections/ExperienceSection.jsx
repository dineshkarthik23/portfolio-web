import { useEffect, useRef, useState } from 'react'
import { experienceData } from '@/utils/siteConfig'

const COLOR_MAP = {
  cyan:   { dot:'#00f5ff', line:'rgba(0,245,255,0.2)',  badge:'rgba(0,245,255,0.1)',  text:'#00f5ff'  },
  purple: { dot:'#7c3aed', line:'rgba(124,58,237,0.2)', badge:'rgba(124,58,237,0.1)', text:'#7c3aed'  },
  green:  { dot:'#00ff88', line:'rgba(0,255,136,0.2)',  badge:'rgba(0,255,136,0.1)',  text:'#00ff88'  },
}

function TimelineCard({ exp, index, isLast }) {
  const c = COLOR_MAP[exp.color] || COLOR_MAP.cyan
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        gap: '1.5rem',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(-30px)',
        transition: `opacity 0.6s ease ${index * 0.15}s, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${index * 0.15}s`,
      }}
    >
      {/* Timeline spine */}
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', flexShrink:0 }}>
        <div style={{
          width: 14, height: 14,
          borderRadius: '50%',
          background: c.dot,
          boxShadow: `0 0 12px ${c.dot}80`,
          flexShrink: 0,
          marginTop: 4,
        }} />
        {!isLast && (
          <div style={{ width:2, flex:1, background: c.line, minHeight:40, marginTop:6 }} />
        )}
      </div>

      {/* Content */}
      <div style={{ paddingBottom: isLast ? 0 : '2.5rem', flex:1 }}>
        <span style={{
          display: 'inline-block',
          padding: '0.2rem 0.75rem',
          borderRadius: 99,
          background: c.badge,
          border: `1px solid ${c.dot}30`,
          color: c.text,
          fontSize: '0.7rem',
          fontWeight: 700,
          letterSpacing: '0.05em',
          marginBottom: '0.75rem',
        }}>
          {exp.period}
        </span>

        <div style={{
          background: 'rgba(17,17,24,0.8)',
          border: `1px solid rgba(255,255,255,0.07)`,
          borderLeft: `3px solid ${c.dot}`,
          borderRadius: 14,
          padding: '1.25rem 1.5rem',
          backdropFilter: 'blur(12px)',
        }}>
          <h3 style={{ margin:0, fontSize:'1.05rem', fontWeight:700, color:'#e2e8f0' }}>
            {exp.role}
          </h3>
          <div style={{ display:'flex', gap:'0.5rem', alignItems:'center', marginTop:'0.25rem', marginBottom:'1rem' }}>
            <span style={{ color: c.text, fontWeight:600, fontSize:'0.85rem' }}>{exp.company}</span>
            <span style={{ color:'#334155', fontSize:'0.75rem' }}>·</span>
            <span style={{ color:'#64748b', fontSize:'0.8rem' }}>{exp.location}</span>
          </div>
          <ul style={{ margin:0, padding:'0 0 0 1.25rem', listStyle:'none' }}>
            {exp.bullets.map((b, i) => (
              <li key={i} style={{
                color: '#94a3b8',
                fontSize: '0.875rem',
                lineHeight: 1.7,
                marginBottom: '0.4rem',
                position: 'relative',
              }}>
                <span style={{
                  position:'absolute', left:'-1.25rem',
                  color: c.dot, fontWeight:700,
                }}>›</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function ExperienceSection() {
  return (
    <section id="experience" style={{ padding:'5rem 0' }}>
      <div style={{ maxWidth:780, margin:'0 auto', padding:'0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign:'center', marginBottom:'3.5rem' }}>
          <span style={{
            display:'inline-block', padding:'0.3rem 1rem', borderRadius:99,
            background:'rgba(124,58,237,0.08)', border:'1px solid rgba(124,58,237,0.2)',
            color:'#7c3aed', fontSize:'0.75rem', fontWeight:700,
            letterSpacing:'0.15em', textTransform:'uppercase', marginBottom:'1rem',
          }}>
            Experience
          </span>
          <h2 style={{
            fontSize:'clamp(1.75rem,4vw,2.75rem)', fontWeight:800, margin:0,
            background:'linear-gradient(135deg,#00f5ff,#7c3aed)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>
            Where I've Worked & Studied
          </h2>
        </div>

        {/* Timeline */}
        <div>
          {experienceData.map((exp, i) => (
            <TimelineCard key={exp.id} exp={exp} index={i} isLast={i === experienceData.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
