import { CATEGORIES } from '../data/products'

export default function Categories({ onCategoryClick }) {
  return (
    <>
      <section style={{ padding: 'clamp(32px, 5vw, 56px) 0', background: 'var(--surface)' }}>
        <div className="container">
          <h2 className="section-title">Product Category</h2>
          <div className="cat-grid" style={{ marginTop: 40 }}>
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat.id}
                onClick={() => onCategoryClick(cat.id)}
                className="cat-card"
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  gap: 12, padding: '20px 12px',
                  background: 'var(--bg)', border: '2px solid var(--border)',
                  borderRadius: 12, textAlign: 'center',
                  cursor: 'pointer', color: 'var(--text)',
                  transition: 'all var(--transition)',
                  animation: `fadeUp .4s ease ${i * 0.04}s both`,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--primary)'
                  e.currentTarget.style.background = 'white'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'var(--bg)'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{
                  width: 64, height: 64,
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                  borderRadius: 12,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.7rem',
                  boxShadow: '0 4px 12px rgba(26,92,56,.25)',
                }}>
                  {cat.emoji}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.84rem', lineHeight: 1.3 }}>{cat.name}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .cat-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 14px;
        }
        @media (max-width: 480px) {
          .cat-grid { grid-template-columns: repeat(3, 1fr); gap: 10px; }
          .cat-card  { padding: 14px 8px !important; }
        }
        @media (max-width: 340px) {
          .cat-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </>
  )
}