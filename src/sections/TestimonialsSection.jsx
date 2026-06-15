import { testimonialsData } from '@/utils/siteConfig'

function TestimonialCard({ t, index }) {
  return (
    <div
      className="fade-up"
      style={{ animationDelay:`${index * 0.15}s` }}
    >
      <div style={{
        background: 'rgba(17,17,24,0.8)',
        border: `1px solid rgba(255,255,255,0.07)`,
        borderTop: `3px solid ${t.color}`,
        borderRadius: 18,
        padding: '2rem',
        backdropFilter: 'blur(12px)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = `0 16px 48px ${t.color}15`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = ''
        e.currentTarget.style.boxShadow = ''
      }}
      >
        {/* Decorative quote mark */}
        <span style={{
          position: 'absolute',
          top: '1rem', right: '1.5rem',
          fontSize: '5rem',
          lineHeight: 1,
          color: `${t.color}12`,
          fontFamily: 'Georgia, serif',
          userSelect: 'none',
          pointerEvents: 'none',
        }}>
          "
        </span>

        {/* Quote */}
        <p style={{
          margin: 0,
          fontSize: '0.92rem',
          lineHeight: 1.8,
          color: '#cbd5e1',
          fontStyle: 'italic',
          flex: 1,
          position: 'relative',
          zIndex: 1,
        }}>
          "{t.quote}"
        </p>

        {/* Author */}
        <div style={{ display:'flex', alignItems:'center', gap:'0.85rem' }}>
          <div style={{
            width:42, height:42,
            borderRadius:'50%',
            background: t.bgColor,
            border: `2px solid ${t.color}50`,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:'0.85rem',
            fontWeight:800,
            color: t.color,
            flexShrink:0,
          }}>
            {t.initials}
          </div>
          <div>
            <div style={{ fontWeight:700, fontSize:'0.9rem', color:'#e2e8f0' }}>{t.name}</div>
            <div style={{ fontSize:'0.75rem', color:'#64748b', marginTop:1 }}>{t.role}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" style={{ padding:'5rem 0' }}>
      <div style={{ maxWidth:1000, margin:'0 auto', padding:'0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign:'center', marginBottom:'3rem' }}>
          <span style={{
            display:'inline-block', padding:'0.3rem 1rem', borderRadius:99,
            background:'rgba(124,58,237,0.08)', border:'1px solid rgba(124,58,237,0.2)',
            color:'#7c3aed', fontSize:'0.75rem', fontWeight:700,
            letterSpacing:'0.15em', textTransform:'uppercase', marginBottom:'1rem',
          }}>
            Testimonials
          </span>
          <h2 style={{
            fontSize:'clamp(1.75rem,4vw,2.75rem)', fontWeight:800, margin:0,
            background:'linear-gradient(135deg,#7c3aed,#00f5ff)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>
            What People Say
          </h2>
          <p style={{ color:'#64748b', marginTop:'0.75rem' }}>
            Kind words from colleagues, mentors, and clients.
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',
          gap:'1.25rem',
        }}>
          {testimonialsData.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
