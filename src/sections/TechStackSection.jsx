import { useState, useEffect, useRef, useCallback } from 'react'
import { techStackData, techAdjacency } from '@/utils/siteConfig'

/* ── Shared styles ──────────────────────────────────────────────── */
const S = {
  section: {
    id: 'techstack',
    padding: '4rem 0',
  },
  card: {
    background: 'rgba(17,17,24,0.8)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 20,
    backdropFilter: 'blur(12px)',
    padding: '2rem',
  },
  tabBar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginBottom: '1.5rem',
  },
  viewBtn: (active) => ({
    padding: '0.5rem 1.25rem',
    borderRadius: 99,
    border: active ? 'none' : '1px solid rgba(255,255,255,0.1)',
    background: active
      ? 'linear-gradient(135deg, #00f5ff, #7c3aed)'
      : 'rgba(255,255,255,0.04)',
    color: active ? '#0a0a0f' : '#94a3b8',
    fontWeight: 600,
    fontSize: '0.85rem',
    cursor: 'none',
    transition: 'all 0.25s ease',
    letterSpacing: '0.02em',
  }),
}

const VIEWS = ['Grid', 'Cloud', 'Constellation', 'Terminal']
const CATS  = ['All', 'Backend', 'Frontend', 'Database', 'DevOps', 'Cloud', 'Tools']

