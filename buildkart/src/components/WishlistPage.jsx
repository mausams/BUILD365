import { useState } from 'react'
import { X, ShoppingCart, Heart, ChevronRight, Share2, Trash2, ArrowLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'

function Breadcrumb({ onGoHome }) {
  return (
    <div style={{ background:'var(--surface)', borderBottom:'1px solid var(--border)', padding:'12px 0' }}>
      <div className="container" style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.84rem', color:'var(--text-muted)' }}>
        <button onClick={onGoHome} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--primary)', fontWeight:500, fontSize:'0.84rem', padding:0 }}
          onMouseEnter={e=>e.currentTarget.style.color='var(--accent)'}
          onMouseLeave={e=>e.currentTarget.style.color='var(--primary)'}
        >Home</button>
        <ChevronRight size={14}/>
        <span style={{ color:'var(--text)', fontWeight:600 }}>Wishlist</span>
      </div>
    </div>
  )
}

function EmptyWishlist({ onGoHome }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'80px 24px', textAlign:'center', animation:'fadeUp .5s ease' }}>
      <div style={{ width:120, height:120, borderRadius:'50%', background:'linear-gradient(135deg, var(--accent-muted), var(--bg))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'3.5rem', marginBottom:28, boxShadow:'var(--shadow-md)' }}>💔</div>
      <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.6rem', fontWeight:700, color:'var(--primary-dark)', marginBottom:10 }}>Your wishlist is empty</h2>
      <p style={{ color:'var(--text-muted)', maxWidth:360, lineHeight:1.7, marginBottom:28 }}>No products saved yet. Browse our store and click the ♥ on any product to save it here.</p>
      <button onClick={onGoHome} style={{ display:'inline-flex', alignItems:'center', gap:8, background:'var(--primary)', color:'white', padding:'12px 28px', borderRadius:'var(--radius)', fontWeight:700, fontSize:'0.92rem', border:'none', cursor:'pointer', transition:'background .2s' }}
        onMouseEnter={e=>e.currentTarget.style.background='var(--primary-dark)'}
        onMouseLeave={e=>e.currentTarget.style.background='var(--primary)'}
      ><ArrowLeft size={16}/> Continue Shopping</button>
    </div>
  )
}

