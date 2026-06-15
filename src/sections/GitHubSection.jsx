import { useState, useEffect, useMemo } from 'react'

/* ─── Config ──────────────────────────────────────────────────────── */
const GH_USER    = 'dineshkarthik23'
const GH_PROFILE = `https://github.com/${GH_USER}`

// Exact GitHub dark-theme green palette
const LEVEL_COLORS = {
  0: '#161b22',
  1: '#0e4429',
  2: '#006d32',
  3: '#26a641',
  4: '#39d353',
}

const CELL = 11
const GAP  = 3

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun',
                     'Jul','Aug','Sep','Oct','Nov','Dec']

/* ─── Data fetch & grid builder ───────────────────────────────────── */
/**
 * Fetches real contribution data from the public contributions API.
 * Returns: { days: [{date, count, level}], total: number }
 */
async function fetchContributions() {
  const url = `https://github-contributions-api.jogruber.de/v4/${GH_USER}?y=last`
  const res  = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch contributions')
  const json = await res.json()
  // json.contributions = [{ date: "2024-06-16", count: 0, level: 0 }, ...]
  // json.total = { "2024": N, "2025": N, "lastYear": N }
  const days  = (json.contributions ?? []).map(d => ({
    date:  new Date(d.date + 'T00:00:00'),
    count: d.count  ?? 0,
    level: d.level  ?? 0,
  }))
  const total = json.total?.lastYear
             ?? json.total?.[new Date().getFullYear()]
             ?? json.total?.[new Date().getFullYear() - 1]
             ?? 0
  return { days, total }
}

/**
 * Groups flat day array into weeks (columns), each 7 days (Sun→Sat).
 * Pads the first week with nulls if it doesn't start on Sunday.
 */
function buildWeeks(days) {
  if (!days.length) return []
  // Find the Sunday on or before the first day
  const firstDate = days[0].date
  const startDay  = firstDate.getDay() // 0=Sun

  // Pad start
  const padded = [
    ...Array.from({ length: startDay }, () => null),
    ...days,
  ]

  const weeks = []
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7).concat(
      Array.from({ length: Math.max(0, 7 - (padded.length - i)) }, () => null)
    ).slice(0, 7))
  }
  return weeks
}

/* ─── Month labels ────────────────────────────────────────────────── */
function getMonthLabels(weeks) {
  const labels = []
  let lastMonth = -1
  weeks.forEach((week, wi) => {
    const firstReal = week.find(Boolean)
    if (!firstReal) return
    const m = firstReal.date.getMonth()
    if (m !== lastMonth) {
      labels.push({ month: m, wi })
      lastMonth = m
    }
  })
  return labels
}

