import { useState, useEffect } from 'react'
import { aboutData } from '@/utils/siteConfig'

// Fetch total contributions for the last year from a public contributions API
function useLiveGitHubContributions(username) {
  const [count, setCount] = useState(null)
  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then(r => r.json())
      .then(data => {
        // The API returns { total: { lastYear: N, 2024: N, ... } }
        const total = data?.total?.lastYear ?? data?.total?.['2025'] ?? data?.total?.['2024']
        if (total != null) setCount(total.toLocaleString() + '+')
        else setCount('400+')
      })
      .catch(() => setCount('400+'))
  }, [username])
  return count
}


function StatCard({ label, value, icon }) {
  return (
    <div style={{
      background:'rgba(17,17,24,0.8)',
      border:'1px solid rgba(255,255,255,0.07)',
      borderRadius:16,
      padding:'1.5rem',
      textAlign:'center',
      backdropFilter:'blur(12px)',
      display:'flex', flexDirection:'column', alignItems:'center', gap:'0.5rem',
      transition:'transform 0.25s, box-shadow 0.25s',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(0,245,255,0.08)' }}
    onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='' }}
    >
      <div style={{ fontSize:'1.5rem' }}>{icon}</div>
      <div style={{
        fontSize:'1.25rem', fontWeight:800,
        background:'linear-gradient(135deg,#00f5ff,#7c3aed)',
        WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
      }}>
        {value}
      </div>
      <div style={{ fontSize:'0.7rem', color:'#64748b', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.1em' }}>
        {label}
      </div>
    </div>
  )
}

export default function AboutSection() {
  const liveContribs = useLiveGitHubContributions('dineshkarthik23')
  return (
    <section id="about" style={{ padding:'5rem 0' }}>
      <div style={{ maxWidth:960, margin:'0 auto', padding:'0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign:'center', marginBottom:'3rem' }}>
          <span style={{
            display:'inline-block', padding:'0.3rem 1rem', borderRadius:99,
            background:'rgba(0,245,255,0.08)', border:'1px solid rgba(0,245,255,0.2)',
            color:'#00f5ff', fontSize:'0.75rem', fontWeight:700,
            letterSpacing:'0.15em', textTransform:'uppercase', marginBottom:'1rem',
          }}>
            About Me
          </span>
          <h2 style={{
            fontSize:'clamp(1.75rem,4vw,2.75rem)', fontWeight:800, margin:0,
            background:'linear-gradient(135deg,#00f5ff,#7c3aed)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>
            Crafting digital experiences
          </h2>
        </div>

        {/* Bio + Avatar */}
        <div className="fade-up fade-up-delay-1" style={{
          display:'grid',
          gridTemplateColumns:'1fr minmax(200px,260px)',
          gap:'1.5rem',
          marginBottom:'1.5rem',
        }}>
          {/* Bio */}
          <div style={{
            background:'rgba(17,17,24,0.8)',
            border:'1px solid rgba(255,255,255,0.07)',
            borderRadius:18,
            padding:'2rem',
            backdropFilter:'blur(12px)',
          }}>
            <div style={{
              width:52, height:52, borderRadius:14,
              background:'linear-gradient(135deg,rgba(0,245,255,0.15),rgba(124,58,237,0.15))',
              border:'1px solid rgba(0,245,255,0.2)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'1.5rem', marginBottom:'1.25rem',
            }}>
              👨‍💻
            </div>
            {aboutData.bio.map((para, i) => (
              <p key={i} style={{
                margin: i < aboutData.bio.length - 1 ? '0 0 1rem' : 0,
                fontSize:'0.95rem', lineHeight:1.85, color:'#94a3b8',
              }}>
                {para}
              </p>
            ))}
          </div>

          {/* Avatar initials + info */}
          <div style={{
            background:'rgba(17,17,24,0.8)',
            border:'1px solid rgba(255,255,255,0.07)',
            borderRadius:18,
            padding:'2rem',
            backdropFilter:'blur(12px)',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1.25rem',
          }}>
            {/* Avatar */}
            <div style={{
              width:96, height:96, borderRadius:'50%',
              background:'linear-gradient(135deg,#00f5ff,#7c3aed)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'2rem', fontWeight:900, color:'#0a0a0f',
              boxShadow:'0 0 40px rgba(0,245,255,0.3)',
              letterSpacing:'-0.02em',
            }}>
              DK
            </div>
            <div style={{ textAlign:'center' }}>
              <div style={{ fontWeight:800, fontSize:'1.1rem', color:'#e2e8f0' }}>Dinesh Karthik V</div>
              <div style={{ fontSize:'0.8rem', color:'#64748b', marginTop:4 }}>Full Stack Developer</div>
              <div style={{
                display:'inline-flex', alignItems:'center', gap:'0.4rem',
                marginTop:'0.75rem',
                padding:'0.3rem 0.75rem', borderRadius:99,
                background:'rgba(0,255,136,0.08)', border:'1px solid rgba(0,255,136,0.2)',
              }}>
                <span style={{ width:6, height:6, borderRadius:'50%', background:'#00ff88', display:'inline-block', boxShadow:'0 0 6px #00ff88' }} />
                <span style={{ color:'#00ff88', fontSize:'0.7rem', fontWeight:700 }}>Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Personality stat cards */}
        <div className="fade-up fade-up-delay-2" style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',
          gap:'1rem',
          marginBottom:'1.5rem',
        }}>
          {aboutData.personalityStats.map(s => (
            <StatCard
              key={s.label}
              label={s.label}
              value={s.fetchLive ? (liveContribs ?? '…') : s.value}
              icon={s.icon}
            />
          ))}
        </div>

        {/* Resume */}
        <div className="fade-up fade-up-delay-3" style={{
          display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem',
          background:'rgba(0,245,255,0.04)',
          border:'1px solid rgba(0,245,255,0.15)',
          borderRadius:16,
          padding:'1.5rem 2rem',
          backdropFilter:'blur(12px)',
        }}>
          <div>
            <p style={{ margin:0, fontSize:'0.9rem', fontWeight:700, color:'#e2e8f0' }}>My Resume</p>
            <p style={{ margin:'0.25rem 0 0', fontSize:'0.78rem', color:'#64748b' }}>
              B.Tech · Computer & Communication Engineering · Amrita Vishwa Vidhyapeetham
            </p>
          </div>
          <div style={{ display:'flex', gap:'0.75rem', flexShrink:0 }}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              style={{
                display:'inline-flex', alignItems:'center', gap:'0.4rem',
                padding:'0.5rem 1.25rem', borderRadius:99,
                border:'1px solid rgba(0,245,255,0.25)',
                background:'transparent', color:'#00f5ff',
                fontSize:'0.825rem', fontWeight:600, cursor:'none',
              }}
            >
              👁 View
            </a>
            <a
              href="/resume.pdf"
              download="Dinesh_Karthik_Resume.pdf"
              style={{
                display:'inline-flex', alignItems:'center', gap:'0.4rem',
                padding:'0.5rem 1.25rem', borderRadius:99,
                background:'rgba(0,245,255,0.12)',
                border:'1px solid rgba(0,245,255,0.25)',
                color:'#00f5ff',
                fontSize:'0.825rem', fontWeight:700, cursor:'none',
              }}
            >
              ↓ Download
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:640px){
          #about > div > div:nth-child(2) { grid-template-columns:1fr !important; }
        }
      `}</style>
    </section>
  )
}