function WishlistRow({ item, onRemove, onAddToCart, inCart }) {
  const [added, setAdded] = useState(false)
  const discount = item.oldPrice ? Math.round((1 - item.price / item.oldPrice) * 100) : null

  const handleAdd = () => {
    onAddToCart(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <tr style={{ borderBottom:'1px solid var(--border)', transition:'background .15s' }}
      onMouseEnter={e=>e.currentTarget.style.background='#fafaf7'}
      onMouseLeave={e=>e.currentTarget.style.background='white'}
    >
      <td style={{ padding:'18px 16px', width:44 }}>
        <button onClick={()=>onRemove(item.id)} style={{ width:28, height:28, borderRadius:'50%', background:'var(--bg)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'var(--text-muted)', transition:'all .2s' }}
          onMouseEnter={e=>{e.currentTarget.style.background='var(--red)';e.currentTarget.style.color='white';e.currentTarget.style.borderColor='var(--red)'}}
          onMouseLeave={e=>{e.currentTarget.style.background='var(--bg)';e.currentTarget.style.color='var(--text-muted)';e.currentTarget.style.borderColor='var(--border)'}}
        ><X size={13}/></button>
      </td>
      <td style={{ padding:'18px 16px', width:88 }}>
        <div style={{ width:72, height:72, background:'linear-gradient(135deg, var(--bg), var(--accent-muted))', borderRadius:10, border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem' }}>{item.emoji}</div>
      </td>
      <td style={{ padding:'18px 16px' }}>
        <div style={{ fontWeight:600, fontSize:'0.95rem', marginBottom:4 }}>{item.name}</div>
        <div style={{ fontSize:'0.74rem', color:'var(--primary)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em' }}>{item.categoryId}</div>
      </td>
      <td style={{ padding:'18px 16px', whiteSpace:'nowrap' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1rem', color:'var(--primary-dark)' }}>₹{item.price.toLocaleString('en-IN')}</span>
          {item.oldPrice && <span style={{ fontSize:'0.82rem', color:'var(--text-muted)', textDecoration:'line-through' }}>₹{item.oldPrice.toLocaleString('en-IN')}</span>}
          {discount && <span style={{ background:'var(--red)', color:'white', fontSize:'0.68rem', fontWeight:700, padding:'2px 6px', borderRadius:4 }}>-{discount}%</span>}
        </div>
      </td>
      <td style={{ padding:'18px 16px', whiteSpace:'nowrap' }}>
        <span style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'4px 10px', borderRadius:20, fontSize:'0.75rem', fontWeight:600, background: item.inStock ? '#e8f5ee' : '#fdecea', color: item.inStock ? '#1a5c38' : 'var(--red)' }}>
          <span style={{ width:6, height:6, borderRadius:'50%', background: item.inStock ? '#1a5c38' : 'var(--red)', display:'inline-block' }}/>
          {item.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </td>
      <td style={{ padding:'18px 16px' }}>
        <button onClick={handleAdd} disabled={!item.inStock} style={{ display:'inline-flex', alignItems:'center', gap:7, padding:'9px 18px', borderRadius:'var(--radius)', background: inCart ? 'var(--primary-dark)' : added ? 'var(--primary-dark)' : item.inStock ? 'var(--primary)' : 'var(--border)', color: item.inStock ? 'white' : 'var(--text-muted)', fontWeight:600, fontSize:'0.84rem', border:'none', cursor: item.inStock ? 'pointer' : 'not-allowed', transition:'background .2s', whiteSpace:'nowrap' }}>
          <ShoppingCart size={14}/>
          {inCart ? '✓ In Cart' : added ? '✓ Added!' : 'Add to Cart'}
        </button>
      </td>
    </tr>
  )
}

function WishlistCard({ item, onRemove, onAddToCart, inCart }) {
  const [added, setAdded] = useState(false)
  const discount = item.oldPrice ? Math.round((1 - item.price / item.oldPrice) * 100) : null

  const handleAdd = () => {
    onAddToCart(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div style={{ background:'white', border:'1px solid var(--border)', borderRadius:12, padding:'14px', display:'flex', gap:14, position:'relative', animation:'fadeUp .4s ease' }}>
      <button onClick={()=>onRemove(item.id)} style={{ position:'absolute', top:10, right:10, width:26, height:26, borderRadius:'50%', background:'var(--bg)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'var(--text-muted)' }}><X size={12}/></button>
      <div style={{ width:68, height:68, flexShrink:0, background:'linear-gradient(135deg, var(--bg), var(--accent-muted))', borderRadius:10, border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.8rem' }}>{item.emoji}</div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:'0.7rem', color:'var(--primary)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:2 }}>{item.categoryId}</div>
        <div style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:6 }}>{item.name}</div>
        <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap', marginBottom:8 }}>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1rem', color:'var(--primary-dark)' }}>₹{item.price.toLocaleString('en-IN')}</span>
          {item.oldPrice && <span style={{ fontSize:'0.78rem', color:'var(--text-muted)', textDecoration:'line-through' }}>₹{item.oldPrice.toLocaleString('en-IN')}</span>}
          {discount && <span style={{ background:'var(--red)', color:'white', fontSize:'0.65rem', fontWeight:700, padding:'2px 6px', borderRadius:4 }}>-{discount}%</span>}
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
          <span style={{ display:'inline-flex', alignItems:'center', gap:4, padding:'3px 9px', borderRadius:20, fontSize:'0.72rem', fontWeight:600, background: item.inStock ? '#e8f5ee' : '#fdecea', color: item.inStock ? '#1a5c38' : 'var(--red)' }}>
            <span style={{ width:5, height:5, borderRadius:'50%', background: item.inStock ? '#1a5c38' : 'var(--red)', display:'inline-block'}}/>
            {item.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
          <button onClick={handleAdd} disabled={!item.inStock} style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'7px 14px', borderRadius:6, background: inCart ? 'var(--primary-dark)' : added ? 'var(--primary-dark)' : item.inStock ? 'var(--primary)' : 'var(--border)', color: item.inStock ? 'white' : 'var(--text-muted)', fontWeight:600, fontSize:'0.78rem', border:'none', cursor: item.inStock ? 'pointer' : 'not-allowed' }}>
            <ShoppingCart size={12}/>
            {inCart ? '✓ In Cart' : added ? '✓ Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function WishlistPage({ onGoHome }) {
  const { wishlistItems, removeFromWishlist, clearWishlist, addToCart, isInCart } = useApp()
  const [shareMsg, setShareMsg] = useState(false)

  const inStockCount = wishlistItems.filter(i => i.inStock).length

  const handleAddAll = () => {
    wishlistItems.filter(i => i.inStock).forEach(p => addToCart(p))
  }

  return (
    <>
      <Breadcrumb onGoHome={onGoHome}/>
      <main style={{ padding:'clamp(24px, 4vw, 48px) 0', minHeight:'60vh' }}>
        <div className="container">
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12, marginBottom:28 }}>
            <div style={{ display:'flex', alignItems:'center', gap:12 }}>
              <div style={{ width:44, height:44, borderRadius:12, background:'linear-gradient(135deg, var(--primary), var(--primary-dark))', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Heart size={22} color="white" fill="white"/>
              </div>
              <div>
                <h1 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'clamp(1.4rem, 3vw, 1.9rem)', color:'var(--primary-dark)', lineHeight:1 }}>My Wishlist</h1>
                <p style={{ color:'var(--text-muted)', fontSize:'0.82rem', marginTop:3 }}>
                  {wishlistItems.length === 0 ? 'No items saved' : `${wishlistItems.length} item${wishlistItems.length > 1 ? 's' : ''} saved · ${inStockCount} in stock`}
                </p>
              </div>
            </div>
            {wishlistItems.length > 0 && (
              <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
                <button onClick={()=>{setShareMsg(true);setTimeout(()=>setShareMsg(false),2000)}} style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'9px 16px', borderRadius:'var(--radius)', border:'2px solid var(--border)', background:'white', color:'var(--text)', fontWeight:600, fontSize:'0.84rem', cursor:'pointer', transition:'all .2s' }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--primary)';e.currentTarget.style.color='var(--primary)'}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--text)'}}
                ><Share2 size={15}/>{shareMsg ? 'Link copied!' : 'Share Wishlist'}</button>
                <button onClick={clearWishlist} style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'9px 16px', borderRadius:'var(--radius)', background:'#fdecea', color:'var(--red)', fontWeight:600, fontSize:'0.84rem', border:'none', cursor:'pointer', transition:'all .2s' }}
                  onMouseEnter={e=>{e.currentTarget.style.background='var(--red)';e.currentTarget.style.color='white'}}
                  onMouseLeave={e=>{e.currentTarget.style.background='#fdecea';e.currentTarget.style.color='var(--red)'}}
                ><Trash2 size={15}/>Clear All</button>
              </div>
            )}
          </div>

          {wishlistItems.length === 0 ? (
            <EmptyWishlist onGoHome={onGoHome}/>
          ) : (
            <>
              {/* Desktop table */}
              <div className="wishlist-table-wrap" style={{ background:'white', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden', boxShadow:'var(--shadow-sm)' }}>
                <table style={{ width:'100%', borderCollapse:'collapse' }}>
                  <thead>
                    <tr style={{ background:'var(--bg)', borderBottom:'2px solid var(--border)' }}>
                      {['','','Product Name','Unit Price','Stock Status','Action'].map((h,i)=>(
                        <th key={i} style={{ padding:'14px 16px', textAlign:'left', fontSize:'0.78rem', fontWeight:700, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.07em', whiteSpace:'nowrap' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {wishlistItems.map(item=>(
                      <WishlistRow key={item.id} item={item} onRemove={removeFromWishlist} onAddToCart={addToCart} inCart={isInCart(item.id)}/>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="wishlist-cards" style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {wishlistItems.map(item=>(
                  <WishlistCard key={item.id} item={item} onRemove={removeFromWishlist} onAddToCart={addToCart} inCart={isInCart(item.id)}/>
                ))}
              </div>

              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12, marginTop:28 }}>
                <button onClick={onGoHome} style={{ display:'inline-flex', alignItems:'center', gap:7, padding:'10px 20px', borderRadius:'var(--radius)', border:'2px solid var(--primary)', background:'transparent', color:'var(--primary)', fontWeight:600, fontSize:'0.88rem', cursor:'pointer', transition:'all .2s' }}
                  onMouseEnter={e=>{e.currentTarget.style.background='var(--primary)';e.currentTarget.style.color='white'}}
                  onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--primary)'}}
                ><ArrowLeft size={15}/>Continue Shopping</button>
                <button onClick={handleAddAll} style={{ display:'inline-flex', alignItems:'center', gap:7, padding:'10px 24px', borderRadius:'var(--radius)', background:'var(--accent)', color:'#1a1a18', fontWeight:700, fontSize:'0.88rem', border:'none', cursor:'pointer', transition:'background .2s' }}
                  onMouseEnter={e=>e.currentTarget.style.background='var(--accent-light)'}
                  onMouseLeave={e=>e.currentTarget.style.background='var(--accent)'}
                ><ShoppingCart size={15}/>Add All to Cart</button>
              </div>
            </>
          )}
        </div>
      </main>
      <style>{`
        .wishlist-table-wrap { display: block; }
        .wishlist-cards      { display: none;  }
        @media (max-width: 700px) {
          .wishlist-table-wrap { display: none;  }
          .wishlist-cards      { display: flex;  }
        }
      `}</style>
    </>
  )
}