/* ════════════════════════════════════════════════════════════════════
   VIEW 1 — TABBED GRID
════════════════════════════════════════════════════════════════════ */
function TabbedGrid() {
  const [cat, setCat]   = useState('All')
  const [key, setKey]   = useState(0)

  const filtered = cat === 'All' ? techStackData : techStackData.filter(t => t.category === cat)

  const handleCat = (c) => { setCat(c); setKey(k => k + 1) }

  return (
    <div>
      {/* Category filter */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem', marginBottom:'1.5rem' }}>
        {CATS.map(c => (
          <button
            key={c}
            onClick={() => handleCat(c)}
            style={{
              padding: '0.4rem 1rem',
              borderRadius: 99,
              border: cat === c ? 'none' : '1px solid rgba(255,255,255,0.1)',
              background: cat === c ? 'linear-gradient(135deg,#00f5ff,#7c3aed)' : 'rgba(255,255,255,0.04)',
              color: cat === c ? '#0a0a0f' : '#94a3b8',
              fontWeight: 600,
              fontSize: '0.8rem',
              cursor: 'none',
              transition: 'all 0.2s',
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div key={key} style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
        gap: '0.75rem',
      }}>
        {filtered.map((tech, i) => (
          <div
            key={tech.name}
            className="slide-in-stagger"
            style={{
              animationDelay: `${i * 0.05}s`,
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${tech.color}25`,
              borderRadius: 14,
              padding: '1rem',
              textAlign: 'center',
              transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.boxShadow = `0 8px 24px ${tech.color}30`
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = ''
              e.currentTarget.style.boxShadow = ''
            }}
          >
            <div style={{ fontSize: '1.8rem', marginBottom: '0.4rem', display:'flex', alignItems:'center', justifyContent:'center', height:36 }}>
              {tech.iconUrl
                ? <img src={tech.iconUrl} alt={tech.name} style={{ width:32, height:32, objectFit:'contain', filter: tech.color === '#ffffff' ? 'brightness(0) invert(1)' : 'none' }} loading="lazy" />
                : <span>{tech.icon}</span>
              }
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#e2e8f0', marginBottom: '0.5rem' }}>
              {tech.name}
            </div>
            {/* 5-segment proficiency dots — no numbers */}
            <div style={{ display: 'flex', gap: 3, justifyContent: 'center' }}>
              {Array.from({ length: 5 }).map((_, si) => {
                const filled = si < Math.round(tech.proficiency / 20)
                return (
                  <div
                    key={si}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 2,
                      background: filled
                        ? tech.color
                        : 'rgba(255,255,255,0.1)',
                      boxShadow: filled ? `0 0 4px ${tech.color}80` : 'none',
                      transition: 'background 0.2s',
                    }}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════════
   VIEW 2 — 3D TAG CLOUD
════════════════════════════════════════════════════════════════════ */
function TagCloud() {
  const containerRef = useRef(null)
  const rotRef       = useRef({ x: 0.3, y: 0 })
  const pausedRef    = useRef(false)
  const rafRef       = useRef(null)

  const tags = techStackData.map((t, i) => {
    const phi   = Math.acos(-1 + (2 * i) / techStackData.length)
    const theta = Math.sqrt(techStackData.length * Math.PI) * phi
    return { ...t, phi, theta }
  })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const R = 160

    const render = () => {
      if (!pausedRef.current) {
        rotRef.current.y += 0.005
        rotRef.current.x += 0.001
      }

      const { x: rx, y: ry } = rotRef.current
      const cosX = Math.cos(rx), sinX = Math.sin(rx)
      const cosY = Math.cos(ry), sinY = Math.sin(ry)

      const els = container.querySelectorAll('[data-tag]')
      els.forEach((el, i) => {
        const tag = tags[i]
        const sx = Math.sin(tag.phi) * Math.cos(tag.theta)
        const sy = Math.sin(tag.phi) * Math.sin(tag.theta)
        const sz = Math.cos(tag.phi)

        // Rotate around Y
        const x1 = cosY * sx - sinY * sz
        const z1 = sinY * sx + cosY * sz
        // Rotate around X
        const y2 = cosX * sy - sinX * z1
        const z2 = sinX * sy + cosX * z1

        const scale = (z2 + 1.5) / 2.5
        const tx = x1 * R
        const ty = y2 * R

        el.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${scale})`
        el.style.opacity   = String(Math.max(0.2, scale * 0.9))
        el.style.zIndex    = String(Math.round(scale * 100))
      })

      rafRef.current = requestAnimationFrame(render)
    }

    rafRef.current = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height: 380 }}>
      <div
        ref={containerRef}
        style={{ position:'relative', width: 340, height: 340 }}
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
      >
        {tags.map((tag, i) => (
          <div
            key={tag.name}
            data-tag={i}
            style={{
              position: 'absolute',
              top: '50%', left: '50%',
              transform: 'translate(-50%,-50%)',
              background: `${tag.color}18`,
              border: `1px solid ${tag.color}40`,
              borderRadius: 99,
              padding: '0.3rem 0.75rem',
              fontSize: '0.72rem',
              fontWeight: 600,
              color: tag.color,
              whiteSpace: 'nowrap',
              cursor: 'default',
              userSelect: 'none',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = `${tag.color}35`)}
            onMouseLeave={e => (e.currentTarget.style.background = `${tag.color}18`)}
          >
            {tag.iconUrl
              ? <img src={tag.iconUrl} alt="" style={{ width:14, height:14, objectFit:'contain', marginRight:4, verticalAlign:'middle', filter: tag.color === '#ffffff' ? 'brightness(0) invert(1)' : 'none' }} />
              : tag.icon + ' '
            }{tag.name}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════════
   VIEW 3 — CONSTELLATION GRAPH
════════════════════════════════════════════════════════════════════ */
function ConstellationGraph() {
  const [tooltip, setTooltip] = useState(null)
  const svgRef = useRef(null)

  // Fixed layout positions using golden angle
  const nodes = techStackData.map((t, i) => {
    const angle  = i * 137.508 * (Math.PI / 180)
    const radius = 30 + 12 * Math.sqrt(i)
    const cx = 400 + radius * Math.cos(angle)
    const cy = 260 + radius * Math.sin(angle) * 0.75
    return { ...t, cx, cy, r: 6 + (t.proficiency - 60) / 8 }
  })

  const nodeMap = Object.fromEntries(nodes.map(n => [n.name, n]))

  const edges = techAdjacency
    .map(([a, b]) => [nodeMap[a], nodeMap[b]])
    .filter(([a, b]) => a && b)

  return (
    <div style={{ position:'relative', overflow:'hidden', borderRadius:12 }}>
      <svg
        ref={svgRef}
        viewBox="0 0 800 520"
        style={{ width:'100%', height:'auto', display:'block' }}
      >
        {/* Edges */}
        <g>
          {edges.map(([a, b], i) => (
            <line
              key={i}
              x1={a.cx} y1={a.cy}
              x2={b.cx} y2={b.cy}
              stroke="rgba(0,245,255,0.12)"
              strokeWidth={1}
            />
          ))}
        </g>

        {/* Nodes */}
        <g>
          {nodes.map((node) => (
            <g key={node.name}
              style={{ cursor: 'default' }}
              onMouseEnter={(e) => {
                const rect = svgRef.current?.getBoundingClientRect()
                setTooltip({ node, x: e.clientX - (rect?.left||0), y: e.clientY - (rect?.top||0) })
              }}
              onMouseLeave={() => setTooltip(null)}
            >
              <circle
                cx={node.cx} cy={node.cy}
                r={node.r + 4}
                fill={`${node.color}10`}
                className="animate-pulse-glow"
              />
              <circle
                cx={node.cx} cy={node.cy}
                r={node.r}
                fill={`${node.color}90`}
                stroke={node.color}
                strokeWidth={1.5}
              />
              <text
                x={node.cx} y={node.cy - node.r - 4}
                textAnchor="middle"
                fontSize={9}
                fill="rgba(226,232,240,0.75)"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight={600}
              >
                {node.name}
              </text>
            </g>
          ))}
        </g>
      </svg>

      {/* Tooltip */}
      {tooltip && (
        <div style={{
          position: 'absolute',
          left: tooltip.x + 12,
          top:  tooltip.y - 10,
          background: 'rgba(10,10,15,0.95)',
          border: `1px solid ${tooltip.node.color}50`,
          borderRadius: 10,
          padding: '0.5rem 0.85rem',
          pointerEvents: 'none',
          zIndex: 10,
          fontSize: '0.78rem',
          color: '#e2e8f0',
          minWidth: 120,
          boxShadow: `0 4px 20px ${tooltip.node.color}20`,
        }}>
          <div style={{ fontWeight: 700, color: tooltip.node.color, marginBottom: 2 }}>
            {tooltip.node.icon} {tooltip.node.name}
          </div>
          <div style={{ color: '#64748b', fontSize: '0.7rem' }}>{tooltip.node.category}</div>
          <div style={{ marginTop: 4 }}>
            <span style={{ color: '#00ff88', fontWeight: 700 }}>{tooltip.node.proficiency}%</span>
            <span style={{ color:'#64748b', marginLeft: 4 }}>proficiency</span>
          </div>
        </div>
      )}
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════════
   VIEW 4 — TERMINAL
════════════════════════════════════════════════════════════════════ */
const TERMINAL_LINES = techStackData.map(t =>
  `  ${t.icon}  ${t.name.padEnd(14)} [${t.category.padEnd(11)}]  ${t.proficiency}% ▓${'░'.repeat(10 - Math.round(t.proficiency / 10))}${'▓'.repeat(Math.round(t.proficiency / 10))}`
)

function TerminalView() {
  const [typed,    setTyped]    = useState('')
  const [lines,    setLines]    = useState([])
  const [phase,    setPhase]    = useState('typing') // 'typing' | 'printing' | 'done'
  const CMD = '$ stack --list --verbose'
  const scrollRef = useRef(null)

  // Phase 1: type the command
  useEffect(() => {
    if (phase !== 'typing') return
    if (typed.length < CMD.length) {
      const t = setTimeout(() => setTyped(CMD.slice(0, typed.length + 1)), 55)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => setPhase('printing'), 500)
      return () => clearTimeout(t)
    }
  }, [typed, phase])

  // Phase 2: print lines one by one
  useEffect(() => {
    if (phase !== 'printing') return
    if (lines.length < TERMINAL_LINES.length) {
      const t = setTimeout(() => {
        setLines(l => [...l, TERMINAL_LINES[l.length]])
        scrollRef.current?.scrollTo({ top: 9999, behavior: 'smooth' })
      }, 60)
      return () => clearTimeout(t)
    } else {
      setPhase('done')
    }
  }, [lines, phase])

  const restart = () => { setTyped(''); setLines([]); setPhase('typing') }

  return (
    <div style={{
      background: '#0d0d14',
      border: '1px solid rgba(0,245,255,0.15)',
      borderRadius: 14,
      overflow: 'hidden',
      fontFamily: "'IBM Plex Mono', monospace",
    }}>
      {/* Chrome */}
      <div style={{
        background: '#1a1a24',
        padding: '0.75rem 1rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <span style={{ width:10, height:10, borderRadius:'50%', background:'#ff5f57', display:'inline-block' }} />
        <span style={{ width:10, height:10, borderRadius:'50%', background:'#febc2e', display:'inline-block' }} />
        <span style={{ width:10, height:10, borderRadius:'50%', background:'#28c840', display:'inline-block' }} />
        <span style={{ marginLeft:'auto', fontSize:'0.7rem', color:'rgba(100,116,139,0.7)' }}>
          dinesh@portfolio: ~/stack
        </span>
        <button
          onClick={restart}
          style={{ marginLeft:'0.5rem', background:'none', border:'1px solid rgba(255,255,255,0.1)', borderRadius:4, color:'#64748b', fontSize:'0.65rem', padding:'2px 8px', cursor:'none' }}
        >
          ↺ replay
        </button>
      </div>

      {/* Output */}
      <div
        ref={scrollRef}
        style={{
          padding: '1rem 1.25rem',
          maxHeight: 380,
          overflowY: 'auto',
          fontSize: '0.78rem',
          lineHeight: 1.9,
          color: '#94a3b8',
        }}
      >
        {/* Prompt */}
        <div>
          <span style={{ color:'#00ff88' }}>dinesh@portfolio</span>
          <span style={{ color:'#7c3aed' }}>:~$</span>
          <span style={{ color:'#e2e8f0', marginLeft:'0.5rem' }}>{typed}</span>
          {phase === 'typing' && (
            <span className="animate-blink" style={{ color:'#00f5ff', marginLeft:2 }}>▌</span>
          )}
        </div>

        {/* Header */}
        {lines.length > 0 && (
          <div style={{ color:'#00f5ff', marginTop:'0.5rem', marginBottom:'0.25rem' }}>
            {'┌─────────────────────────────────────────────────────┐'}
            <br />{'│  STACK  ──  LIST  ──  VERBOSE                       │'}
            <br />{'└─────────────────────────────────────────────────────┘'}
          </div>
        )}

        {/* Lines */}
        {lines.map((line, i) => (
          <div key={i} style={{
            color: i % 2 === 0 ? '#cbd5e1' : '#94a3b8',
            animation: 'slide-in-up 0.3s ease both',
          }}>
            {line}
          </div>
        ))}

        {/* Cursor at end */}
        {phase !== 'typing' && lines.length < TERMINAL_LINES.length && (
          <span className="animate-blink" style={{ color:'#00f5ff' }}>▌</span>
        )}
        {phase === 'done' && (
          <div style={{ color:'#00ff88', marginTop:'0.5rem' }}>
            ✓ {TERMINAL_LINES.length} technologies loaded
            <span className="animate-blink" style={{ marginLeft:4, color:'#00f5ff' }}>▌</span>
          </div>
        )}
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════════
   SECTION SHELL
════════════════════════════════════════════════════════════════════ */
export default function TechStackSection() {
  const [view, setView] = useState('Grid')

  return (
    <section id="techstack" style={{ padding: '5rem 0' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign:'center', marginBottom:'3rem' }}>
          <span style={{
            display: 'inline-block',
            padding: '0.3rem 1rem',
            borderRadius: 99,
            background: 'rgba(0,245,255,0.08)',
            border: '1px solid rgba(0,245,255,0.2)',
            color: '#00f5ff',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}>
            Tech Stack
          </span>
          <h2 style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
            fontWeight: 800,
            margin: 0,
            background: 'linear-gradient(135deg,#00f5ff,#7c3aed,#00ff88)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            My Complete Tech Arsenal
          </h2>
          <p style={{ color:'#64748b', marginTop:'0.75rem', maxWidth:520, margin:'0.75rem auto 0' }}>
            Explore my stack through 4 different lenses — filter grid, 3D cloud, constellation map, or terminal readout.
          </p>
        </div>

        {/* View toggles */}
        <div className="fade-up fade-up-delay-1" style={{ display:'flex', justifyContent:'center', gap:'0.5rem', marginBottom:'2rem', flexWrap:'wrap' }}>
          {VIEWS.map(v => (
            <button key={v} onClick={() => setView(v)} style={S.viewBtn(view === v)}>
              {v === 'Grid' ? '⊞ Grid' : v === 'Cloud' ? '☁ Cloud' : v === 'Constellation' ? '✦ Constellation' : '⌨ Terminal'}
            </button>
          ))}
        </div>

        {/* View content */}
        <div className="fade-up fade-up-delay-2" style={S.card}>
          {view === 'Grid'          && <TabbedGrid />}
          {view === 'Cloud'         && <TagCloud />}
          {view === 'Constellation' && <ConstellationGraph />}
          {view === 'Terminal'      && <TerminalView />}
        </div>
      </div>
    </section>
  )
}
