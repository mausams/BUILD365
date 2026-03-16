import { useState } from 'react'
import { Search, Heart, ShoppingCart, User, ChevronDown, Menu, X, Phone } from 'lucide-react'
import { PRODUCTS, CATEGORIES } from '../data/products'

const categories = [
  { name: 'Bricks & Blocks',        id: 'bricks-blocks'   },
  { name: 'Cement',                  id: 'cement'          },
  { name: 'Sand & Aggregates',       id: 'sand-aggregates' },
  { name: 'RMC (Ready Mix Concrete)',id: 'rmc'             },
  { name: 'TMT Steel Bars',          id: 'tmt-steel'       },
  { name: 'UPVC Doors & Windows',    id: 'upvc-doors'      },
  { name: 'Tiles',                   id: 'tiles'           },
  { name: 'Natural Stones',          id: 'natural-stones'  },
  { name: 'Paints & Finishes',       id: 'paints'          },
  { name: 'Electrical Materials',    id: 'electrical'      },
  { name: 'Construction Chemicals',  id: 'chemicals'       },
  { name: 'Plumbing',                id: 'plumbing'        },
  { name: 'Sanitaryware',            id: 'sanitaryware'    },
  { name: 'Wooden Products',         id: 'wooden-products' },
  { name: 'Roofing Solutions',       id: 'roofing'         },
]

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Building Materials', href: '#', children: categories.slice(0, 8) },
  { label: 'Real Estate', href: '#' },
  { label: 'Company', href: '#', children: ['FAQs', 'Contact'] },
  { label: 'Order Tracking', href: '#' },
]

