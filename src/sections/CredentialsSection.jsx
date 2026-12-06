import { useState, useEffect, useMemo } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { certificationsData } from '@/utils/siteConfig'

/* ── Brand logos ─────────────────────────────────────────────────── */
function IBMLogo({ size = 26 }) {
  return (
    <img
      src="https://api.iconify.design/logos:ibm.svg"
      alt="IBM"
      width={size}
      height={size}
      style={{ objectFit: 'contain', display: 'block' }}
    />
  )
}

function CiscoLogo({ size = 30 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 40"
      width={size}
      height={size * 0.4}
      aria-label="Cisco"
    >
      <g fill="var(--cisco-blue)">
        <rect x="45" y="0" width="10" height="10" rx="3" />
        <rect x="30" y="4" width="9" height="8" rx="2.5" />
        <rect x="61" y="4" width="9" height="8" rx="2.5" />
        <rect x="16" y="7" width="8" height="6" rx="2" />
        <rect x="76" y="7" width="8" height="6" rx="2" />
        <rect x="3" y="10" width="7" height="4" rx="1.5" />
        <rect x="90" y="10" width="7" height="4" rx="1.5" />
        <text
          x="50"
          y="38"
          fontFamily="Inter, Arial, sans-serif"
          fontSize="14"
          fontWeight="700"
          textAnchor="middle"
          letterSpacing="2"
          fill="var(--cisco-blue)"
        >
          CISCO
        </text>
      </g>
    </svg>
  )
}

const LOGOS = { IBM: IBMLogo, Cisco: CiscoLogo }

/* ── GitHub heatmap ─────────────────────────────────────────────── */
const GH_USER = 'dineshkarthik23'

