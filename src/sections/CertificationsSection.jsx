import { certificationsData } from '@/utils/siteConfig'
import { ExternalLink } from 'lucide-react'

function CertCard({ cert, index }) {
  return (
    <div
      className="fade-up"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div
        style={{
          background: cert.bgColor,
          border: `1px solid ${cert.borderColor}`,
          borderRadius: 16,
          padding: '1.5rem',
          backdropFilter: 'blur(12px)',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-4px)'
          e.currentTarget.style.boxShadow = `0 12px 32px ${cert.color}20`
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = ''
          e.currentTarget.style.boxShadow = ''
        }}
      >
        {/* Icon + Issuer */}
        <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
          <div style={{
            width:42, height:42,
            borderRadius:10,
            background: cert.logoUrl ? `${cert.color}10` : `${cert.color}15`,
            border: `1px solid ${cert.color}30`,
            display:'flex', alignItems:'center', justifyContent:'center',
            flexShrink:0,
            padding: cert.logoUrl ? '7px' : 0,
            fontSize:'1.25rem',
          }}>
            {cert.logoUrl
              ? (
                <img
                  src={cert.logoUrl}
                  alt={cert.issuerShort}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: cert.issuerShort === 'IBM'
                      ? 'brightness(0) invert(1)'          /* white on dark bg */
                      : 'brightness(1.1) saturate(1.1)',   /* natural Cisco blue */
                  }}
                />
              )
              : cert.icon
            }
          </div>
          <div>
            <div style={{
              display:'inline-block',
              padding:'0.15rem 0.6rem',
              borderRadius:99,
              background:`${cert.color}15`,
              border:`1px solid ${cert.color}30`,
              color: cert.color,
              fontSize:'0.7rem',
              fontWeight:700,
              letterSpacing:'0.05em',
            }}>
              {cert.issuerShort}
            </div>
            <div style={{ color:'#64748b', fontSize:'0.72rem', marginTop:2 }}>{cert.date}</div>
          </div>
        </div>

        {/* Title */}
        <div style={{ flex:1 }}>
          <p style={{ margin:0, fontSize:'0.9rem', fontWeight:600, color:'#e2e8f0', lineHeight:1.5 }}>
            {cert.title}
          </p>
          <p style={{ margin:'0.25rem 0 0', fontSize:'0.78rem', color:'#64748b' }}>
            {cert.issuer}
          </p>
        </div>

        {/* Credential link */}
        <a
          href={cert.credentialUrl}
          target="_blank"
          rel="noreferrer"
          style={{
            display:'inline-flex', alignItems:'center', gap:'0.4rem',
            padding:'0.4rem 0.85rem',
            borderRadius:99,
            border:`1px solid ${cert.color}30`,
            background:`${cert.color}08`,
            color: cert.color,
            fontSize:'0.72rem',
            fontWeight:600,
            alignSelf:'flex-start',
            transition:'background 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = `${cert.color}20`)}
          onMouseLeave={e => (e.currentTarget.style.background = `${cert.color}08`)}
        >
          <ExternalLink size={11} />
          View Credential
        </a>
      </div>
    </div>
  )
}

export default function CertificationsSection() {
  return (
    <section id="certifications" style={{ padding:'5rem 0' }}>
      <div style={{ maxWidth:960, margin:'0 auto', padding:'0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign:'center', marginBottom:'3rem' }}>
          <span style={{
            display:'inline-block', padding:'0.3rem 1rem', borderRadius:99,
            background:'rgba(0,255,136,0.08)', border:'1px solid rgba(0,255,136,0.2)',
            color:'#00ff88', fontSize:'0.75rem', fontWeight:700,
            letterSpacing:'0.15em', textTransform:'uppercase', marginBottom:'1rem',
          }}>
            Certifications
          </span>
          <h2 style={{
            fontSize:'clamp(1.75rem,4vw,2.75rem)', fontWeight:800, margin:0,
            background:'linear-gradient(135deg,#00ff88,#00f5ff)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>
            Credentials & Achievements
          </h2>
        </div>

        {/* Grid */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))',
          gap:'1.25rem',
        }}>
          {certificationsData.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
