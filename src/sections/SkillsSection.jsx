import { useState } from 'react'
import { techStackData } from '@/utils/siteConfig'

const CATS = ['All', 'Backend', 'Frontend', 'Database', 'DevOps', 'Cloud', 'Tools']

export default function SkillsSection() {
  const [cat, setCat] = useState('All')
  const [key, setKey] = useState(0)

  const filtered = cat === 'All'
    ? techStackData
    : techStackData.filter(t => t.category === cat)

  const handleCat = (c) => { setCat(c); setKey(k => k + 1) }

  return (
    <section id="skills" style={{ padding: '5rem 0' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ marginBottom: '2.5rem' }}>
          <span style={{
            display: 'inline-block', padding: '0.3rem 1rem', borderRadius: 99,
            background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)',
            color: '#a78bfa', fontSize: '0.75rem', fontWeight: 700,
            letterSpacing: '0.15em', textTransform: 'uppercase',
          }}>
            Tech Stack
          </span>
          <h2 style={{
            fontSize: '3.25rem', fontWeight: 700, margin: '0.75rem 0 0',
            background: 'linear-gradient(135deg,#7c3aed,#00f5ff)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            lineHeight: 1.1,
          }}>
            Tools I work with
          </h2>
        </div>

        {/* Category filter tabs */}
        <div className="fade-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
          {CATS.map(c => (
            <button
              key={c}
              onClick={() => handleCat(c)}
              style={{
                padding: '0.4rem 1.1rem',
                borderRadius: 99,
                border: cat === c ? 'none' : '1px solid rgba(255,255,255,0.1)',
                background: cat === c
                  ? 'linear-gradient(135deg,#00f5ff,#7c3aed)'
                  : 'rgba(255,255,255,0.04)',
                color: cat === c ? '#0a0a0f' : '#94a3b8',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div key={key} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
          gap: '0.75rem',
        }}>
          {filtered.map((tech, i) => (
            <div
              key={tech.name}
              className="slide-in-stagger"
              style={{
                animationDelay: `${i * 0.04}s`,
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${tech.color}25`,
                borderRadius: 14,
                padding: '1rem',
                textAlign: 'center',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = `0 8px 24px ${tech.color}30`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = ''
                e.currentTarget.style.boxShadow = ''
              }}
            >
              {/* Icon */}
              <div style={{ fontSize: '1.8rem', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 36 }}>
                {tech.iconUrl
                  ? <img src={tech.iconUrl} alt={tech.name}
                      style={{
                        width: 32, height: 32, objectFit: 'contain',
                        filter: tech.color === '#ffffff' && !tech.iconUrl.includes('simpleicons')
                          ? 'brightness(0) invert(1)'
                          : 'none',
                      }}
                      loading="lazy" />
                  : <span>{tech.icon}</span>
                }
              </div>

              {/* Name */}
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#e2e8f0' }}>
                {tech.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
