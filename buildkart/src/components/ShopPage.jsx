import { useState, useMemo } from 'react'
import { Heart, ShoppingCart, Star, ChevronRight, Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { CATEGORIES, getProductsByCategory, getCategoryById } from '../data/products'
import { useApp } from '../context/AppContext'

function Stars({ rating, size = 12 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={size}
          fill={i <= Math.round(rating) ? 'var(--accent)' : 'none'}
          color={i <= Math.round(rating) ? 'var(--accent)' : '#ccc'}
        />
      ))}
      <span style={{ fontSize: (size - 1) + 'px', color: 'var(--text-muted)', marginLeft: 3 }}>({rating})</span>
    </div>
  )
}

function BadgePill({ badge }) {
  if (!badge) return null
  const colors = {
    'Bestseller': { bg: '#e8f5ee', color: '#1a5c38' },
    'Top Rated':  { bg: '#fff3cd', color: '#856404' },
    'Sale':       { bg: '#fdecea', color: '#c0392b' },
    'Premium':    { bg: '#f0e6ff', color: '#6f42c1' },
    'Eco Choice': { bg: '#d4edda', color: '#155724' },
  }
  const s = colors[badge] || { bg: 'var(--bg)', color: 'var(--text-muted)' }
  return (
    <span style={{ background: s.bg, color: s.color, fontSize: '0.65rem', fontWeight: 700, padding: '2px 7px', borderRadius: 20, letterSpacing: '0.04em' }}>
      {badge}
    </span>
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
      onClick={() => onProductClick(product)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'white',
        border: `2px solid ${hovered ? 'var(--primary)' : 'var(--border)'}`,
        borderRadius: 12, overflow: 'hidden', cursor: 'pointer',
        transition: 'all var(--transition)',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        position: 'relative',
      }}
    >
      {discount && (
        <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 1, background: 'var(--red)', color: 'white', padding: '2px 7px', borderRadius: 4, fontSize: '0.68rem', fontWeight: 700 }}>
          -{discount}%
        </div>
      )}
      <button
        onClick={handleWish}
        style={{ position: 'absolute', top: 8, right: 8, zIndex: 1, width: 30, height: 30, borderRadius: '50%', background: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)', cursor: 'pointer', transition: 'transform .2s' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        <Heart size={14} fill={wished ? 'var(--red)' : 'none'} color={wished ? 'var(--red)' : '#aaa'} />
      </button>

      <div style={{ height: 150, background: 'linear-gradient(135deg, var(--bg), var(--accent-muted))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
        {product.emoji}
      </div>

      <div style={{ padding: '12px 14px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
          <span style={{ fontSize: '0.68rem', color: 'var(--primary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{product.brand}</span>
          <BadgePill badge={product.badge} />
        </div>
        <div style={{ fontWeight: 600, fontSize: '0.88rem', lineHeight: 1.3, marginBottom: 5, color: 'var(--text)' }}>{product.name}</div>
        <Stars rating={product.rating} />
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 7 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', color: 'var(--primary-dark)' }}>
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
            width: '100%', padding: '9px 0', borderRadius: 7,
            background: added ? 'var(--primary-dark)' : product.inStock ? 'var(--primary)' : 'var(--border)',
            color: product.inStock ? 'white' : 'var(--text-muted)',
            fontWeight: 700, fontSize: '0.82rem', border: 'none',
            cursor: product.inStock ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
            transition: 'background .2s',
          }}
        >
          <ShoppingCart size={13} />
          {!product.inStock ? 'Out of Stock' : added ? '✓ Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}

const SORT_OPTIONS = ['Default', 'Price: Low to High', 'Price: High to Low', 'Top Rated', 'Most Reviewed']

export default function ShopPage({ categoryId, onProductClick, onGoHome }) {
  const category = getCategoryById(categoryId)
  const allProducts = getProductsByCategory(categoryId)

  const [search, setSearch]           = useState('')
  const [sort, setSort]               = useState('Default')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sortOpen, setSortOpen]       = useState(false)

  const filtered = useMemo(() => {
    let list = [...allProducts]
    if (search)      list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
    if (inStockOnly) list = list.filter(p => p.inStock)
    if (sort === 'Price: Low to High')  list.sort((a, b) => a.price - b.price)
    if (sort === 'Price: High to Low')  list.sort((a, b) => b.price - a.price)
    if (sort === 'Top Rated')           list.sort((a, b) => b.rating - a.rating)
    if (sort === 'Most Reviewed')       list.sort((a, b) => b.reviewCount - a.reviewCount)
    return list
  }, [allProducts, search, sort, inStockOnly])

  if (!category) return null

  return (
    <>
      {/* Breadcrumb */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '12px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
          <button onClick={onGoHome} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontWeight: 500, fontSize: '0.84rem', padding: 0 }}>Home</button>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--text)', fontWeight: 600 }}>{category.name}</span>
        </div>
      </div>

      <main style={{ padding: 'clamp(24px, 4vw, 48px) 0', minHeight: '60vh' }}>
        <div className="container">

          {/* Category hero banner */}
          <div style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)', borderRadius: 14, padding: 'clamp(24px, 4vw, 40px)', marginBottom: 32, display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,.3))' }}>{category.emoji}</div>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'white', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', marginBottom: 8 }}>{category.name}</h1>
              <p style={{ color: 'rgba(255,255,255,.75)', fontSize: '0.9rem', maxWidth: 500 }}>{category.desc}</p>
              <div style={{ marginTop: 12, color: 'var(--accent-light)', fontWeight: 600, fontSize: '0.84rem' }}>{allProducts.length} products available</div>
            </div>
          </div>

          {/* Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
            {/* Search */}
            <div style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', background: 'white', border: '1.5px solid var(--border)', borderRadius: 8, padding: '0 12px', gap: 8 }}>
              <Search size={15} color="var(--text-muted)" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={`Search in ${category.name}…`}
                style={{ flex: 1, padding: '9px 0', border: 'none', outline: 'none', fontSize: '0.86rem', background: 'transparent' }}
              />
              {search && <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={14} /></button>}
            </div>

            {/* In Stock toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', fontSize: '0.84rem', fontWeight: 500, whiteSpace: 'nowrap' }} onClick={() => setInStockOnly(p => !p)}>
              <div style={{ width: 36, height: 20, borderRadius: 10, background: inStockOnly ? 'var(--primary)' : 'var(--border)', position: 'relative', transition: 'background .2s', cursor: 'pointer', flexShrink: 0 }}>
                <div style={{ position: 'absolute', top: 2, left: inStockOnly ? 18 : 2, width: 16, height: 16, borderRadius: '50%', background: 'white', transition: 'left .2s', boxShadow: '0 1px 3px rgba(0,0,0,.2)' }} />
              </div>
              In Stock Only
            </div>

            {/* Sort dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setSortOpen(p => !p)}
                style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 14px', background: 'white', border: '1.5px solid var(--border)', borderRadius: 8, fontWeight: 500, fontSize: '0.84rem', cursor: 'pointer', whiteSpace: 'nowrap' }}
              >
                <SlidersHorizontal size={14} /> Sort: {sort} <ChevronDown size={13} />
              </button>
              {sortOpen && (
                <div style={{ position: 'absolute', top: 'calc(100% + 4px)', right: 0, background: 'white', border: '1px solid var(--border)', borderRadius: 8, boxShadow: 'var(--shadow-lg)', minWidth: 200, zIndex: 50, animation: 'fadeUp .15s ease' }}>
                  {SORT_OPTIONS.map(opt => (
                    <button key={opt} onClick={() => { setSort(opt); setSortOpen(false) }} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '10px 16px', border: 'none', borderBottom: '1px solid var(--border)', background: sort === opt ? 'var(--accent-muted)' : 'white', fontWeight: sort === opt ? 700 : 400, fontSize: '0.84rem', cursor: 'pointer', color: sort === opt ? 'var(--primary-dark)' : 'var(--text)' }}>
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Results count */}
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 20 }}>
            Showing <strong style={{ color: 'var(--text)' }}>{filtered.length}</strong> of {allProducts.length} products
            {search && <> for <strong>"{search}"</strong></>}
          </div>

          {/* Product grid */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 24px' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
              <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-dark)', marginBottom: 8 }}>No products found</h3>
              <p style={{ color: 'var(--text-muted)' }}>Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
              {filtered.map((p, i) => (
                <div key={p.id} style={{ animation: `fadeUp .4s ease ${i * 0.04}s both` }}>
                  <ProductCard product={p} onProductClick={onProductClick} />
                </div>
              ))}
            </div>
          )}

          {/* Browse other categories */}
          <div style={{ marginTop: 56 }}>
            <h2 className="section-title" style={{ marginBottom: 32 }}>Browse Other Categories</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 32 }}>
              {CATEGORIES.filter(c => c.id !== categoryId).map(c => (
                <button key={c.id}
                  onClick={() => window.dispatchEvent(new CustomEvent('navigate-category', { detail: c.id }))}
                  style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 16px', borderRadius: 20, border: '1.5px solid var(--border)', background: 'white', fontSize: '0.84rem', fontWeight: 500, cursor: 'pointer', transition: 'all .2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.background = 'var(--accent-muted)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'white' }}
                >
                  {c.emoji} {c.name}
                </button>
              ))}
            </div>
          </div>

        </div>
      </main>
    </>
  )
}