/* ─── Tooltip ─────────────────────────────────────────────────────── */
function Tooltip({ info }) {
  if (!info) return null
  const label = info.count === 0
    ? 'No contributions'
    : `${info.count} contribution${info.count !== 1 ? 's' : ''}`
  const dateStr = info.date.toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  })
  return (
    <div style={{
      position:     'fixed',
      top:          info.y - 52,
      left:         info.x - 50,
      background:   '#1c2128',
      border:       '1px solid #30363d',
      borderRadius: 6,
      padding:      '6px 10px',
      fontSize:     12,
      color:        '#e6edf3',
      pointerEvents:'none',
      zIndex:       9999,
      whiteSpace:   'nowrap',
      boxShadow:    '0 8px 24px rgba(0,0,0,0.6)',
      fontFamily:   '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    }}>
      <strong style={{ color: '#39d353' }}>{label}</strong>
      {' on '}
      {dateStr}
    </div>
  )
}

/* ─── Loading skeleton ────────────────────────────────────────────── */
function HeatmapSkeleton() {
  return (
    <div style={{
      background:   '#0d1117',
      border:       '1px solid #30363d',
      borderRadius: 12,
      padding:      '1.25rem 1.5rem 1rem',
      marginBottom: '1rem',
    }}>
      {/* Shimmer rows */}
      <div style={{ display: 'flex', gap: GAP, flexDirection: 'column' }}>
        {Array.from({ length: 7 }).map((_, ri) => (
          <div key={ri} style={{ display: 'flex', gap: GAP }}>
            {Array.from({ length: 53 }).map((_, ci) => (
              <div key={ci} style={{
                width: CELL, height: CELL, borderRadius: 2,
                background: '#161b22',
                animation: 'pulse 1.5s ease-in-out infinite',
                animationDelay: `${(ri + ci) * 0.01}s`,
              }} />
            ))}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 1;   }
        }
      `}</style>
    </div>
  )
}

/* ─── Heatmap grid (rendered column-by-column = week-by-week) ─────── */
function HeatmapGrid({ weeks, total, onHover, onLeave }) {
  const monthLabels = useMemo(() => getMonthLabels(weeks), [weeks])
  const DAY_LABELS  = ['', 'Mon', '', 'Wed', '', 'Fri', '']

  return (
    <div style={{ overflowX: 'auto', paddingBottom: 4 }}>
      <div style={{ display: 'inline-block' }}>

        {/* Header: total count */}
        <p style={{
          margin:     '0 0 0.75rem',
          fontSize:   14,
          fontWeight: 600,
          color:      '#e6edf3',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}>
          {total} contributions in the last year
        </p>

        {/* Month labels */}
        <div style={{
          display:    'flex',
          marginLeft: 32,
          marginBottom: 4,
          position:   'relative',
          height:     16,
          width:      weeks.length * (CELL + GAP) - GAP,
        }}>
          {monthLabels.map(({ month, wi }) => (
            <span key={`${month}-${wi}`} style={{
              position:   'absolute',
              left:       wi * (CELL + GAP),
              fontSize:   11,
              color:      '#7d8590',
              fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace',
              lineHeight: '16px',
              userSelect: 'none',
            }}>
              {MONTH_NAMES[month]}
            </span>
          ))}
        </div>

        {/* Day labels + cells */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>

          {/* Day of week labels */}
          <div style={{
            display:       'flex',
            flexDirection: 'column',
            gap:           GAP,
            flexShrink:    0,
            width:         24,
            marginTop:     0,
          }}>
            {DAY_LABELS.map((lbl, i) => (
              <div key={i} style={{
                height:     CELL,
                fontSize:   11,
                color:      '#7d8590',
                fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace',
                lineHeight: `${CELL}px`,
                textAlign:  'right',
                userSelect: 'none',
              }}>
                {lbl}
              </div>
            ))}
          </div>

          {/* Contribution cells */}
          <div style={{ display: 'flex', gap: GAP }}>
            {weeks.map((week, wi) => (
              <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: GAP }}>
                {week.map((day, di) => {
                  if (!day) {
                    // padding cell
                    return (
                      <div key={di} style={{
                        width: CELL, height: CELL,
                        borderRadius: 2,
                        background: 'transparent',
                      }} />
                    )
                  }
                  return (
                    <div
                      key={di}
                      title={`${day.count} contributions on ${day.date.toDateString()}`}
                      style={{
                        width:        CELL,
                        height:       CELL,
                        borderRadius: 2,
                        background:   LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0],
                        outline:      '1px solid rgba(27,31,35,0.06)',
                        cursor:       'crosshair',
                        transition:   'filter 0.1s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.filter = 'brightness(1.4)'
                        const rect = e.currentTarget.getBoundingClientRect()
                        onHover({
                          count: day.count,
                          date:  day.date,
                          x:     rect.left + CELL / 2,
                          y:     rect.top,
                        })
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.filter = ''
                        onLeave()
                      }}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div style={{
          display:        'flex',
          alignItems:     'center',
          gap:            4,
          marginTop:      8,
          justifyContent: 'flex-end',
        }}>
          <span style={{
            fontSize:   11,
            color:      '#7d8590',
            fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            marginRight: 2,
          }}>
            Less
          </span>
          {[0,1,2,3,4].map(l => (
            <div key={l} style={{
              width:        CELL,
              height:       CELL,
              borderRadius: 2,
              background:   LEVEL_COLORS[l],
              outline:      '1px solid rgba(27,31,35,0.06)',
            }} />
          ))}
          <span style={{
            fontSize:   11,
            color:      '#7d8590',
            fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            marginLeft:  2,
          }}>
            More
          </span>
        </div>
      </div>
    </div>
  )
}

/* ─── Main section ────────────────────────────────────────────────── */
export default function GitHubSection() {
  const [state,   setState]   = useState('loading') // 'loading' | 'ready' | 'error'
  const [days,    setDays]    = useState([])
  const [total,   setTotal]   = useState(0)
  const [tooltip, setTooltip] = useState(null)
  const [ghMeta,  setGhMeta]  = useState(null)

  /* Fetch contribution data */
  useEffect(() => {
    fetchContributions()
      .then(({ days, total }) => {
        setDays(days)
        setTotal(total)
        setState('ready')
      })
      .catch(() => setState('error'))
  }, [])

  /* Also fetch basic profile meta (repos, followers) */
  useEffect(() => {
    fetch(`https://api.github.com/users/${GH_USER}`)
      .then(r => r.json())
      .then(d => setGhMeta({
        repos:     d.public_repos ?? 0,
        followers: d.followers    ?? 0,
      }))
      .catch(() => {})
  }, [])

  const weeks = useMemo(() => state === 'ready' ? buildWeeks(days) : [], [days, state])

  /* Compute streak stats from real data */
  const streakStats = useMemo(() => {
    if (!days.length) return null

    let currentStreak   = 0
    let longestStreak   = 0
    let longestStart    = null
    let longestEnd      = null
    let tempStreak      = 0
    let tempStart       = null
    const todayStr      = new Date().toDateString()

    // Walk backwards for current streak
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].count > 0) currentStreak++
      else break
    }

    // Walk forward for longest streak
    for (let i = 0; i < days.length; i++) {
      if (days[i].count > 0) {
        if (tempStreak === 0) tempStart = days[i].date
        tempStreak++
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak
          longestStart  = tempStart
          longestEnd    = days[i].date
        }
      } else {
        tempStreak = 0
        tempStart  = null
      }
    }

    const fmt = d => d ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—'

    return {
      total:          total,
      currentStreak,
      longestStreak,
      longestRange:   longestStart ? `${fmt(longestStart)} – ${fmt(longestEnd)}` : '—',
      startDate:      days[0]?.date ? fmt(days[0].date) : '—',
    }
  }, [days, total])

  /* Profile stats */
  const ghStats = useMemo(() => [
    { label: 'Public Repos', value: ghMeta?.repos     ?? '…' },
    { label: 'Followers',    value: ghMeta?.followers  ?? '…' },
  ], [ghMeta])

  return (
    <section id="github" style={{ padding: '5rem 0' }}>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Section heading */}
        <div className="fade-up" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span style={{
            display:       'inline-block',
            padding:       '0.3rem 1rem',
            borderRadius:  99,
            background:    'rgba(0,245,255,0.08)',
            border:        '1px solid rgba(0,245,255,0.2)',
            color:         '#00f5ff',
            fontSize:      '0.75rem',
            fontWeight:    700,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom:  '1rem',
          }}>
            GitHub Activity
          </span>
          <h2 style={{
            fontSize:             'clamp(1.75rem,4vw,2.75rem)',
            fontWeight:           800,
            margin:               0,
            background:           'linear-gradient(135deg,#00f5ff,#7c3aed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor:  'transparent',
            backgroundClip:       'text',
          }}>
            Contribution Graph
          </h2>
          <p style={{ color: '#7d8590', marginTop: '0.5rem', fontSize: '0.875rem' }}>
            Live data from{' '}
            <a
              href={GH_PROFILE}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#58a6ff', textDecoration: 'none' }}
            >
              github.com/{GH_USER}
            </a>
          </p>
        </div>

        {/* ── Heatmap card ── */}
        <div className="fade-up fade-up-delay-1">
          {state === 'loading' && <HeatmapSkeleton />}

          {state === 'error' && (
            <div style={{
              background:    '#0d1117',
              border:        '1px solid #30363d',
              borderRadius:  12,
              padding:       '2rem',
              textAlign:     'center',
              marginBottom:  '1rem',
              color:         '#7d8590',
              fontSize:      14,
            }}>
              ⚠ Could not load contribution data.{' '}
              <a href={GH_PROFILE} target="_blank" rel="noreferrer"
                style={{ color: '#58a6ff' }}>
                View on GitHub →
              </a>
            </div>
          )}

          {state === 'ready' && (
            <div style={{
              background:   '#0d1117',
              border:       '1px solid #30363d',
              borderRadius: 12,
              padding:      '1.25rem 1.5rem 1rem',
              marginBottom: '1rem',
            }}>
              <HeatmapGrid
                weeks={weeks}
                total={total}
                onHover={setTooltip}
                onLeave={() => setTooltip(null)}
              />
            </div>
          )}
        </div>

        {/* ── Streak stats (computed from real data) ── */}
        {streakStats && (
          <div className="fade-up fade-up-delay-2" style={{
            background:          '#0d1117',
            border:              '1px solid #30363d',
            borderRadius:        12,
            padding:             '1.25rem 0.5rem',
            marginBottom:        '1rem',
            display:             'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
          }}>
            {[
              {
                value: streakStats.total,
                label: 'Total Contributions',
                sub:   streakStats.startDate + ' – Present',
              },
              {
                value: streakStats.currentStreak,
                label: 'Current Streak',
                sub:   streakStats.currentStreak > 0 ? 'days' : 'No current streak',
              },
              {
                value: streakStats.longestStreak,
                label: 'Longest Streak',
                sub:   streakStats.longestRange,
              },
            ].map((s, i) => (
              <div key={s.label} style={{
                textAlign:   'center',
                padding:     '0.25rem 1rem',
                borderRight: i < 2 ? '1px solid #30363d' : 'none',
              }}>
                <div style={{
                  fontSize:   '1.75rem',
                  fontWeight: 800,
                  color:      '#39d353',
                  fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                  lineHeight: 1.2,
                }}>
                  {s.value}
                </div>
                <div style={{
                  fontSize:   '0.8rem',
                  fontWeight: 600,
                  color:      '#e6edf3',
                  marginTop:  6,
                }}>
                  {s.label}
                </div>
                <div style={{
                  fontSize:  '0.7rem',
                  color:     '#7d8590',
                  marginTop: 3,
                }}>
                  {s.sub}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── GitHub profile button ── */}
        <div className="fade-up fade-up-delay-3" style={{ textAlign: 'center', marginTop: '0.5rem' }}>
          <a
            href={GH_PROFILE}
            target="_blank"
            rel="noreferrer"
            style={{
              display:        'inline-flex',
              alignItems:     'center',
              gap:            '0.5rem',
              padding:        '0.6rem 1.5rem',
              borderRadius:   6,
              border:         '1px solid #30363d',
              background:     '#161b22',
              color:          '#58a6ff',
              fontSize:       '0.875rem',
              fontWeight:     600,
              textDecoration: 'none',
              transition:     'all 0.2s',
              fontFamily:     '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background  = 'rgba(88,166,255,0.1)'
              e.currentTarget.style.borderColor = '#58a6ff'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background  = '#161b22'
              e.currentTarget.style.borderColor = '#30363d'
            }}
          >
            <svg height="18" width="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
                       0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
                       -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66
                       .07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15
                       -.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0
                       1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82
                       1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01
                       1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            View Full Profile on GitHub
          </a>
        </div>
      </div>

      {/* Tooltip rendered outside card to escape overflow */}
      <Tooltip info={tooltip} />
    </section>
  )
}
