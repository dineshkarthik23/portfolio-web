import { certificationsData } from '@/utils/siteConfig'
import { ExternalLink } from 'lucide-react'

/* ── Brand logos ────────────────────────────────────────────────────
   IBM:   /logos/ibm.svg  (accurate 13-stripe file, transparent bg)
   Cisco: inline SVG component
────────────────────────────────────────────────────────────────────── */
function IBMLogo({ size = 32 }) {
  return (
    <img
      src="/logos/ibm.svg"
      alt="IBM"
      width={size}
      height={size}
      style={{ objectFit: 'contain', display: 'block' }}
    />
  )
}

function CiscoLogo({ size = 32 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 40"
      width={size}
      height={size * 0.4}
      aria-label="Cisco"
    >
      <g fill="#00a5de">
        <rect x="45" y="0"  width="10" height="10" rx="3"/>
        <rect x="30" y="4"  width="9"  height="8"  rx="2.5"/>
        <rect x="61" y="4"  width="9"  height="8"  rx="2.5"/>
        <rect x="16" y="7"  width="8"  height="6"  rx="2"/>
        <rect x="76" y="7"  width="8"  height="6"  rx="2"/>
        <rect x="3"  y="10" width="7"  height="4"  rx="1.5"/>
        <rect x="90" y="10" width="7"  height="4"  rx="1.5"/>
        <text
          x="50" y="38"
          fontFamily="Arial,Helvetica,sans-serif"
          fontSize="14" fontWeight="700"
          textAnchor="middle" letterSpacing="2"
          fill="#00a5de"
        >CISCO</text>
      </g>
    </svg>
  )
}

const LOGO_COMPONENTS = {
  IBM:   IBMLogo,
  Cisco: CiscoLogo,
}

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
            background: `${cert.color}12`,
            border: `1px solid ${cert.color}30`,
            display:'flex', alignItems:'center', justifyContent:'center',
            flexShrink:0,
            padding: '6px',
            fontSize:'1.25rem',
          }}>
            {(() => {
              const Logo = LOGO_COMPONENTS[cert.issuerShort]
              return Logo
                ? <Logo size={30} />
                : <span>{cert.icon}</span>
            })()}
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