export default function Header({ onWishlistClick, onCartClick, onLogoClick, onCategoryClick, onAccountClick, onProductClick }) {
  const [cartCount] = useState(0)
  const [wishCount] = useState(0)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [catOpen, setCatOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')
  const [expandedMobileNav, setExpandedMobileNav] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [suggestions, setSuggestions] = useState({ products: [], categories: [] })

  const handleSearchChange = (e) => {
    const val = e.target.value
    setSearchVal(val)
    
    if (val.trim().length === 0) {
      setShowSuggestions(false)
      setSuggestions({ products: [], categories: [] })
      return
    }

    const lowerVal = val.toLowerCase()
    
    // Filter products by name
    const matchedProducts = PRODUCTS
      .filter(p => p.name.toLowerCase().includes(lowerVal))
      .slice(0, 5) // Limit to 5 products

    // Filter categories
    const matchedCategories = CATEGORIES
      .filter(c => c.name.toLowerCase().includes(lowerVal))
      .slice(0, 5) // Limit to 5 categories

    setSuggestions({ products: matchedProducts, categories: matchedCategories })
    setShowSuggestions(matchedProducts.length > 0 || matchedCategories.length > 0)
  }

  return (
    <>
      <header style={{
        background: 'var(--surface)',
        boxShadow: 'var(--shadow-md)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>

        {/* ── Main header row ── */}
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '12px 24px',
        }}>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setDrawerOpen(true)}
            style={{
              display: 'none',
              padding: 8,
              borderRadius: 'var(--radius)',
              background: 'var(--bg)',
              flexShrink: 0,
            }}
            className="mobile-only"
          >
            <Menu size={22} />
          </button>

          {/* Logo */}
          <a href="#" onClick={e => { e.preventDefault(); onLogoClick?.() }} style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ color: 'var(--accent-light)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem' }}>B</span>
            </div>
            <div className="desktop-only">
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--primary-dark)', lineHeight: 1 }}>BUILD 365</div>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Construction Materials</div>
            </div>
            <div className="mobile-only" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--primary-dark)' }}>
              BUILD 365
            </div>
          </a>

          {/* Category dropdown — desktop only */}
          <div style={{ position: 'relative', flexShrink: 0 }} className="desktop-only">
            <button
              onClick={() => setCatOpen(p => !p)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'var(--primary)', color: 'white',
                padding: '10px 14px', borderRadius: 'var(--radius)',
                fontWeight: 600, fontSize: '0.82rem', whiteSpace: 'nowrap',
              }}
            >
              <Menu size={15} /> All Categories <ChevronDown size={13} />
            </button>
            {catOpen && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 4px)', left: 0,
                background: 'white', boxShadow: 'var(--shadow-lg)',
                borderRadius: 'var(--radius)', minWidth: 220,
                zIndex: 200, border: '1px solid var(--border)',
                animation: 'fadeUp .2s ease',
                maxHeight: 360, overflowY: 'auto',
              }}>
                {categories.map(c => (
                  <a key={c.id} href="#" onClick={e => { e.preventDefault(); setCatOpen(false); onCategoryClick?.(c.id) }} style={{
                    display: 'block', padding: '9px 16px',
                    fontSize: '0.84rem', borderBottom: '1px solid var(--border)',
                    transition: 'background var(--transition)',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-muted)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'white'}
                  >
                    {c.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Search bar — hidden on mobile, toggleable */}
          <div
            className="desktop-only"
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              background: 'var(--bg)',
              border: '2px solid var(--border)',
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
              transition: 'border-color var(--transition)',
              position: 'relative',
            }}
            onFocus={() => searchVal && setShowSuggestions(true)}
          >
            <input
              value={searchVal}
              onChange={handleSearchChange}
              onFocus={() => searchVal && setShowSuggestions(true)}
              placeholder="Search for cement, bricks, steel…"
              style={{
                flex: 1, padding: '10px 14px',
                background: 'transparent', border: 'none',
                outline: 'none', fontSize: '0.88rem', color: 'var(--text)',
              }}
            />
            <button style={{
              padding: '10px 16px', background: 'var(--accent)',
              color: 'white', fontWeight: 600, fontSize: '0.84rem',
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
              <Search size={15} /> Search
            </button>

            {/* Suggestions Dropdown */}
            {showSuggestions && (suggestions.products.length > 0 || suggestions.categories.length > 0) && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                background: 'white',
                border: '1px solid var(--border)',
                borderTop: 'none',
                borderRadius: '0 0 var(--radius) var(--radius)',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 300,
                maxHeight: 400,
                overflowY: 'auto',
              }}>
                {/* Suggested Products */}
                {suggestions.products.map(product => (
                  <button
                    key={`prod-${product.id}`}
                    onClick={() => {
                      setSearchVal('')
                      setShowSuggestions(false)
                      setSuggestions({ products: [], categories: [] })
                      onProductClick?.(product)
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      width: '100%',
                      padding: '12px 14px',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid var(--border)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'background var(--transition)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <Search size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.9rem', color: 'var(--text)' }}>
                      {product.name}
                    </span>
                  </button>
                ))}

                {/* Suggested Categories */}
                {suggestions.categories.map(cat => (
                  <button
                    key={`cat-${cat.id}`}
                    onClick={() => {
                      setSearchVal('')
                      setShowSuggestions(false)
                      setSuggestions({ products: [], categories: [] })
                      onCategoryClick(cat.id)
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      width: '100%',
                      padding: '12px 14px',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid var(--border)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'background var(--transition)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <Search size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.9rem', color: 'var(--text)' }}>
                      {cat.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile search icon */}
          <button
            onClick={() => setSearchOpen(p => !p)}
            className="mobile-only"
            style={{
              marginLeft: 'auto',
              padding: 8, borderRadius: 'var(--radius)',
              background: 'var(--bg)', flexShrink: 0,
            }}
          >
            <Search size={20} />
          </button>

          {/* Action icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
            <button onClick={onAccountClick} className="desktop-only" style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 2, padding: '7px 10px', borderRadius: 'var(--radius)',
              background: 'transparent', color: 'var(--text)', position: 'relative',
              transition: 'background var(--transition)',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <User size={20} />
              <span style={{ fontSize: '0.62rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Account</span>
            </button>

            {[
              { icon: <Heart size={20} />, label: 'Wishlist', count: wishCount, onClick: onWishlistClick },
              { icon: <ShoppingCart size={20} />, label: 'Cart', count: cartCount, onClick: onCartClick },
            ].map(({ icon, label, count, onClick }) => (
              <button key={label} onClick={onClick} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: 2, padding: '7px 10px', borderRadius: 'var(--radius)',
                background: 'transparent', color: 'var(--text)', position: 'relative',
                transition: 'background var(--transition)',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {icon}
                <span className="desktop-only" style={{ fontSize: '0.62rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</span>
                {count !== null && (
                  <span style={{
                    position: 'absolute', top: 4, right: 6,
                    background: 'var(--accent)', color: 'white',
                    borderRadius: '50%', width: 17, height: 17,
                    fontSize: '0.62rem', fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile search bar — slides down when open */}
        {searchOpen && (
          <div className="mobile-only" style={{
            padding: '8px 16px 12px',
            borderTop: '1px solid var(--border)',
            display: 'flex', gap: 8, animation: 'fadeUp .2s ease',
            position: 'relative',
            flexWrap: 'wrap',
          }}>
            <input
              autoFocus
              value={searchVal}
              onChange={handleSearchChange}
              onFocus={() => searchVal && setShowSuggestions(true)}
              placeholder="Search for cement, bricks, steel…"
              style={{
                flex: 1, padding: '10px 14px',
                background: 'var(--bg)', border: '2px solid var(--primary)',
                borderRadius: 'var(--radius)', outline: 'none',
                fontSize: '0.9rem', color: 'var(--text)',
              }}
            />
            <button style={{
              padding: '10px 16px', background: 'var(--accent)',
              color: 'white', fontWeight: 600, borderRadius: 'var(--radius)',
              fontSize: '0.84rem',
            }}>
              Go
            </button>

            {/* Mobile Suggestions Dropdown */}
            {showSuggestions && (suggestions.products.length > 0 || suggestions.categories.length > 0) && (
              <div style={{
                width: '100%',
                background: 'white',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 300,
                maxHeight: 300,
                overflowY: 'auto',
                marginTop: 4,
              }}>
                {/* Suggested Products */}
                {suggestions.products.map(product => (
                  <button
                    key={`m-prod-${product.id}`}
                    onClick={() => {
                      setSearchVal('')
                      setShowSuggestions(false)
                      setSuggestions({ products: [], categories: [] })
                      setSearchOpen(false)
                      onProductClick?.(product)
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      width: '100%',
                      padding: '12px',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid var(--border)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'background var(--transition)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <Search size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text)' }}>
                      {product.name}
                    </span>
                  </button>
                ))}

                {/* Suggested Categories */}
                {suggestions.categories.map(cat => (
                  <button
                    key={`m-cat-${cat.id}`}
                    onClick={() => {
                      setSearchVal('')
                      setShowSuggestions(false)
                      setSuggestions({ products: [], categories: [] })
                      setSearchOpen(false)
                      onCategoryClick(cat.id)
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      width: '100%',
                      padding: '12px',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid var(--border)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'background var(--transition)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <Search size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text)' }}>
                      {cat.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Desktop Nav bar ── */}
        <nav className="desktop-only" style={{
          background: 'var(--primary)',
          borderTop: '1px solid rgba(255,255,255,.1)',
        }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
            {navLinks.map(link => (
              <div
                key={link.label}
                style={{ position: 'relative' }}
                onMouseEnter={() => setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a href={link.href} style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '12px 16px', color: 'rgba(255,255,255,.9)',
                  fontWeight: 500, fontSize: '0.86rem', whiteSpace: 'nowrap',
                  transition: 'color var(--transition)',
                }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent-light)'; e.currentTarget.style.background = 'rgba(255,255,255,.08)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,.9)'; e.currentTarget.style.background = 'transparent' }}
                >
                  {link.label}
                  {link.children && <ChevronDown size={13} />}
                </a>
                {link.children && activeDropdown === link.label && (
                  <div style={{
                    position: 'absolute', top: '100%', left: 0,
                    background: 'white', boxShadow: 'var(--shadow-lg)',
                    borderRadius: '0 0 var(--radius) var(--radius)',
                    minWidth: 220, zIndex: 200, border: '1px solid var(--border)',
                    animation: 'fadeUp .15s ease',
                  }}>
                    {link.children.map(c => (
                      <a key={typeof c === 'object' ? c.id : c} href="#"
                        onClick={e => { e.preventDefault(); if (typeof c === 'object') { setActiveDropdown(null); onCategoryClick?.(c.id) } }}
                        style={{
                          display: 'block', padding: '9px 18px',
                          fontSize: '0.84rem', borderBottom: '1px solid var(--border)',
                          color: 'var(--text)', transition: 'background var(--transition)',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-muted)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'white'}
                      >
                        {typeof c === 'object' ? c.name : c}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>
      </header>

      {/* ── Mobile Drawer Overlay ── */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,.5)',
            zIndex: 300,
            animation: 'fadeUp .2s ease',
          }}
        />
      )}

      {/* ── Mobile Drawer ── */}
      <div style={{
        position: 'fixed', top: 0, left: 0,
        width: '80%', maxWidth: 320,
        height: '100dvh',
        background: 'white',
        zIndex: 400,
        overflowY: 'auto',
        transform: drawerOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform .3s ease',
        boxShadow: 'var(--shadow-lg)',
      }}>
        {/* Drawer header */}
        <div style={{
          background: 'var(--primary-dark)',
          padding: '16px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span style={{ fontFamily: 'var(--font-display)', color: 'white', fontWeight: 800, fontSize: '1.1rem' }}>BUILD 365</span>
          <button onClick={() => setDrawerOpen(false)} style={{ background: 'none', color: 'white', padding: 4 }}>
            <X size={22} />
          </button>
        </div>

        {/* Account row */}
        <div style={{
          padding: '14px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'var(--bg)',
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <User size={18} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>My Account</div>
            <a href="#" style={{ fontSize: '0.76rem', color: 'var(--primary)' }}>Sign In / Register</a>
          </div>
        </div>

        {/* Nav links */}
        <div style={{ padding: '8px 0' }}>
          {navLinks.map(link => (
            <div key={link.label}>
              <div
                onClick={() => link.children ? setExpandedMobileNav(p => p === link.label ? null : link.label) : null}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '13px 20px',
                  borderBottom: '1px solid var(--border)',
                  fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer',
                  color: 'var(--text)',
                }}
              >
                <a href={link.href} style={{ flex: 1 }}>{link.label}</a>
                {link.children && (
                  <ChevronDown
                    size={16}
                    style={{
                      transform: expandedMobileNav === link.label ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform .2s',
                    }}
                  />
                )}
              </div>
              {link.children && expandedMobileNav === link.label && (
                <div style={{ background: 'var(--bg)' }}>
                  {link.children.map(c => (
                    <a key={typeof c === 'object' ? c.id : c} href="#"
                      onClick={e => { e.preventDefault(); if (typeof c === 'object') { setDrawerOpen(false); onCategoryClick?.(c.id) } }}
                      style={{
                        display: 'block', padding: '10px 32px',
                        fontSize: '0.84rem', color: 'var(--text-muted)',
                        borderBottom: '1px solid var(--border)',
                      }}>
                      › {typeof c === 'object' ? c.name : c}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact in drawer */}
        <div style={{ padding: '16px 20px', marginTop: 8, background: 'var(--bg)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            <Phone size={14} color="var(--primary)" />
            <span>+91 7658 915 496</span>
          </div>
        </div>
      </div>

      <style>{`
        .mobile-only  { display: none !important; }
        .desktop-only { display: flex !important; }
        @media (max-width: 768px) {
          .mobile-only  { display: flex !important; }
          .desktop-only { display: none !important; }
        }
      `}</style>
    </>
  )
}