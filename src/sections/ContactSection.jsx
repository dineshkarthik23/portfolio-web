import { useEffect, useRef, useState } from 'react'
import { Send, CheckCircle2, ArrowUpRight, Loader2 } from 'lucide-react'
import { contactData, contactLinks } from '@/utils/siteConfig'

const INIT = { name: '', email: '', subject: '', message: '' }

export default function ContactSection() {
  const [fields, setFields] = useState(INIT)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const timerRef = useRef(null)

  useEffect(() => () => {
    clearTimeout(timerRef.current)
  }, [])

  const setField = (k) => (v) => setFields((f) => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!fields.name.trim()) e.name = 'Name is required'
    if (!fields.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(fields.email)) e.email = 'Enter a valid email'
    if (!fields.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setErrors({})
    setStatus('sending')
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setStatus('success')
      setFields(INIT)
      timerRef.current = setTimeout(() => setStatus('idle'), 4500)
    }, 1400)
  }

  const inputStyle = (err) => ({
    width: '100%',
    backgroundColor: 'var(--bg-primary)',
    border: `1px solid ${err ? 'var(--danger)' : 'var(--border-hairline)'}`,
    borderRadius: 6,
    padding: '0.75rem 0.9rem',
    color: 'var(--text-primary)',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s ease, background-color 0.2s ease',
    boxSizing: 'border-box',
  })

  const labelStyle = {
    display: 'block',
    marginBottom: '0.35rem',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    fontWeight: 500,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--text-secondary)',
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-hairline py-16 md:py-24"
    >
      <div
        style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-hairline)',
          borderRadius: 12,
          padding: 'clamp(1.5rem, 4vw, 3rem)',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Callout & Links */}
          <div className="lg:col-span-5 fade-up flex flex-col gap-6">
            <div className="space-y-3">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: 'var(--accent-clay-deep)',
                  }}
                >
                  05
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Contact
                </span>
              </div>

              <h2
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.5rem)',
                  fontWeight: 600,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.12,
                  color: 'var(--text-primary)',
                }}
              >
                {contactData.heading}
              </h2>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.975rem',
                  lineHeight: 1.65,
                  color: 'var(--text-body-muted)',
                }}
              >
                {contactData.subheading}
              </p>
            </div>

            {/* Availability pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.35rem 0.8rem',
                borderRadius: 999,
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-hairline)',
                alignSelf: 'flex-start',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-sage)',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  color: 'var(--accent-sage-deep)',
                }}
              >
                Open to work · {contactData.availability}
              </span>
            </div>

            {/* Direct email highlight */}
            <div
              style={{
                padding: '1rem 1.15rem',
                borderRadius: 8,
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <p
                style={{
                  margin: '0 0 0.25rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--text-secondary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}
              >
                Direct Email
              </p>
              <a
                href={`mailto:${contactData.email}`}
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  wordBreak: 'break-all',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-sage-deep)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
              >
                {contactData.email}
              </a>
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {contactLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem 1rem',
                      borderRadius: 8,
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-hairline)',
                      color: 'var(--text-primary)',
                      transition: 'border-color 0.2s ease, transform 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--accent-sage)'
                      e.currentTarget.style.transform = 'translateX(3px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-hairline)'
                      e.currentTarget.style.transform = ''
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.7rem',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                      }}
                    >
                      <Icon size={14} style={{ color: 'var(--accent-sage-deep)' }} />
                      {link.label}
                    </span>
                    <ArrowUpRight size={14} style={{ color: 'var(--text-secondary)' }} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right Form Card */}
          <div
            className="lg:col-span-7 fade-up fade-up-delay-1"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 10,
              padding: 'clamp(1.25rem, 3vw, 2rem)',
              boxShadow: 'var(--shadow-subtle)',
            }}
          >
            {status === 'success' ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.85rem',
                  padding: '3.5rem 1.5rem',
                  textAlign: 'center',
                }}
              >
                <CheckCircle2 size={44} style={{ color: 'var(--accent-sage)' }} />
                <h3
                  style={{
                    margin: 0,
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                  }}
                >
                  Message received
                </h3>
                <p
                  style={{
                    margin: 0,
                    maxWidth: '38ch',
                    fontSize: '0.9rem',
                    color: 'var(--text-body-muted)',
                    lineHeight: 1.6,
                  }}
                >
                  Thanks for reaching out. I will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" style={labelStyle}>
                      Name
                    </label>
                    <input
                      id="contact-name"
                      placeholder="Your name"
                      value={fields.name}
                      onChange={(e) => setField('name')(e.target.value)}
                      style={inputStyle(errors.name)}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'var(--accent-sage)'
                        e.target.style.backgroundColor = 'var(--bg-elevated)'
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = errors.name
                          ? 'var(--danger)'
                          : 'var(--border-hairline)'
                        e.target.style.backgroundColor = 'var(--bg-primary)'
                      }}
                    />
                    {errors.name && (
                      <p style={{ color: 'var(--danger)', fontSize: '0.75rem', margin: '0.3rem 0 0' }}>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" style={labelStyle}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={fields.email}
                      onChange={(e) => setField('email')(e.target.value)}
                      style={inputStyle(errors.email)}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'var(--accent-sage)'
                        e.target.style.backgroundColor = 'var(--bg-elevated)'
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = errors.email
                          ? 'var(--danger)'
                          : 'var(--border-hairline)'
                        e.target.style.backgroundColor = 'var(--bg-primary)'
                      }}
                    />
                    {errors.email && (
                      <p style={{ color: 'var(--danger)', fontSize: '0.75rem', margin: '0.3rem 0 0' }}>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" style={labelStyle}>
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    placeholder="Project inquiry, internship, or collaboration"
                    value={fields.subject}
                    onChange={(e) => setField('subject')(e.target.value)}
                    style={inputStyle(false)}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--accent-sage)'
                      e.target.style.backgroundColor = 'var(--bg-elevated)'
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--border-hairline)'
                      e.target.style.backgroundColor = 'var(--bg-primary)'
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" style={labelStyle}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell me about your project or idea…"
                    value={fields.message}
                    onChange={(e) => setField('message')(e.target.value)}
                    rows={5}
                    style={{
                      ...inputStyle(errors.message),
                      resize: 'vertical',
                      minHeight: 130,
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--accent-sage)'
                      e.target.style.backgroundColor = 'var(--bg-elevated)'
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = errors.message
                        ? 'var(--danger)'
                        : 'var(--border-hairline)'
                      e.target.style.backgroundColor = 'var(--bg-primary)'
                    }}
                  />
                  {errors.message && (
                    <p style={{ color: 'var(--danger)', fontSize: '0.75rem', margin: '0.3rem 0 0' }}>
                      {errors.message}
                    </p>
                  )}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    paddingTop: '0.35rem',
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {contactData.availability}
                  </p>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem 1.5rem',
                      borderRadius: 6,
                      backgroundColor:
                        status === 'sending' ? 'var(--accent-sage)' : 'var(--text-primary)',
                      border: 'none',
                      color: 'var(--bg-primary)',
                      fontWeight: 500,
                      fontSize: '0.9rem',
                      cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                      transition: 'background-color 0.2s ease, transform 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      if (status !== 'sending') {
                        e.currentTarget.style.backgroundColor = 'var(--accent-sage-deep)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (status !== 'sending') {
                        e.currentTarget.style.backgroundColor = 'var(--text-primary)'
                      }
                    }}
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={15} className="animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        <Send size={15} /> Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
