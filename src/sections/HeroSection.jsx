import { useEffect, useState } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import { heroData, contactData } from '@/utils/siteConfig'

function TypewriterRoles({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState(roles[0] ?? '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex] ?? ''
    let timer

    if (!deleting && displayed.length < current.length) {
      timer = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1))
      }, 65)
    } else if (!deleting && displayed.length === current.length) {
      timer = setTimeout(() => {
        setDeleting(true)
      }, 2200)
    } else if (deleting && displayed.length > 0) {
      timer = setTimeout(() => {
        setDisplayed(displayed.slice(0, -1))
      }, 35)
    } else {
      timer = setTimeout(() => {
        setDeleting(false)
        setRoleIndex((i) => (i + 1) % roles.length)
      }, 180)
    }

    return () => clearTimeout(timer)
  }, [displayed, deleting, roleIndex, roles])

  return (
    <span style={{ color: 'var(--accent-sage-deep)', fontWeight: 500 }}>
      {displayed}
      <span
        aria-hidden="true"
        style={{
          display: 'inline-block',
          width: 2,
          height: '0.95em',
          backgroundColor: 'var(--accent-clay)',
          marginLeft: 4,
          verticalAlign: 'text-bottom',
          animation: 'editorial-caret 1.05s step-end infinite',
        }}
      />
    </span>
  )
}