function useGitHubContributions() {
  const [data, setData] = useState(null)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${GH_USER}?y=last`)
      .then((r) => r.json())
      .then((json) => {
        const days = (json.contributions ?? []).map((d) => ({
          date: new Date(d.date + 'T00:00:00'),
          count: d.count ?? 0,
          level: d.level ?? 0,
        }))
        setData(days)
        setTotal(json.total?.lastYear ?? 0)
      })
      .catch(() => {})
  }, [])

  return { days: data, total }
}

const LEVEL_COLORS = {
  0: 'var(--gh-level-0)',
  1: 'var(--gh-level-1)',
  2: 'var(--gh-level-2)',
  3: 'var(--gh-level-3)',
  4: 'var(--gh-level-4)',
}
const CELL = 12
const GAP = 3
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function buildWeeks(days) {
  if (!days?.length) return []
  const firstDay = days[0].date.getDay()
  const padded = [...Array.from({ length: firstDay }, () => null), ...days]
  const weeks = []
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7)
    while (slice.length < 7) slice.push(null)
    weeks.push(slice)
    if (weeks.length >= 53) break
  }
  return weeks
}

function monthLabels(weeks) {
  const out = []
  let last = -1
  weeks.forEach((week, wi) => {
    const d = week.find(Boolean)
    if (!d) return
    const m = d.date.getMonth()
    if (m !== last) {
      out.push({ m, wi })
      last = m
    }
  })
  return out
}

function MiniHeatmap({ days, total }) {
  const [tip, setTip] = useState(null)
  const weeks = useMemo(() => buildWeeks(days), [days])
  const labels = useMemo(() => monthLabels(weeks), [weeks])
  const DAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', '']

  if (!days) {
    return (
      <div
        style={{
          color: 'var(--text-secondary)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8125rem',
          padding: '1rem 0',
        }}
      >
        Loading GitHub contribution history…
      </div>
    )
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          marginBottom: '1rem',
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: '0.9375rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
          }}
        >
          {total} contributions in the last year
        </p>

        <a
          href={`https://github.com/${GH_USER}`}
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            fontWeight: 500,
            color: 'var(--accent-sage-deep)',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--accent-sage-deep)')}
        >
          @{GH_USER} <ArrowUpRight size={13} />
        </a>
      </div>

      <div style={{ display: 'inline-block' }}>
        {/* Month labels */}
        <div
          style={{
            display: 'flex',
            marginLeft: 32,
            marginBottom: 6,
            position: 'relative',
            height: 16,
          }}
        >
          {labels.map(({ m, wi }) => (
            <span
              key={`${m}-${wi}`}
              style={{
                position: 'absolute',
                left: wi * (CELL + GAP),
                fontSize: 11,
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {MONTHS[m]}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          {/* Day labels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: GAP, width: 24 }}>
            {DAY_LABELS.map((l, i) => (
              <div
                key={i}
                style={{
                  height: CELL,
                  fontSize: 10,
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-mono)',
                  lineHeight: `${CELL}px`,
                  textAlign: 'right',
                }}
              >
                {l}
              </div>
            ))}
          </div>

          {/* Cells */}
          <div style={{ display: 'flex', gap: GAP }}>
            {weeks.map((week, wi) => (
              <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: GAP }}>
                {week.map((day, di) => (
                  <div
                    key={di}
                    style={{
                      width: CELL,
                      height: CELL,
                      borderRadius: 2,
                      backgroundColor: !day
                        ? 'transparent'
                        : LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0],
                      outline: day ? '1px solid rgba(36, 41, 35, 0.05)' : 'none',
                      cursor: day ? 'crosshair' : 'default',
                    }}
                    onMouseEnter={
                      day
                        ? (e) => {
                            const r = e.currentTarget.getBoundingClientRect()
                            setTip({
                              count: day.count,
                              date: day.date,
                              x: r.left + CELL / 2,
                              y: r.top,
                            })
                          }
                        : undefined
                    }
                    onMouseLeave={day ? () => setTip(null) : undefined}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            marginTop: 10,
            justifyContent: 'flex-end',
          }}
        >
          <span
            style={{
              fontSize: 11,
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)',
              marginRight: 2,
            }}
          >
            Less
          </span>
          {[0, 1, 2, 3, 4].map((l) => (
            <div
              key={l}
              style={{
                width: CELL,
                height: CELL,
                borderRadius: 2,
                backgroundColor: LEVEL_COLORS[l],
                outline: '1px solid rgba(36, 41, 35, 0.06)',
              }}
            />
          ))}
          <span
            style={{
              fontSize: 11,
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)',
              marginLeft: 2,
            }}
          >
            More
          </span>
        </div>
      </div>

      {/* Tooltip */}
      {tip && (
        <div
          style={{
            position: 'fixed',
            top: tip.y - 44,
            left: Math.max(12, tip.x - 75),
            backgroundColor: 'var(--text-primary)',
            borderRadius: 6,
            padding: '6px 10px',
            fontSize: 12,
            color: 'var(--bg-primary)',
            pointerEvents: 'none',
            zIndex: 9999,
            whiteSpace: 'nowrap',
            boxShadow: 'var(--shadow-card-hover)',
          }}
        >
          <strong style={{ color: 'var(--tooltip-highlight)' }}>
            {tip.count} contribution{tip.count !== 1 ? 's' : ''}
          </strong>
          {' on '}
          {tip.date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </div>
      )}
    </div>
  )
}

/* ── Main ────────────────────────────────────────────────────────── */
export default function CredentialsSection() {
  const { days, total } = useGitHubContributions()

  return (
    <section
      id="credentials"
      className="scroll-mt-24 border-t border-hairline py-16 md:py-24"
    >
      {/* Heading */}
      <div className="fade-up space-y-3 mb-10">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 500,
              color: 'var(--accent-clay-deep)',
            }}
          >
            04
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
            Credentials
          </span>
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
            fontWeight: 600,
            letterSpacing: '-0.025em',
            lineHeight: 1.12,
            color: 'var(--text-primary)',
          }}
        >
          Certifications &amp; GitHub
        </h2>
      </div>

      {/* Cert cards */}
      <div className="fade-up fade-up-delay-1 grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {certificationsData.map((cert) => {
          const Logo = LOGOS[cert.issuerShort]
          return (
            <article
              key={cert.id}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 10,
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                boxShadow: 'var(--shadow-subtle)',
                transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.borderColor = 'var(--border-strong)'
                e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = ''
                e.currentTarget.style.borderColor = 'var(--border-hairline)'
                e.currentTarget.style.boxShadow = 'var(--shadow-subtle)'
              }}
            >
              {/* Top Row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 8,
                      backgroundColor: 'var(--bg-primary)',
                      border: '1px solid var(--border-hairline)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 6,
                      flexShrink: 0,
                    }}
                  >
                    {Logo ? <Logo size={28} /> : <span>{cert.icon}</span>}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {cert.issuer}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      Issued {cert.date}
                    </div>
                  </div>
                </div>

                <span
                  style={{
                    padding: '0.2rem 0.55rem',
                    borderRadius: 4,
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-hairline)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    color: 'var(--text-body-muted)',
                  }}
                >
                  Verified
                </span>
              </div>

              {/* Title */}
              <h3
                style={{
                  margin: 0,
                  fontSize: '1.0625rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  lineHeight: 1.4,
                  flex: 1,
                }}
              >
                {cert.title}
              </h3>

              {/* Link */}
              <div style={{ paddingTop: '0.5rem', borderTop: '1px solid var(--border-hairline)' }}>
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--accent-sage-deep)',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--accent-sage-deep)')}
                >
                  View Credential <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          )
        })}
      </div>

      {/* GitHub heatmap card */}
      <div
        className="fade-up fade-up-delay-2"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-hairline)',
          borderRadius: 10,
          padding: '1.5rem',
          boxShadow: 'var(--shadow-subtle)',
        }}
      >
        <MiniHeatmap days={days} total={total} />
      </div>
    </section>
  )
}
