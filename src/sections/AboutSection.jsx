import { ArrowUpRight, Download } from 'lucide-react'
import { aboutData } from '@/utils/siteConfig'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-hairline py-16 md:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left editorial index column */}
        <div className="lg:col-span-4 fade-up flex flex-col gap-5">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 500,
                color: 'var(--accent-clay-deep)',
              }}
            >
              01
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
              About Me
            </span>
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 'clamp(1.85rem, 3.4vw, 2.5rem)',
              fontWeight: 600,
              letterSpacing: '-0.025em',
              lineHeight: 1.12,
              color: 'var(--text-primary)',
            }}
          >
            Crafting digital experiences
          </h2>

          <div
            aria-hidden="true"
            style={{
              width: 44,
              height: 2,
              backgroundColor: 'var(--accent-sage)',
            }}
          />

          <p
            style={{
              margin: 0,
              fontSize: '0.875rem',
              lineHeight: 1.6,
              color: 'var(--text-secondary)',
            }}
          >
            B.Tech · Computer &amp; Communication Engineering · Amrita Vishwa Vidyapeetham
          </p>

          {/* Resume actions */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', paddingTop: '0.25rem' }}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.95rem',
                borderRadius: 6,
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                fontSize: '0.8125rem',
                fontWeight: 500,
                transition: 'border-color 0.2s ease, background-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-sage)'
                e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-strong)'
                e.currentTarget.style.backgroundColor = 'var(--bg-elevated)'
              }}
            >
              View Resume <ArrowUpRight size={13} style={{ color: 'var(--accent-sage-deep)' }} />
            </a>

            <a
              href="/resume.pdf"
              download="Dinesh_Karthik_Resume.pdf"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.95rem',
                borderRadius: 6,
                backgroundColor: 'var(--accent-sage-soft)',
                border: '1px solid var(--border-hairline)',
                color: 'var(--accent-sage-deep)',
                fontSize: '0.8125rem',
                fontWeight: 600,
                transition: 'background-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--accent-sage-soft)'
              }}
            >
              <Download size={13} /> Download
            </a>
          </div>
        </div>

        {/* Right editorial copy & structured metrics */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="fade-up fade-up-delay-1 flex flex-col gap-5">
            {aboutData.bio.map((para, i) => (
              <p
                key={i}
                style={{
                  margin: 0,
                  fontSize: i === 0 ? '1.1875rem' : '1.03125rem',
                  fontWeight: i === 0 ? 500 : 400,
                  lineHeight: 1.72,
                  color: i === 0 ? 'var(--text-primary)' : 'var(--text-body-muted)',
                  borderLeft: i === 0 ? '2px solid var(--accent-sage)' : 'none',
                  paddingLeft: i === 0 ? '1.25rem' : 0,
                }}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Key facts strip */}
          <div
            className="fade-up fade-up-delay-2 grid grid-cols-2 sm:grid-cols-4"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 8,
              overflow: 'hidden',
            }}
          >
            {aboutData.stats.map((stat, idx) => (
              <div
                key={stat.label}
                style={{
                  padding: '1.15rem 1.25rem',
                  borderRight: idx < aboutData.stats.length - 1 ? '1px solid var(--border-hairline)' : 'none',
                  borderBottom: '1px solid transparent',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.3rem',
                }}
              >
                <span
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                    color: 'var(--text-primary)',
                    lineHeight: 1.1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--text-secondary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