function ArchitectureSchematic() {
  return (
    <div
      style={{
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid var(--border-hairline)',
        borderRadius: 10,
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      {/* Top spec header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: '0.75rem',
          borderBottom: '1px solid var(--border-hairline)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--text-secondary)',
          }}
        >
          SYS / ARCHITECTURE.SPEC
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: 'var(--accent-sage-deep)',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: 'var(--accent-sage)',
            }}
          />
          ONLINE
        </span>
      </div>

      {/* Minimalist Swiss-style engineering schematic SVG */}
      <div
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-hairline)',
          borderRadius: 8,
          padding: '1rem',
        }}
      >
        <svg
          viewBox="0 0 360 156"
          width="100%"
          height="auto"
          role="img"
          aria-label="Software architecture layers diagram: interface, services, and data"
          style={{ display: 'block' }}
        >
          {/* Subtle architectural grid lines */}
          <line x1="0" y1="52" x2="360" y2="52" stroke="var(--bg-secondary)" strokeWidth="1" />
          <line x1="0" y1="104" x2="360" y2="104" stroke="var(--bg-secondary)" strokeWidth="1" />
          <line x1="120" y1="0" x2="120" y2="156" stroke="var(--bg-secondary)" strokeWidth="1" />
          <line x1="240" y1="0" x2="240" y2="156" stroke="var(--bg-secondary)" strokeWidth="1" />

          {/* Connecting bus lines */}
          <path
            d="M 102 48 L 138 48 M 222 48 L 258 48 M 180 74 L 180 98"
            stroke="var(--text-secondary)"
            strokeWidth="1.25"
            fill="none"
          />
          <circle cx="138" cy="48" r="2.5" fill="var(--accent-sage)" />
          <circle cx="222" cy="48" r="2.5" fill="var(--accent-clay)" />
          <circle cx="180" cy="98" r="2.5" fill="var(--text-primary)" />

          {/* Node 01: Client */}
          <rect
            x="14"
            y="22"
            width="88"
            height="52"
            rx="5"
            fill="var(--bg-primary)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <rect x="14" y="22" width="88" height="4" rx="2" fill="var(--accent-sage)" />
          <text
            x="24"
            y="43"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill="var(--text-secondary)"
          >
            01 / CLIENT
          </text>
          <text
            x="24"
            y="59"
            fontFamily="Inter, sans-serif"
            fontSize="10.5"
            fontWeight="600"
            fill="var(--text-primary)"
          >
            React · Flutter
          </text>

          {/* Node 02: Core Services */}
          <rect
            x="138"
            y="22"
            width="84"
            height="52"
            rx="5"
            fill="var(--bg-primary)"
            stroke="var(--text-primary)"
            strokeWidth="1.25"
          />
          <text
            x="148"
            y="43"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill="var(--accent-clay-deep)"
          >
            02 / CORE
          </text>
          <text
            x="148"
            y="59"
            fontFamily="Inter, sans-serif"
            fontSize="10.5"
            fontWeight="600"
            fill="var(--text-primary)"
          >
            Go · Node API
          </text>

          {/* Node 03: Persistence */}
          <rect
            x="258"
            y="22"
            width="88"
            height="52"
            rx="5"
            fill="var(--bg-primary)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <rect x="258" y="22" width="88" height="4" rx="2" fill="var(--accent-clay)" />
          <text
            x="268"
            y="43"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill="var(--text-secondary)"
          >
            03 / STORE
          </text>
          <text
            x="268"
            y="59"
            fontFamily="Inter, sans-serif"
            fontSize="10.5"
            fontWeight="600"
            fill="var(--text-primary)"
          >
            SQL · Redis
          </text>

          {/* Node 04: Edge & Systems */}
          <rect
            x="92"
            y="98"
            width="176"
            height="40"
            rx="5"
            fill="var(--accent-sage-soft)"
            stroke="var(--accent-sage)"
            strokeWidth="1"
          />
          <text
            x="106"
            y="115"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill="var(--accent-sage-deep)"
          >
            04 / INFRA &amp; EMBEDDED
          </text>
          <text
            x="106"
            y="129"
            fontFamily="Inter, sans-serif"
            fontSize="10"
            fontWeight="600"
            fill="var(--text-primary)"
          >
            Docker · AWS · ESP32 IoT
          </text>
        </svg>
      </div>

      {/* Spec key-value table */}
      <dl
        style={{
          margin: 0,
          display: 'grid',
          gridTemplateColumns: 'auto 1fr',
          gap: '0.55rem 1.25rem',
          fontSize: '0.8125rem',
        }}
      >
        <dt
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          Education
        </dt>
        <dd style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 500 }}>
          B.Tech CCE · Amrita Vishwa Vidyapeetham
        </dd>

        <dt
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          Focus
        </dt>
        <dd style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 500 }}>
          Full-Stack, Systems &amp; Mobile Apps
        </dd>

        <dt
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          Class
        </dt>
        <dd style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 500 }}>
          Graduating 2027 · IST Timezone
        </dd>
      </dl>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="pt-8 pb-16 md:pt-12 md:pb-24"
    >
      {/* Top Swiss editorial ledger strip */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid var(--border-hairline)',
          marginBottom: 'clamp(2.25rem, 5vw, 4rem)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >

        </span>

        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.28rem 0.75rem',
            borderRadius: 999,
            backgroundColor: 'var(--accent-sage-soft)',
            border: '1px solid var(--border-hairline)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            fontWeight: 500,
            color: 'var(--accent-sage-deep)',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: 'var(--accent-sage)',
            }}
          />
          {contactData.availability}
        </span>
      </div>

      {/* Asymmetric two-column Hero grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left editorial intro */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div>
            <p
              style={{
                margin: '0 0 0.75rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8125rem',
                fontWeight: 500,
                color: 'var(--accent-clay-deep)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {heroData.greeting}
            </p>

            <h1
              style={{
                margin: 0,
                fontSize: 'clamp(2.85rem, 6.8vw, 5.15rem)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                lineHeight: 0.98,
                letterSpacing: '-0.035em',
              }}
            >
              {heroData.name}
            </h1>

            <div
              style={{
                marginTop: '1rem',
                fontSize: 'clamp(1.2rem, 2.4vw, 1.55rem)',
                minHeight: '2.1rem',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <TypewriterRoles roles={heroData.roles} />
            </div>
          </div>

          <p
            style={{
              margin: 0,
              maxWidth: '52ch',
              fontSize: '1.09375rem',
              lineHeight: 1.7,
              color: 'var(--text-body-muted)',
            }}
          >
            {heroData.bio}
          </p>

          {/* Actions */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '0.35rem' }}>
            <a
              href={heroData.ctaPrimary.href}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.8rem 1.5rem',
                borderRadius: 6,
                backgroundColor: 'var(--text-primary)',
                color: 'var(--bg-primary)',
                fontWeight: 500,
                fontSize: '0.9375rem',
                transition: 'background-color 0.2s ease, transform 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--accent-sage-deep)'
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--text-primary)'
                e.currentTarget.style.transform = ''
              }}
            >
              {heroData.ctaPrimary.label}
              <ArrowRight size={16} />
            </a>

            <a
              href={heroData.ctaSecondary.href}
              download="Dinesh_Karthik_Resume.pdf"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.8rem 1.4rem',
                borderRadius: 6,
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                fontWeight: 500,
                fontSize: '0.9375rem',
                transition: 'border-color 0.2s ease, background-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
                e.currentTarget.style.borderColor = 'var(--accent-sage)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-elevated)'
                e.currentTarget.style.borderColor = 'var(--border-strong)'
              }}
            >
              <Download size={15} style={{ color: 'var(--accent-sage-deep)' }} />
              {heroData.ctaSecondary.label}
            </a>
          </div>
        </div>

        {/* Right software engineering visual */}
        <div className="lg:col-span-5">
          <ArchitectureSchematic />
        </div>
      </div>
    </section>
  )
}
