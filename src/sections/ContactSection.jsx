import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2, AlertCircle, Rocket } from 'lucide-react'

import SectionShell from '@/components/SectionShell'
import { contactLinks, contactData } from '@/utils/siteConfig'
import { fadeInUp, slideInLeft, slideInRight } from '@/utils/animations'
import { cn } from '@/utils/cn'

const MotionDiv = motion.div

// ── Floating label input ─────────────────────────────────────────
function FloatingInput({ id, label, type = 'text', multiline = false, value, onChange, error }) {
  const hasValue  = value.length > 0
  const Tag       = multiline ? 'textarea' : 'input'
  const baseClass = cn(
    'peer w-full rounded-xl border bg-panel/80 px-4 py-3 text-sm text-foreground outline-none transition-all duration-200',
    'placeholder-transparent',
    error
      ? 'border-neon-pink/60 focus:border-neon-pink focus:shadow-[0_0_0_3px_rgba(236,72,153,0.15)]'
      : 'border-border/60 focus:border-accent-blue/60 focus:shadow-[0_0_0_3px_rgba(0,240,255,0.1)]',
    multiline && 'resize-none min-h-[120px]',
  )

  return (
    <div className="relative">
      <Tag
        id={id}
        name={id}
        type={!multiline ? type : undefined}
        rows={multiline ? 5 : undefined}
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={baseClass}
      />
      <label
        htmlFor={id}
        className={cn(
          'pointer-events-none absolute left-4 transition-all duration-200 text-muted-foreground',
          hasValue
            ? '-top-2.5 bg-panel px-1.5 text-xs font-medium text-accent-blue rounded'
            : 'top-3 text-sm peer-focus:-top-2.5 peer-focus:bg-panel peer-focus:px-1.5 peer-focus:text-xs peer-focus:text-accent-blue peer-focus:font-medium peer-focus:rounded',
        )}
      >
        {label}
      </label>
      {error && (
        <p className="mt-1 flex items-center gap-1 text-xs text-neon-pink">
          <AlertCircle size={11} />
          {error}
        </p>
      )}
    </div>
  )
}

// ── Contact link card ─────────────────────────────────────────────
function ContactLinkCard({ link, index }) {
  const Icon = link.icon
  return (
    <MotionDiv
      variants={fadeInUp}
      custom={index}
      className="group"
    >
      <a
        href={link.href}
        target={link.href.startsWith('http') ? '_blank' : undefined}
        rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
        className="flex items-center justify-between rounded-2xl border border-border/60 bg-panel/80 px-5 py-4 transition-all duration-200 hover:border-accent-blue/40 hover:shadow-glow-sm backdrop-blur"
      >
        <span className="inline-flex items-center gap-3 text-sm font-medium text-foreground">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-muted text-foreground transition group-hover:border-accent-blue/40 group-hover:text-accent-blue">
            <Icon size={15} />
          </span>
          {link.label}
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-blue">
          Connect →
        </span>
      </a>
    </MotionDiv>
  )
}

// ── Main ─────────────────────────────────────────────────────────
const INIT = { name: '', email: '', subject: '', message: '' }
const ERRORS_INIT = {}

export default function ContactSection() {
  const [fields, setFields]     = useState(INIT)
  const [errors, setErrors]     = useState(ERRORS_INIT)
  const [status, setStatus]     = useState('idle') // idle | sending | success | error
  const timerRef                = useRef(null)

  function setField(key) {
    return (val) => setFields((f) => ({ ...f, [key]: val }))
  }

  function validate() {
    const errs = {}
    if (!fields.name.trim())    errs.name    = 'Name is required'
    if (!fields.email.trim())   errs.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(fields.email)) errs.email = 'Please enter a valid email'
    if (!fields.message.trim()) errs.message = 'Message is required'
    return errs
  }

  const RECIPIENT = 'dheenuumavenkat@gmail.com'

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setStatus('sending')

    // Build mailto: URL with form data so the user's email client opens pre-filled
    const subject = encodeURIComponent(
      fields.subject.trim() || `Portfolio Contact from ${fields.name.trim()}`
    )
    const body = encodeURIComponent(
      `Name: ${fields.name.trim()}\nFrom: ${fields.email.trim()}\n\n${fields.message.trim()}`
    )
    window.location.href = `mailto:${RECIPIENT}?subject=${subject}&body=${body}`

    // Mark success and reset the form after a short delay
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setStatus('success')
      setFields(INIT)
      timerRef.current = setTimeout(() => setStatus('idle'), 4000)
    }, 600)
  }

  return (
    <SectionShell
      id="contact"
      eyebrow="Contact"
      title={contactData.heading}
      description={contactData.subheading}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">

        {/* ── Form ── */}
        <MotionDiv
          variants={slideInLeft}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-2xl border border-border/60 bg-panel/80 p-6 backdrop-blur xl:p-8"
        >
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center gap-4 py-12 text-center"
              >
                <CheckCircle2 size={52} className="text-neon-lime" />
                <h3 className="text-xl font-semibold text-foreground">Message sent! 🎉</h3>
                <p className="text-sm text-muted-foreground">
                  Thanks for reaching out. I'll be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <FloatingInput
                    id="name"
                    label="Your name"
                    value={fields.name}
                    onChange={setField('name')}
                    error={errors.name}
                  />
                  <FloatingInput
                    id="email"
                    label="Your email"
                    type="email"
                    value={fields.email}
                    onChange={setField('email')}
                    error={errors.email}
                  />
                </div>
                <FloatingInput
                  id="subject"
                  label="Subject (optional)"
                  value={fields.subject}
                  onChange={setField('subject')}
                />
                <FloatingInput
                  id="message"
                  label="Tell me about your project or idea…"
                  multiline
                  value={fields.message}
                  onChange={setField('message')}
                  error={errors.message}
                />

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {contactData.availability}
                  </p>

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileTap={{ scale: 0.97 }}
                    className={cn(
                      'relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold text-background transition-all duration-300',
                      status === 'sending'
                        ? 'bg-accent-purple cursor-not-allowed'
                        : 'bg-gradient-to-r from-accent-blue to-accent-purple hover:shadow-glow-md',
                    )}
                  >
                    {status === 'sending' ? (
                      <>
                        <Rocket size={15} className="animate-rocket" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </MotionDiv>

        {/* ── Contact links ── */}
        <MotionDiv
          variants={slideInRight}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-3"
        >
          {/* Availability badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neon-lime/30 bg-neon-lime/10 px-4 py-2 text-xs font-semibold text-neon-lime">
            <span className="h-2 w-2 rounded-full bg-neon-lime animate-pulse" />
            Open to work
          </div>

          {contactLinks.map((link, i) => (
            <ContactLinkCard key={link.label} link={link} index={i} />
          ))}

          {/* Email CTA box */}
          <div className="mt-4 rounded-2xl border border-accent-blue/20 bg-accent-blue/5 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">Direct email</p>
            <a
              href={`mailto:${contactData.email}`}
              className="text-sm font-semibold text-accent-blue hover:underline break-all"
            >
              {contactData.email}
            </a>
          </div>
        </MotionDiv>
      </div>
    </SectionShell>
  )
}
