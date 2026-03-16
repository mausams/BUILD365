import { Truck, Headphones, CreditCard, Shield, RefreshCw } from 'lucide-react'

const features = [
  { icon: <Truck size={26} />,       title: 'Free Delivery',   desc: 'On orders over ₹5000' },
  { icon: <Headphones size={26} />,  title: 'Support 24/7',    desc: '24 hours, 7 days a week' },
  { icon: <CreditCard size={26} />,  title: 'Secure Payment',  desc: 'Multiple payment methods' },
  { icon: <Shield size={26} />,      title: 'Trusted by 2000+',desc: 'Major brands & builders' },
  { icon: <RefreshCw size={26} />,   title: 'Easy Returns',    desc: 'Within 30 days exchange' },
]

export default function Features() {
  return (
    <>
      <section style={{
        background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)',
        padding: 'clamp(24px, 4vw, 40px) 0',
      }}>
        <div className="container features-grid">
          {features.map((f, i) => (
            <div key={f.title} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px', borderRadius: 10,
              background: 'rgba(255,255,255,.06)',
              border: '1px solid rgba(255,255,255,.1)',
              transition: 'background .2s',
              animation: `fadeUp .4s ease ${i * 0.08}s both`,
              cursor: 'default',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.12)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,.06)'}
            >
              <div style={{ color: 'var(--accent-light)', flexShrink: 0 }}>{f.icon}</div>
              <div>
                <div style={{ color: 'white', fontWeight: 700, fontSize: '0.88rem' }}>{f.title}</div>
                <div style={{ color: 'rgba(255,255,255,.65)', fontSize: '0.76rem', marginTop: 2 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 16px;
        }
        @media (max-width: 480px) {
          .features-grid {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }
        }
        @media (max-width: 360px) {
          .features-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  )
}