import { useState, useEffect, useMemo } from 'react'
import { ExternalLink } from 'lucide-react'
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

function CiscoLogo({ size = 26 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 40"
      width={size} height={size * 0.4} aria-label="Cisco">
      <g fill="#00a5de">
        <rect x="45" y="0"  width="10" height="10" rx="3"/>
        <rect x="30" y="4"  width="9"  height="8"  rx="2.5"/>
        <rect x="61" y="4"  width="9"  height="8"  rx="2.5"/>
        <rect x="16" y="7"  width="8"  height="6"  rx="2"/>
        <rect x="76" y="7"  width="8"  height="6"  rx="2"/>
        <rect x="3"  y="10" width="7"  height="4"  rx="1.5"/>
        <rect x="90" y="10" width="7"  height="4"  rx="1.5"/>
        <text x="50" y="38" fontFamily="Arial,Helvetica,sans-serif"
          fontSize="14" fontWeight="700" textAnchor="middle"
          letterSpacing="2" fill="#00a5de">CISCO</text>
      </g>
    </svg>
  )
}

const LOGOS = { IBM: IBMLogo, Cisco: CiscoLogo }

/* ── GitHub heatmap ─────────────────────────────────────────────── */
const GH_USER = 'dineshkarthik23'

function useGitHubContributions() {
  const [data,  setData]  = useState(null)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${GH_USER}?y=last`)
      .then(r => r.json())
      .then(json => {
        const days = (json.contributions ?? []).map(d => ({
          date:  new Date(d.date + 'T00:00:00'),
          count: d.count  ?? 0,
          level: d.level  ?? 0,
        }))
        setData(days)
        setTotal(json.total?.lastYear ?? 0)
      })
      .catch(() => {})
  }, [])

  return { days: data, total }
}

const LEVEL_COLORS = {
  0: '#161b22', 1: '#0e4429', 2: '#006d32', 3: '#26a641', 4: '#39d353',
}
const CELL = 11, GAP = 3
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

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
  const out = []; let last = -1
  weeks.forEach((week, wi) => {
    const d = week.find(Boolean); if (!d) return
    const m = d.date.getMonth()
    if (m !== last) { out.push({ m, wi }); last = m }
  })
  return out
}

function MiniHeatmap({ days, total }) {
  const [tip, setTip] = useState(null)
  const weeks  = useMemo(() => buildWeeks(days), [days])
  const labels = useMemo(() => monthLabels(weeks), [weeks])
  const DAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', '']

  if (!days) return (
    <div style={{ color: '#475569', fontSize: 14, padding: '1rem 0' }}>Loading contribution data…</div>
  )

  return (
    <div style={{ overflowX: 'auto' }}>
      <p style={{ margin: '0 0 0.75rem', fontSize: 14, fontWeight: 600, color: '#e6edf3' }}>
        {total} contributions in the last year
      </p>

      <div style={{ display: 'inline-block' }}>
        {/* Month labels */}
        <div style={{ display: 'flex', marginLeft: 32, marginBottom: 4, position: 'relative', height: 16 }}>
          {labels.map(({ m, wi }) => (
            <span key={`${m}-${wi}`} style={{
              position: 'absolute', left: wi * (CELL + GAP),
              fontSize: 11, color: '#7d8590',
              fontFamily: 'ui-monospace,SFMono-Regular,monospace',
            }}>{MONTHS[m]}</span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          {/* Day labels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: GAP, width: 24 }}>
            {DAY_LABELS.map((l, i) => (
              <div key={i} style={{ height: CELL, fontSize: 11, color: '#7d8590', fontFamily: 'ui-monospace,monospace', lineHeight: `${CELL}px`, textAlign: 'right' }}>{l}</div>
            ))}
          </div>

          {/* Cells */}
          <div style={{ display: 'flex', gap: GAP }}>
            {weeks.map((week, wi) => (
              <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: GAP }}>
                {week.map((day, di) => (
                  <div key={di}
                    style={{
                      width: CELL, height: CELL, borderRadius: 2,
                      background: !day ? 'transparent' : (LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0]),
                      outline: day ? '1px solid rgba(27,31,35,0.06)' : 'none',
                      cursor: day ? 'crosshair' : 'default',
                    }}
                    onMouseEnter={day ? e => {
                      const r = e.currentTarget.getBoundingClientRect()
                      setTip({ count: day.count, date: day.date, x: r.left + CELL / 2, y: r.top })
                    } : undefined}
                    onMouseLeave={day ? () => setTip(null) : undefined}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 8, justifyContent: 'flex-end' }}>
          <span style={{ fontSize: 11, color: '#7d8590', fontFamily: 'ui-monospace,monospace' }}>Less</span>
          {[0,1,2,3,4].map(l => (
            <div key={l} style={{ width: CELL, height: CELL, borderRadius: 2, background: LEVEL_COLORS[l], outline: '1px solid rgba(27,31,35,0.06)' }} />
          ))}
          <span style={{ fontSize: 11, color: '#7d8590', fontFamily: 'ui-monospace,monospace' }}>More</span>
        </div>
      </div>

      {/* Tooltip */}
      {tip && (
        <div style={{
          position: 'fixed', top: tip.y - 48, left: tip.x - 50,
          background: '#1c2128', border: '1px solid #30363d', borderRadius: 6,
          padding: '6px 10px', fontSize: 12, color: '#e6edf3',
          pointerEvents: 'none', zIndex: 9999, whiteSpace: 'nowrap',
          boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
        }}>
          <strong style={{ color: '#39d353' }}>{tip.count} contribution{tip.count !== 1 ? 's' : ''}</strong>
          {' on '}
          {tip.date.toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric', year:'numeric' })}
        </div>
      )}
    </div>
  )
}

/* ── Section heading ─────────────────────────────────────────────── */
function SectionLabel({ children, color = '#00f5ff' }) {
  return (
    <span style={{
      display: 'inline-block', padding: '0.3rem 1rem', borderRadius: 99,
      background: `${color}14`, border: `1px solid ${color}33`,
      color, fontSize: '0.75rem', fontWeight: 700,
      letterSpacing: '0.15em', textTransform: 'uppercase',
    }}>
      {children}
    </span>
  )
}

/* ── Main ────────────────────────────────────────────────────────── */
export default function CredentialsSection() {
  const { days, total } = useGitHubContributions()

  return (
    <section id="credentials" style={{ padding: '5rem 0' }}>
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ marginBottom: '2.5rem' }}>
          <SectionLabel color="#00ff88">Credentials</SectionLabel>
          <h2 style={{
            fontSize: '3.25rem', fontWeight: 700, margin: '0.75rem 0 0',
            background: 'linear-gradient(135deg,#00ff88,#00f5ff)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            lineHeight: 1.1,
          }}>
            Certifications &amp; GitHub
          </h2>
        </div>

        {/* Cert cards */}
        <div className="fade-up fade-up-delay-1" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1rem',
          marginBottom: '2.5rem',
        }}>
          {certificationsData.map((cert, i) => {
            const Logo = LOGOS[cert.issuerShort]
            return (
              <div key={cert.id} style={{ animationDelay: `${i * 0.08}s` }} className="fade-up">
                <div style={{
                  background: cert.bgColor,
                  border: `1px solid ${cert.borderColor}`,
                  borderRadius: 14,
                  padding: '1.25rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 10px 28px ${cert.color}20` }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
                >
                  {/* Issuer row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: 8,
                      background: `${cert.color}12`,
                      border: `1px solid ${cert.color}30`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      padding: 5, flexShrink: 0,
                    }}>
                      {Logo ? <Logo size={26} /> : <span style={{ fontSize: '1.1rem' }}>{cert.icon}</span>}
                    </div>
                    <div>
                      <div style={{
                        display: 'inline-block', padding: '0.1rem 0.5rem',
                        borderRadius: 99, background: `${cert.color}15`,
                        border: `1px solid ${cert.color}30`,
                        color: cert.color, fontSize: '0.7rem', fontWeight: 700,
                      }}>{cert.issuerShort}</div>
                      <div style={{ color: '#64748b', fontSize: '0.7rem', marginTop: 2 }}>{cert.date}</div>
                    </div>
                  </div>

                  {/* Title */}
                  <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 600, color: '#e2e8f0', lineHeight: 1.45, flex: 1 }}>
                    {cert.title}
                  </p>

                  {/* Link */}
                  <a href={cert.credentialUrl} target="_blank" rel="noreferrer"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                      padding: '0.35rem 0.75rem', borderRadius: 99,
                      border: `1px solid ${cert.color}30`, background: `${cert.color}08`,
                      color: cert.color, fontSize: '0.7rem', fontWeight: 600,
                      alignSelf: 'flex-start', transition: 'background 0.2s',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = `${cert.color}20`}
                    onMouseLeave={e => e.currentTarget.style.background = `${cert.color}08`}
                  >
                    <ExternalLink size={10} /> View Credential
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        {/* GitHub heatmap */}
        <div className="fade-up fade-up-delay-2" style={{
          background: '#0d1117',
          border: '1px solid #30363d',
          borderRadius: 12,
          padding: '1.25rem 1.5rem',
          marginBottom: '1rem',
        }}>
          <MiniHeatmap days={days} total={total} />
        </div>

        {/* GitHub profile link */}
        <div style={{ textAlign: 'center' }}>
          <a href={`https://github.com/${GH_USER}`} target="_blank" rel="noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.55rem 1.4rem', borderRadius: 6,
              border: '1px solid #30363d', background: '#161b22',
              color: '#58a6ff', fontSize: '0.875rem', fontWeight: 600,
              textDecoration: 'none', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(88,166,255,0.1)'; e.currentTarget.style.borderColor = '#58a6ff' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#161b22'; e.currentTarget.style.borderColor = '#30363d' }}
          >
            <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            View Full Profile on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
