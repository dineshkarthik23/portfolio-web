import { useState, useRef } from 'react'
import { Send, CheckCircle2, Rocket } from 'lucide-react'
import { FaEnvelope, FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import { contactData } from '@/utils/siteConfig'

const SOCIAL_LINKS = [
  { label:'Email',    href:'mailto:dheenuumavenkat@gmail.com',                   icon:FaEnvelope,   color:'#00f5ff'  },
  { label:'GitHub',   href:'https://github.com/dineshkarthik23',                  icon:FaGithub,     color:'#e2e8f0'  },
  { label:'LinkedIn', href:'https://www.linkedin.com/in/dinesh-karthik-v-252634290/', icon:FaLinkedinIn, color:'#0a66c2'  },
  { label:'Twitter',  href:'https://twitter.com/dkk23_',                  icon:FaXTwitter,   color:'#1d9bf0'  },
]

const INIT = { name:'', email:'', subject:'', message:'' }

export default function ContactSection() {
  const [fields, setFields] = useState(INIT)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const timerRef = useRef(null)

  const setField = (k) => (v) => setFields(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!fields.name.trim())    e.name    = 'Name is required'
    if (!fields.email.trim())   e.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(fields.email)) e.email = 'Enter a valid email'
    if (!fields.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStatus('sending')
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setStatus('success')
      setFields(INIT)
      timerRef.current = setTimeout(() => setStatus('idle'), 4500)
    }, 1800)
  }

  const inputStyle = (err) => ({
    width: '100%',
    background: 'rgba(255,255,255,0.03)',
    border: `1px solid ${err ? 'rgba(255,107,107,0.5)' : 'rgba(255,255,255,0.1)'}`,
    borderRadius: 10,
    padding: '0.75rem 1rem',
    color: '#e2e8f0',
    fontSize: '0.875rem',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
  })

  return (
    <section id="contact" style={{ padding:'5rem 0' }}>
      <div style={{ maxWidth:960, margin:'0 auto', padding:'0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign:'center', marginBottom:'3rem' }}>
          <span style={{
            display:'inline-block', padding:'0.3rem 1rem', borderRadius:99,
            background:'rgba(0,245,255,0.08)', border:'1px solid rgba(0,245,255,0.2)',
            color:'#00f5ff', fontSize:'0.75rem', fontWeight:700,
            letterSpacing:'0.15em', textTransform:'uppercase', marginBottom:'1rem',
          }}>
            Contact
          </span>
          <h2 style={{
            fontSize:'clamp(1.75rem,4vw,2.75rem)', fontWeight:800, margin:0,
            background:'linear-gradient(135deg,#00f5ff,#7c3aed)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>
            {contactData.heading}
          </h2>
          <p style={{ color:'#64748b', marginTop:'0.75rem' }}>{contactData.subheading}</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'minmax(0,1.2fr) minmax(260px,0.8fr)', gap:'1.5rem' }}>

          {/* ── Form ── */}
          <div className="fade-up" style={{
            background:'rgba(17,17,24,0.8)',
            border:'1px solid rgba(255,255,255,0.07)',
            borderRadius:18,
            padding:'2rem',
            backdropFilter:'blur(12px)',
          }}>
            {status === 'success' ? (
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1rem', padding:'3rem', textAlign:'center' }}>
                <CheckCircle2 size={52} color="#00ff88" />
                <h3 style={{ margin:0, color:'#e2e8f0' }}>Message Sent! 🎉</h3>
                <p style={{ color:'#64748b', margin:0, fontSize:'0.875rem' }}>
                  Thanks for reaching out. I'll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                  <div>
                    <input
                      placeholder="Your name"
                      value={fields.name}
                      onChange={e => setField('name')(e.target.value)}
                      style={inputStyle(errors.name)}
                      onFocus={e => (e.target.style.borderColor='rgba(0,245,255,0.4)')}
                      onBlur={e => (e.target.style.borderColor=errors.name?'rgba(255,107,107,0.5)':'rgba(255,255,255,0.1)')}
                    />
                    {errors.name && <p style={{ color:'#ff6b6b', fontSize:'0.72rem', margin:'4px 0 0' }}>{errors.name}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Your email"
                      value={fields.email}
                      onChange={e => setField('email')(e.target.value)}
                      style={inputStyle(errors.email)}
                      onFocus={e => (e.target.style.borderColor='rgba(0,245,255,0.4)')}
                      onBlur={e => (e.target.style.borderColor=errors.email?'rgba(255,107,107,0.5)':'rgba(255,255,255,0.1)')}
                    />
                    {errors.email && <p style={{ color:'#ff6b6b', fontSize:'0.72rem', margin:'4px 0 0' }}>{errors.email}</p>}
                  </div>
                </div>

                <input
                  placeholder="Subject (optional)"
                  value={fields.subject}
                  onChange={e => setField('subject')(e.target.value)}
                  style={inputStyle(false)}
                  onFocus={e => (e.target.style.borderColor='rgba(0,245,255,0.4)')}
                  onBlur={e => (e.target.style.borderColor='rgba(255,255,255,0.1)')}
                />

                <div>
                  <textarea
                    placeholder="Tell me about your project or idea…"
                    value={fields.message}
                    onChange={e => setField('message')(e.target.value)}
                    rows={5}
                    style={{ ...inputStyle(errors.message), resize:'none', minHeight:120 }}
                    onFocus={e => (e.target.style.borderColor='rgba(0,245,255,0.4)')}
                    onBlur={e => (e.target.style.borderColor=errors.message?'rgba(255,107,107,0.5)':'rgba(255,255,255,0.1)')}
                  />
                  {errors.message && <p style={{ color:'#ff6b6b', fontSize:'0.72rem', margin:'4px 0 0' }}>{errors.message}</p>}
                </div>

                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem', paddingTop:'0.5rem' }}>
                  <p style={{ margin:0, fontSize:'0.72rem', color:'#475569', fontWeight:600, letterSpacing:'0.05em', textTransform:'uppercase' }}>
                    {contactData.availability}
                  </p>
                  <button
                    type="submit"
                    disabled={status==='sending'}
                    style={{
                      display:'inline-flex', alignItems:'center', gap:'0.5rem',
                      padding:'0.65rem 1.5rem', borderRadius:99,
                      background: status==='sending'
                        ? 'rgba(124,58,237,0.5)'
                        : 'linear-gradient(135deg,#00f5ff,#7c3aed)',
                      border:'none', color:'#0a0a0f',
                      fontWeight:700, fontSize:'0.875rem',
                      cursor: status==='sending' ? 'not-allowed' : 'none',
                      transition:'opacity 0.2s, transform 0.2s',
                    }}
                    onMouseEnter={e => status!=='sending' && (e.currentTarget.style.transform='scale(1.03)')}
                    onMouseLeave={e => (e.currentTarget.style.transform='')}
                  >
                    {status==='sending' ? <><Rocket size={15} style={{ animation:'rocket-launch 0.9s ease-in-out infinite' }} /> Sending…</> : <><Send size={15} /> Send Message</>}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* ── Links ── */}
          <div className="fade-up fade-up-delay-2" style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
            {/* Available badge */}
            <div style={{
              display:'inline-flex', alignItems:'center', gap:'0.5rem',
              padding:'0.5rem 1rem', borderRadius:99,
              background:'rgba(0,255,136,0.08)',
              border:'1px solid rgba(0,255,136,0.25)',
              marginBottom:'0.5rem', alignSelf:'flex-start',
            }}>
              <span style={{
                width:8, height:8, borderRadius:'50%',
                background:'#00ff88', display:'inline-block',
                boxShadow:'0 0 8px #00ff88',
                animation:'terminal-blink 2s ease-in-out infinite',
              }} />
              <span style={{ color:'#00ff88', fontSize:'0.78rem', fontWeight:700 }}>Open to work</span>
            </div>

            {SOCIAL_LINKS.map(link => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  style={{
                    display:'flex', alignItems:'center', justifyContent:'space-between',
                    padding:'1rem 1.25rem', borderRadius:14,
                    background:'rgba(17,17,24,0.8)',
                    border:'1px solid rgba(255,255,255,0.07)',
                    backdropFilter:'blur(12px)',
                    color:'#e2e8f0',
                    textDecoration:'none',
                    cursor:'none',
                    transition:'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor=`${link.color}40`
                    e.currentTarget.style.background=`${link.color}08`
                    e.currentTarget.style.transform='translateX(4px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'
                    e.currentTarget.style.background='rgba(17,17,24,0.8)'
                    e.currentTarget.style.transform=''
                  }}
                >
                  <span style={{ display:'flex', alignItems:'center', gap:'0.75rem', fontSize:'0.9rem', fontWeight:600 }}>
                    <span style={{
                      width:36, height:36, borderRadius:10,
                      background:`${link.color}12`,
                      border:`1px solid ${link.color}25`,
                      display:'flex', alignItems:'center', justifyContent:'center',
                      color: link.color,
                    }}>
                      <Icon size={15} />
                    </span>
                    {link.label}
                  </span>
                  <span style={{ color: link.color, fontSize:'0.75rem', fontWeight:700 }}>→</span>
                </a>
              )
            })}

            {/* Email CTA */}
            <div style={{
              marginTop:'0.5rem',
              padding:'1rem 1.25rem',
              borderRadius:14,
              background:'rgba(0,245,255,0.04)',
              border:'1px solid rgba(0,245,255,0.15)',
            }}>
              <p style={{ margin:'0 0 0.25rem', fontSize:'0.65rem', color:'#475569', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em' }}>
                Direct email
              </p>
              <a href={`mailto:${contactData.email}`} style={{ color:'#00f5ff', fontSize:'0.8rem', fontWeight:600, wordBreak:'break-all' }}>
                {contactData.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media(max-width:640px){
          #contact > div > div:last-child { grid-template-columns:1fr !important; }
          #contact form > div:first-child { grid-template-columns:1fr !important; }
        }
      `}</style>
    </section>
  )
}
