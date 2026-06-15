import { blogData } from '@/utils/siteConfig'
import { ArrowRight } from 'lucide-react'

function BlogCard({ post, index }) {
  return (
    <div
      className="fade-up"
      style={{ animationDelay:`${index * 0.12}s` }}
    >
      <a
        href={post.slug}
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          background: 'rgba(17,17,24,0.8)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 18,
          padding: '1.75rem',
          backdropFilter: 'blur(12px)',
          textDecoration: 'none',
          cursor: 'none',
          transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
          gap: '1rem',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-5px)'
          e.currentTarget.style.boxShadow = `0 16px 48px ${post.tagColor}12`
          e.currentTarget.style.borderColor = `${post.tagColor}30`
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = ''
          e.currentTarget.style.boxShadow = ''
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
        }}
      >
        {/* Tag + read time */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'0.5rem' }}>
          <span style={{
            display:'inline-block',
            padding:'0.2rem 0.7rem',
            borderRadius:99,
            background:`${post.tagColor}15`,
            border:`1px solid ${post.tagColor}30`,
            color: post.tagColor,
            fontSize:'0.72rem',
            fontWeight:700,
            letterSpacing:'0.05em',
          }}>
            {post.tag}
          </span>
          <span style={{ fontSize:'0.7rem', color:'#475569', fontWeight:600 }}>
            {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          margin:0,
          fontSize:'1rem',
          fontWeight:700,
          color:'#e2e8f0',
          lineHeight:1.5,
          flex:1,
        }}>
          {post.title}
        </h3>

        {/* Excerpt */}
        <p style={{
          margin:0,
          fontSize:'0.83rem',
          color:'#64748b',
          lineHeight:1.7,
        }}>
          {post.excerpt}
        </p>

        {/* Footer */}
        <div style={{
          display:'flex',
          alignItems:'center',
          justifyContent:'space-between',
          paddingTop:'0.75rem',
          borderTop:'1px solid rgba(255,255,255,0.05)',
        }}>
          <span style={{ fontSize:'0.72rem', color:'#475569', fontWeight:600 }}>{post.date}</span>
          <span style={{
            display:'inline-flex', alignItems:'center', gap:'0.3rem',
            color: post.tagColor, fontSize:'0.78rem', fontWeight:600,
          }}>
            Read more <ArrowRight size={13} />
          </span>
        </div>
      </a>
    </div>
  )
}

export default function BlogSection() {
  return (
    <section id="blog" style={{ padding:'5rem 0' }}>
      <div style={{ maxWidth:1000, margin:'0 auto', padding:'0 1.5rem' }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign:'center', marginBottom:'3rem' }}>
          <span style={{
            display:'inline-block', padding:'0.3rem 1rem', borderRadius:99,
            background:'rgba(0,245,255,0.08)', border:'1px solid rgba(0,245,255,0.2)',
            color:'#00f5ff', fontSize:'0.75rem', fontWeight:700,
            letterSpacing:'0.15em', textTransform:'uppercase', marginBottom:'1rem',
          }}>
            Dev Notes
          </span>
          <h2 style={{
            fontSize:'clamp(1.75rem,4vw,2.75rem)', fontWeight:800, margin:0,
            background:'linear-gradient(135deg,#00f5ff,#7c3aed)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>
            Writing & Thoughts
          </h2>
          <p style={{ color:'#64748b', marginTop:'0.75rem' }}>
            Technical deep-dives, learnings, and opinions from the trenches.
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',
          gap:'1.25rem',
        }}>
          {blogData.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
