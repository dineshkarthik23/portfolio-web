import { useEffect, useRef, useState } from 'react'
import { skillGroups } from '@/utils/siteConfig'

function ProgressBar({ name, level, index }) {
  const ref  = useRef(null)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setPct(level), index * 80)
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [level, index])

  const gradients = [
    'linear-gradient(90deg,#00f5ff,#7c3aed)',
    'linear-gradient(90deg,#7c3aed,#00ff88)',
    'linear-gradient(90deg,#00ff88,#00f5ff)',
    'linear-gradient(90deg,#00f5ff,#ff6b6b)',
    'linear-gradient(90deg,#ff6b6b,#7c3aed)',
  ]
  const grad = gradients[index % gradients.length]

  return (
    <div ref={ref} style={{ marginBottom: '1rem' }}>
      <div style={{
        display:'flex', justifyContent:'space-between', alignItems:'center',
        marginBottom:'0.4rem',
      }}>
        <span style={{ fontSize:'0.875rem', fontWeight:600, color:'#e2e8f0' }}>{name}</span>
        <span style={{
          fontSize:'0.75rem', fontWeight:700,
          fontFamily:"'IBM Plex Mono',monospace",
          color:'#64748b',
        }}>
          {pct}%
        </span>
      </div>
      <div style={{
        height:6, borderRadius:99,
        background:'rgba(255,255,255,0.06)',
        overflow:'hidden',
      }}>
        <div style={{
          height:'100%', borderRadius:99,
          background: grad,
          width:`${pct}%`,
          transition:'width 1.2s cubic-bezier(0.22,1,0.36,1)',
          boxShadow: pct > 0 ? `0 0 8px rgba(0,245,255,0.4)` : 'none',
        }} />
      </div>
    </div>
  )
}

function GroupCard({ group, groupIndex }) {
  const icons = { Frontend:'⚛️', Backend:'🟢', DevOps:'🐳' }
  const colors = { Frontend:'#00f5ff', Backend:'#00ff88', DevOps:'#7c3aed' }
  const color = colors[group.title] || '#00f5ff'

  return (
    <div
      className="fade-up"
      style={{ animationDelay:`${groupIndex * 0.15}s` }}
    >
      <div style={{
        background:'rgba(17,17,24,0.8)',
        border:'1px solid rgba(255,255,255,0.07)',
        borderTop:`3px solid ${color}`,
        borderRadius:18,
        padding:'1.75rem',
        backdropFilter:'blur(12px)',
        height:'100%',
      }}>
        {/* Header */}
        <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'1.5rem' }}>
          <div style={{
            width:38, height:38, borderRadius:10,
            background:`${color}15`, border:`1px solid ${color}25`,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:'1.1rem',
          }}>
            {icons[group.title] || '⚙️'}
          </div>
          <div>
            <h3 style={{ margin:0, fontSize:'1rem', fontWeight:700, color:'#e2e8f0' }}>{group.title}</h3>
            <p style={{ margin:0, fontSize:'0.72rem', color:'#64748b', marginTop:2 }}>{group.description}</p>
          </div>
        </div>

        {/* Progress bars */}
        {group.items.map((item, i) => (
          <ProgressBar key={item.name} name={item.name} level={item.level} index={i} />
        ))}
      </div>
    </div>
  )
}

export default function SkillsSection() {
  return (
    <section id="skills" style={{ padding:'5rem 0' }}>
      <div style={{ maxWidth:1000, margin:'0 auto', padding:'0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign:'center', marginBottom:'3rem' }}>
          <span style={{
            display:'inline-block', padding:'0.3rem 1rem', borderRadius:99,
            background:'rgba(0,245,255,0.08)', border:'1px solid rgba(0,245,255,0.2)',
            color:'#00f5ff', fontSize:'0.75rem', fontWeight:700,
            letterSpacing:'0.15em', textTransform:'uppercase', marginBottom:'1rem',
          }}>
            Skills
          </span>
          <h2 style={{
            fontSize:'clamp(1.75rem,4vw,2.75rem)', fontWeight:800, margin:0,
            background:'linear-gradient(135deg,#00f5ff,#7c3aed,#00ff88)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>
            Tools & Technologies
          </h2>
          <p style={{ color:'#64748b', marginTop:'0.75rem', maxWidth:480, margin:'0.75rem auto 0' }}>
            My technical proficiency across frontend, backend, and DevOps stacks.
          </p>
        </div>

        {/* Skill groups */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',
          gap:'1.25rem',
        }}>
          {skillGroups.map((group, i) => (
            <GroupCard key={group.title} group={group} groupIndex={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
