import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    tag: 'SALE 10% OFF',
    headline: 'CATCH BIG DEALS',
    sub: 'ON THE CEMENT',
    desc: 'Premium quality cement from top brands. Build stronger, build smarter.',
    cta: 'Shop Cement',
    bg: 'linear-gradient(135deg, #1a5c38 0%, #103d25 60%, #0a2819 100%)',
    accent: '#c8960c',
    emoji: '🏗️',
  },
  {
    tag: 'SALE 10% OFF',
    headline: 'CATCH BIG DEALS',
    sub: 'ON BRICKS & BLOCKS',
    desc: 'Karimnagar bricks, AAC blocks, red bricks — all at competitive prices.',
    cta: 'Shop Bricks',
    bg: 'linear-gradient(135deg, #2d4a1e 0%, #1a5c38 60%, #103d25 100%)',
    accent: '#e8b020',
    emoji: '🧱',
  },
  {
    tag: 'SALE 10% OFF',
    headline: 'CATCH BIG DEALS',
    sub: 'ON SAND & AGGREGATES',
    desc: 'River sand, M-sand, granite chips — delivered to your site in Hyderabad.',
    cta: 'Shop Aggregates',
    bg: 'linear-gradient(135deg, #4a3b1a 0%, #8a6522 60%, #5c4010 100%)',
    accent: '#f0c040',
    emoji: '⛏️',
  },
  {
    tag: 'SALE 10% OFF',
    headline: 'CATCH BIG DEALS',
    sub: 'ON TMT STEEL BARS',
    desc: 'Fe-500 & Fe-550 Grade TMT bars for maximum structural strength.',
    cta: 'Shop Steel',
    bg: 'linear-gradient(135deg, #1a2a3c 0%, #243a52 60%, #0f1e2e 100%)',
    accent: '#c8960c',
    emoji: '🔩',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  const go = (idx) => {
    if (animating) return
    setAnimating(true)
    setCurrent((idx + slides.length) % slides.length)
    setTimeout(() => setAnimating(false), 500)
  }

  useEffect(() => {
    const t = setInterval(() => go(current + 1), 5000)
    return () => clearInterval(t)
  }, [current])

  const s = slides[current]

  return (
    <>
      <section style={{
        background: s.bg,
        transition: 'background 0.6s ease',
        position: 'relative',
        overflow: 'hidden',
        minHeight: 'clamp(280px, 50vw, 460px)',
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: -80, right: -80,
          width: 320, height: 320, borderRadius: '50%',
          background: 'rgba(255,255,255,.04)',
          pointerEvents: 'none',
        }} />

        <div className="container hero-inner" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '48px 24px 60px',
          position: 'relative',
          zIndex: 1,
          gap: 24,
        }}>
          {/* Text */}
          <div style={{
            maxWidth: 540,
            opacity: animating ? 0 : 1,
            transform: animating ? 'translateX(-20px)' : 'translateX(0)',
            transition: 'opacity .4s, transform .4s',
            flex: 1,
          }}>
            <div style={{
              display: 'inline-block',
              background: s.accent,
              color: '#1a1a18',
              padding: '4px 12px', borderRadius: 4,
              fontSize: '0.76rem', fontWeight: 700,
              letterSpacing: '0.1em', marginBottom: 14,
            }}>
              {s.tag}
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.6rem, 5vw, 3.2rem)',
              fontWeight: 800, color: 'white',
              lineHeight: 1.1, marginBottom: 8,
            }}>
              {s.headline}
            </h1>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.1rem, 3vw, 2rem)',
              fontWeight: 700, color: s.accent, marginBottom: 14,
            }}>
              {s.sub}
            </h2>
            <p className="hero-desc" style={{
              color: 'rgba(255,255,255,.75)',
              marginBottom: 24, maxWidth: 400, lineHeight: 1.7,
              fontSize: 'clamp(0.82rem, 2vw, 0.95rem)',
            }}>
              {s.desc}
            </p>
            <a href="#" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: s.accent, color: '#1a1a18',
              padding: '12px 26px', borderRadius: 'var(--radius)',
              fontWeight: 700, fontSize: '0.92rem',
              boxShadow: '0 4px 16px rgba(0,0,0,.2)',
              transition: 'transform .2s, box-shadow .2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,.3)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,.2)' }}
            >
              {s.cta} →
            </a>
          </div>

          {/* Emoji — hidden on small mobile */}
          <div className="hero-emoji" style={{
            fontSize: 'clamp(64px, 10vw, 130px)',
            opacity: animating ? 0 : 0.9,
            transform: animating ? 'scale(.8)' : 'scale(1)',
            transition: 'all .4s ease',
            filter: 'drop-shadow(0 8px 24px rgba(0,0,0,.3))',
            flexShrink: 0,
          }}>
            {s.emoji}
          </div>
        </div>

        {/* Prev/Next buttons */}
        {[
          { side: 'left',  action: () => go(current - 1), Icon: ChevronLeft },
          { side: 'right', action: () => go(current + 1), Icon: ChevronRight },
        ].map(({ side, action, Icon }) => (
          <button key={side} onClick={action} style={{
            position: 'absolute',
            [side]: 12,
            top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,.15)', color: 'white',
            border: '1px solid rgba(255,255,255,.3)',
            width: 40, height: 40, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(4px)', cursor: 'pointer',
            transition: 'background .2s', zIndex: 2,
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.3)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,.15)'}
          >
            <Icon size={18} />
          </button>
        ))}

        {/* Dots */}
        <div style={{
          position: 'absolute', bottom: 14, left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', gap: 7, zIndex: 2,
        }}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => go(i)} style={{
              width: i === current ? 22 : 7,
              height: 7, borderRadius: 4,
              background: i === current ? s.accent : 'rgba(255,255,255,.4)',
              border: 'none', cursor: 'pointer',
              transition: 'all .3s ease',
            }} />
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 480px) {
          .hero-inner { flex-direction: column; text-align: center; padding: 36px 16px 52px !important; }
          .hero-emoji  { display: none !important; }
          .hero-desc   { margin-left: auto; margin-right: auto; }
        }
      `}</style>
    </>
  )
}