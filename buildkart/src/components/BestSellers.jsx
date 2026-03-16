import { useState } from 'react'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { useApp } from '../context/AppContext'

// Pick a handful of bestsellers from the full products list
const BESTSELLER_IDS = [1, 3, 10, 13, 30, 40, 50, 60, 70, 80, 110, 130]
const bestsellers = PRODUCTS.filter(p => BESTSELLER_IDS.includes(p.id))

function Stars({ rating }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={11}
          fill={i <= Math.round(rating) ? 'var(--accent)' : 'none'}
          color={i <= Math.round(rating) ? 'var(--accent)' : '#ccc'}
        />
      ))}
      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginLeft: 3 }}>({rating})</span>
    </div>
  )
}

function ProductCard({ product, onProductClick }) {
  const { addToCart, toggleWishlist, isWishlisted } = useApp()
  const [added, setAdded] = useState(false)
  const [hovered, setHovered] = useState(false)
  const wished = isWishlisted(product.id)
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : null

  const handleAdd = (e) => {
    e.stopPropagation()
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const handleWish = (e) => {
    e.stopPropagation()
    toggleWishlist(product)
  }

  return (
    <div
      onClick={() => onProductClick && onProductClick(product)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'white',
        border: `2px solid ${hovered ? 'var(--primary)' : 'var(--border)'}`,
        borderRadius: 12, overflow: 'hidden',
        transition: 'all var(--transition)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        position: 'relative',
        cursor: 'pointer',
      }}
    >
      {discount && (
        <div style={{ position: 'absolute', top: 10, left: 10, background: 'var(--red)', color: 'white', padding: '2px 7px', borderRadius: 4, fontSize: '0.7rem', fontWeight: 700, zIndex: 1 }}>
          -{discount}%
        </div>
      )}

      <button
        onClick={handleWish}
        style={{ position: 'absolute', top: 8, right: 8, background: 'white', border: 'none', width: 30, height: 30, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)', cursor: 'pointer', zIndex: 1, transition: 'transform .2s' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        <Heart size={14} fill={wished ? 'var(--red)' : 'none'} color={wished ? 'var(--red)' : '#aaa'} />
      </button>

      <div style={{ height: 140, background: 'linear-gradient(135deg, var(--bg), var(--accent-muted))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
        {product.emoji}
      </div>

      <div style={{ padding: '12px 14px 16px' }}>
        <div style={{ fontSize: '0.68rem', color: 'var(--primary)', fontWeight: 600, marginBottom: 3, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {product.brand}
        </div>
        <div style={{ fontWeight: 600, fontSize: '0.87rem', marginBottom: 5, lineHeight: 1.3 }}>{product.name}</div>
        <Stars rating={product.rating} />

        <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 7, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--primary-dark)' }}>
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.oldPrice && (
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
              ₹{product.oldPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 10 }}>{product.unit}</div>

        <button
          onClick={handleAdd}
          style={{
            marginTop: 4, width: '100%', padding: '9px 0', borderRadius: 6,
            background: added ? 'var(--primary-dark)' : product.inStock ? 'var(--primary)' : 'var(--border)',
            color: product.inStock ? 'white' : 'var(--text-muted)',
            fontWeight: 600, fontSize: '0.82rem', border: 'none',
            cursor: product.inStock ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
            transition: 'background .2s',
          }}
        >
          <ShoppingCart size={14} />
          {!product.inStock ? 'Out of Stock' : added ? '✓ Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}

export default function BestSellers({ onCategoryClick }) {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? bestsellers : bestsellers.slice(0, 8)

  return (
    <>
      <section style={{ padding: 'clamp(32px, 5vw, 56px) 0', background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <h2 className="section-title">Best Sellers</h2>
            <a href="#" onClick={e => { e.preventDefault(); onCategoryClick && onCategoryClick('bricks-blocks') }}
              style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)', textDecoration: 'none' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--primary)'}
            >
              View all products →
            </a>
          </div>

          <div className="product-grid" style={{ marginTop: 36 }}>
            {visible.map((p, i) => (
              <div key={p.id} style={{ animation: `fadeUp .4s ease ${i * 0.05}s both` }}>
                <ProductCard product={p} onProductClick={onCategoryClick ? (prod) => {
                  // fire a custom event so App.jsx can navigate to product detail
                  window.dispatchEvent(new CustomEvent('navigate-product', { detail: prod }))
                } : undefined} />
              </div>
            ))}
          </div>

          {!showAll && bestsellers.length > 8 && (
            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <button
                onClick={() => setShowAll(true)}
                style={{ padding: '11px 30px', borderRadius: 8, border: '2px solid var(--primary)', background: 'transparent', color: 'var(--primary)', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', transition: 'all .2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.color = 'white' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--primary)' }}
              >
                Load More Products
              </button>
            </div>
          )}
        </div>
      </section>

      <style>{`
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
          gap: 18px;
        }
        @media (max-width: 640px) {
          .product-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
        }
        @media (max-width: 360px) {
          .product-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  )
}