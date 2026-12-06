import { useMemo, useState } from 'react'
import { techStackData } from '@/utils/siteConfig'

const CATS = ['All', 'Backend', 'Frontend', 'Database', 'DevOps', 'Cloud', 'Tools']

export default function SkillsSection() {
  const [cat, setCat] = useState('All')
  const [key, setKey] = useState(0)

  const grouped = useMemo(() => {
    const categoriesToShow = cat === 'All' ? CATS.slice(1) : [cat]
    return categoriesToShow
      .map((categoryName) => ({
        category: categoryName,
        items: techStackData.filter((t) => t.category === categoryName),
      }))
      .filter((group) => group.items.length > 0)
  }, [cat])

  const handleCat = (c) => {
    setCat(c)
    setKey((k) => k + 1)
  }

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-hairline py-16 md:py-24"
    >
      {/* Header + Filter Bar */}
      <div className="fade-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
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
              03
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
              Tech Stack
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
            Tools I work with
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}
        >
          {CATS.map((c) => {
            const active = cat === c
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCat(c)}
                style={{
                  padding: '0.42rem 0.9rem',
                  borderRadius: 6,
                  border: active
                    ? '1px solid var(--text-primary)'
                    : '1px solid var(--border-hairline)',
                  backgroundColor: active ? 'var(--text-primary)' : 'var(--bg-elevated)',
                  color: active ? 'var(--bg-primary)' : 'var(--text-body-muted)',
                  fontWeight: 500,
                  fontSize: '0.8125rem',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.borderColor = 'var(--border-strong)'
                    e.currentTarget.style.color = 'var(--text-primary)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.borderColor = 'var(--border-hairline)'
                    e.currentTarget.style.color = 'var(--text-body-muted)'
                  }
                }}
              >
                {c}
              </button>
            )
          })}
        </div>
      </div>

      {/* Categorized Matrix */}
      <div
        key={key}
        className={
          cat === 'All'
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'
            : 'grid grid-cols-1 gap-5'
        }
      >
        {grouped.map((group, groupIdx) => (
          <div
            key={group.category}
            className="slide-in-stagger"
            style={{
              animationDelay: `${groupIdx * 0.05}s`,
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 10,
              padding: '1.35rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            {/* Category Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '0.75rem',
                borderBottom: '1px solid var(--border-hairline)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    backgroundColor:
                      groupIdx % 2 === 0 ? 'var(--accent-sage)' : 'var(--accent-clay)',
                  }}
                />
                <h3
                  style={{
                    margin: 0,
                    fontSize: '0.9375rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {group.category}
                </h3>
              </div>

              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {String(group.items.length).padStart(2, '0')}
              </span>
            </div>

            {/* Clean Tool Items */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  cat === 'All'
                    ? 'repeat(auto-fill, minmax(120px, 1fr))'
                    : 'repeat(auto-fill, minmax(165px, 1fr))',
                gap: '0.6rem',
              }}
            >
              {group.items.map((tech) => (
                <div
                  key={tech.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '0.6rem 0.75rem',
                    borderRadius: 6,
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px solid var(--border-hairline)',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-sage)'
                    e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-hairline)'
                    e.currentTarget.style.backgroundColor = 'var(--bg-primary)'
                  }}
                >
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {tech.iconUrl ? (
                      <img
                        src={tech.iconUrl}
                        alt=""
                        aria-hidden="true"
                        style={{
                          width: 20,
                          height: 20,
                          objectFit: 'contain',
                          filter:
                            tech.color === '#ffffff' && !tech.iconUrl.includes('simpleicons')
                              ? 'var(--icon-monochrome-filter)'
                              : 'none',
                        }}
                        loading="lazy"
                      />
                    ) : (
                      <span>{tech.icon}</span>
                    )}
                  </div>

                  <span
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      lineHeight: 1.25,
                    }}
                  >
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
