import { useState } from 'react'
import { Heart, ShoppingCart, Star, ChevronRight, Minus, Plus, Truck, ShieldCheck, RefreshCw, Share2, ArrowLeft, CheckCircle, ThumbsUp } from 'lucide-react'
import { getCategoryById, getRelatedProducts } from '../data/products'
import { useApp } from '../context/AppContext'

function Stars({ rating, size = 14, interactive = false, onRate }) {
  const [hovered, setHovered] = useState(0)
  return (
    <div style={{ display:'flex', alignItems:'center', gap:3 }}>
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={size}
          fill={i <= (interactive ? (hovered||rating) : Math.round(rating)) ? 'var(--accent)' : 'none'}
          color={i <= (interactive ? (hovered||rating) : Math.round(rating)) ? 'var(--accent)' : '#ccc'}
          style={{ cursor: interactive ? 'pointer' : 'default', transition:'transform .1s' }}
          onMouseEnter={() => interactive && setHovered(i)}
          onMouseLeave={() => interactive && setHovered(0)}
          onClick={() => interactive && onRate?.(i)}
        />
      ))}
    </div>
  )
}

function RatingBar({ label, count, total }) {
  const pct = total > 0 ? (count / total) * 100 : 0
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
      <span style={{ fontSize:'0.78rem', color:'var(--text-muted)', minWidth:32, textAlign:'right' }}>{label}★</span>
      <div style={{ flex:1, height:7, background:'var(--border)', borderRadius:4, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${pct}%`, background:'var(--accent)', borderRadius:4, transition:'width .4s' }}/>
      </div>
      <span style={{ fontSize:'0.76rem', color:'var(--text-muted)', minWidth:24 }}>{count}</span>
    </div>
  )
}

function ReviewCard({ review }) {
  const [helpful, setHelpful] = useState(0)
  return (
    <div style={{ background:'white', border:'1px solid var(--border)', borderRadius:12, padding:'18px 20px', animation:'fadeUp .4s ease' }}>
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:12, marginBottom:10 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:40, height:40, borderRadius:'50%', background:'linear-gradient(135deg, var(--primary), var(--primary-dark))', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <span style={{ color:'var(--accent-light)', fontWeight:800, fontSize:'1rem' }}>{review.name.charAt(0)}</span>
          </div>
          <div>
            <div style={{ fontWeight:700, fontSize:'0.9rem' }}>{review.name}</div>
            <div style={{ fontSize:'0.74rem', color:'var(--text-muted)' }}>{review.date}</div>
          </div>
        </div>
        <Stars rating={review.rating} size={13}/>
      </div>
      <div style={{ fontWeight:700, fontSize:'0.88rem', marginBottom:6, color:'var(--primary-dark)' }}>{review.title}</div>
      <p style={{ fontSize:'0.86rem', color:'var(--text-muted)', lineHeight:1.7, marginBottom:12 }}>{review.comment}</p>
      <button onClick={()=>setHelpful(p=>p+1)} style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'5px 12px', borderRadius:20, border:'1px solid var(--border)', background:'var(--bg)', color:'var(--text-muted)', fontSize:'0.74rem', fontWeight:500, cursor:'pointer', transition:'all .2s' }}
        onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--primary)';e.currentTarget.style.color='var(--primary)'}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--text-muted)'}}
      >
        <ThumbsUp size={12}/> Helpful {helpful > 0 && `(${helpful})`}
      </button>
    </div>
  )
}

function WriteReviewForm({ onSubmit }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name:'', rating:0, title:'', comment:'' })
  const [error, setError] = useState('')

  const submit = () => {
    if (!form.name || !form.rating || !form.title || !form.comment) { setError('Please fill all fields and select a rating.'); return }
    onSubmit({ ...form, id: Date.now(), date: new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}) })
    setForm({ name:'', rating:0, title:'', comment:'' })
    setError('')
    setOpen(false)
  }

  if (!open) return (
    <button onClick={()=>setOpen(true)} style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'11px 22px', borderRadius:'var(--radius)', background:'var(--primary)', color:'white', fontWeight:700, fontSize:'0.88rem', border:'none', cursor:'pointer', transition:'background .2s' }}
      onMouseEnter={e=>e.currentTarget.style.background='var(--primary-dark)'}
      onMouseLeave={e=>e.currentTarget.style.background='var(--primary)'}
    ><Star size={15}/> Write a Review</button>
  )

  return (
    <div style={{ background:'white', border:'2px solid var(--primary)', borderRadius:14, padding:'24px', animation:'fadeUp .3s ease' }}>
      <h3 style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1.1rem', color:'var(--primary-dark)', marginBottom:20 }}>Write Your Review</h3>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        <div>
          <label style={{ fontSize:'0.78rem', fontWeight:600, color:'var(--text-muted)', display:'block', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.06em' }}>Your Name *</label>
          <input value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="Enter your name"
            style={{ width:'100%', padding:'9px 12px', border:'1.5px solid var(--border)', borderRadius:7, outline:'none', fontSize:'0.88rem' }}
            onFocus={e=>e.target.style.borderColor='var(--primary)'}
            onBlur={e=>e.target.style.borderColor='var(--border)'}
          />
        </div>
        <div>
          <label style={{ fontSize:'0.78rem', fontWeight:600, color:'var(--text-muted)', display:'block', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.06em' }}>Your Rating *</label>
          <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:6 }}>
            <Stars rating={form.rating} size={22} interactive onRate={r=>setForm(f=>({...f,rating:r}))}/>
            {form.rating>0 && <span style={{ fontSize:'0.8rem', color:'var(--text-muted)' }}>{['','Poor','Fair','Good','Very Good','Excellent'][form.rating]}</span>}
          </div>
        </div>
      </div>
      <div style={{ marginTop:14 }}>
        <label style={{ fontSize:'0.78rem', fontWeight:600, color:'var(--text-muted)', display:'block', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.06em' }}>Review Title *</label>
        <input value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder="Summarize your experience"
          style={{ width:'100%', padding:'9px 12px', border:'1.5px solid var(--border)', borderRadius:7, outline:'none', fontSize:'0.88rem' }}
          onFocus={e=>e.target.style.borderColor='var(--primary)'}
          onBlur={e=>e.target.style.borderColor='var(--border)'}
        />
      </div>
      <div style={{ marginTop:14 }}>
        <label style={{ fontSize:'0.78rem', fontWeight:600, color:'var(--text-muted)', display:'block', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.06em' }}>Your Review *</label>
        <textarea value={form.comment} onChange={e=>setForm(f=>({...f,comment:e.target.value}))} placeholder="Tell others about your experience with this product..." rows={4}
          style={{ width:'100%', padding:'9px 12px', border:'1.5px solid var(--border)', borderRadius:7, outline:'none', fontSize:'0.88rem', resize:'vertical', fontFamily:'var(--font-body)' }}
          onFocus={e=>e.target.style.borderColor='var(--primary)'}
          onBlur={e=>e.target.style.borderColor='var(--border)'}
        />
      </div>
      {error && <p style={{ color:'var(--red)', fontSize:'0.78rem', marginTop:8 }}>{error}</p>}
      <div style={{ display:'flex', gap:10, marginTop:16 }}>
        <button onClick={submit} style={{ padding:'10px 24px', background:'var(--primary)', color:'white', borderRadius:7, fontWeight:700, fontSize:'0.88rem', border:'none', cursor:'pointer', transition:'background .2s' }}
          onMouseEnter={e=>e.currentTarget.style.background='var(--primary-dark)'}
          onMouseLeave={e=>e.currentTarget.style.background='var(--primary)'}
        >Submit Review</button>
        <button onClick={()=>{setOpen(false);setError('')}} style={{ padding:'10px 20px', background:'transparent', color:'var(--text-muted)', borderRadius:7, fontWeight:600, fontSize:'0.88rem', border:'1.5px solid var(--border)', cursor:'pointer' }}>Cancel</button>
      </div>
    </div>
  )
}

function RelatedCard({ product, onClick }) {
  const [hovered, setHovered] = useState(false)
  const discount = product.oldPrice ? Math.round((1-product.price/product.oldPrice)*100) : null
  return (
    <div onClick={()=>onClick(product)} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
      style={{ background:'white', border:`2px solid ${hovered?'var(--primary)':'var(--border)'}`, borderRadius:12, overflow:'hidden', cursor:'pointer', transition:'all var(--transition)', transform:hovered?'translateY(-3px)':'none', boxShadow:hovered?'var(--shadow-md)':'var(--shadow-sm)' }}>
      <div style={{ height:120, background:'linear-gradient(135deg, var(--bg), var(--accent-muted))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2.5rem' }}>{product.emoji}</div>
      <div style={{ padding:'10px 12px 14px' }}>
        <div style={{ fontWeight:600, fontSize:'0.84rem', marginBottom:4, lineHeight:1.3 }}>{product.name}</div>
        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'0.9rem', color:'var(--primary-dark)' }}>₹{product.price.toLocaleString('en-IN')}</span>
          {product.oldPrice && <span style={{ fontSize:'0.74rem', color:'var(--text-muted)', textDecoration:'line-through' }}>₹{product.oldPrice.toLocaleString('en-IN')}</span>}
          {discount && <span style={{ background:'var(--red)', color:'white', fontSize:'0.62rem', fontWeight:700, padding:'1px 5px', borderRadius:3 }}>-{discount}%</span>}
        </div>
      </div>
    </div>
  )
}

export default function ProductDetailPage({ product, onGoHome, onCategoryClick, onProductClick }) {
  const { addToCart, toggleWishlist, isWishlisted } = useApp()
  const [qty, setQty] = useState(product.minQty||1)
  const [added, setAdded] = useState(false)
  const [activeTab, setActiveTab] = useState('description')
  const [shareMsg, setShareMsg] = useState(false)
  const [userReviews, setUserReviews] = useState([])

  const wished = isWishlisted(product.id)
  const category = getCategoryById(product.categoryId)
  const related = getRelatedProducts(product)
  const discount = product.oldPrice ? Math.round((1-product.price/product.oldPrice)*100) : null
  const subtotal = (product.price*qty).toLocaleString('en-IN',{minimumFractionDigits:2})

  const allReviews = [...(product.reviewsList||[]), ...userReviews]
  const ratingDist = [5,4,3,2,1].map(r=>({ r, count: allReviews.filter(rv=>rv.rating===r).length }))

  const handleAddToCart = () => {
    addToCart(product, qty)
    setAdded(true)
    setTimeout(()=>setAdded(false), 2000)
  }

  return (
    <>
      <div style={{ background:'var(--surface)', borderBottom:'1px solid var(--border)', padding:'12px 0' }}>
        <div className="container" style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.84rem', color:'var(--text-muted)', flexWrap:'wrap' }}>
          <button onClick={onGoHome} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--primary)', fontWeight:500, fontSize:'0.84rem', padding:0 }}>Home</button>
          <ChevronRight size={13}/>
          <button onClick={()=>onCategoryClick(product.categoryId)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--primary)', fontWeight:500, fontSize:'0.84rem', padding:0 }}>{category?.name}</button>
          <ChevronRight size={13}/>
          <span style={{ color:'var(--text)', fontWeight:600 }}>{product.name}</span>
        </div>
      </div>

      <main style={{ padding:'clamp(24px, 4vw, 48px) 0' }}>
        <div className="container">
          <button onClick={()=>onCategoryClick(product.categoryId)} style={{ display:'inline-flex', alignItems:'center', gap:6, background:'none', border:'none', cursor:'pointer', color:'var(--primary)', fontWeight:600, fontSize:'0.84rem', marginBottom:24, padding:0, transition:'gap .2s' }}
            onMouseEnter={e=>e.currentTarget.style.gap='10px'}
            onMouseLeave={e=>e.currentTarget.style.gap='6px'}
          ><ArrowLeft size={16}/>Back to {category?.name}</button>

          <div className="product-detail-grid">
            {/* Left — image */}
            <div>
              <div style={{ background:'linear-gradient(135deg, var(--bg) 0%, var(--accent-muted) 100%)', borderRadius:16, border:'2px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', height:'clamp(260px, 40vw, 420px)', fontSize:'clamp(5rem, 12vw, 9rem)', position:'relative', overflow:'hidden' }}>
                {product.emoji}
                {discount && <div style={{ position:'absolute', top:16, left:16, background:'var(--red)', color:'white', padding:'5px 12px', borderRadius:6, fontSize:'0.85rem', fontWeight:800 }}>-{discount}% OFF</div>}
                {product.badge && <div style={{ position:'absolute', top:16, right:16, background:'var(--primary)', color:'white', padding:'4px 10px', borderRadius:6, fontSize:'0.75rem', fontWeight:700 }}>{product.badge}</div>}
              </div>
              <div style={{ display:'flex', gap:10, marginTop:14 }}>
                <button onClick={()=>toggleWishlist(product)} style={{ flex:1, padding:'10px', borderRadius:8, border:`1.5px solid ${wished?'var(--red)':'var(--border)'}`, background:wished?'#fdecea':'white', color:wished?'var(--red)':'var(--text-muted)', display:'flex', alignItems:'center', justifyContent:'center', gap:6, fontWeight:600, fontSize:'0.82rem', cursor:'pointer', transition:'all .2s' }}>
                  <Heart size={15} fill={wished?'var(--red)':'none'}/>{wished?'Wishlisted':'Add to Wishlist'}
                </button>
                <button onClick={()=>{setShareMsg(true);setTimeout(()=>setShareMsg(false),2000)}} style={{ padding:'10px 16px', borderRadius:8, border:'1.5px solid var(--border)', background:'white', color:'var(--text-muted)', display:'flex', alignItems:'center', justifyContent:'center', gap:6, fontWeight:600, fontSize:'0.82rem', cursor:'pointer', transition:'all .2s' }}>
                  <Share2 size={15}/>{shareMsg?'Copied!':'Share'}
                </button>
              </div>
            </div>

            {/* Right — details */}
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                <span style={{ fontSize:'0.76rem', color:'var(--primary)', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em' }}>{product.brand}</span>
                <span style={{ fontSize:'0.72rem', background:'var(--accent-muted)', color:'var(--primary-dark)', padding:'2px 8px', borderRadius:20, fontWeight:600 }}>{category?.name}</span>
              </div>
              <h1 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'clamp(1.4rem, 3vw, 2rem)', color:'var(--primary-dark)', lineHeight:1.2, marginBottom:12 }}>{product.name}</h1>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
                <Stars rating={product.rating} size={16}/>
                <span style={{ fontWeight:700, fontSize:'0.9rem' }}>{product.rating}</span>
                <span style={{ color:'var(--text-muted)', fontSize:'0.84rem' }}>({allReviews.length} reviews)</span>
                <span style={{ padding:'2px 10px', borderRadius:20, background:product.inStock?'#e8f5ee':'#fdecea', color:product.inStock?'#1a5c38':'var(--red)', fontSize:'0.74rem', fontWeight:700 }}>
                  {product.inStock?'✓ In Stock':'✗ Out of Stock'}
                </span>
              </div>
              <p style={{ color:'var(--text-muted)', fontSize:'0.9rem', lineHeight:1.7, marginBottom:20 }}>{product.shortDesc}</p>

              <div style={{ background:'var(--bg)', borderRadius:12, padding:'16px 20px', marginBottom:20, border:'1px solid var(--border)' }}>
                <div style={{ display:'flex', alignItems:'baseline', gap:12, flexWrap:'wrap' }}>
                  <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'clamp(1.6rem, 3vw, 2.2rem)', color:'var(--primary-dark)' }}>₹{product.price.toLocaleString('en-IN')}</span>
                  {product.oldPrice && <span style={{ fontSize:'1.1rem', color:'var(--text-muted)', textDecoration:'line-through' }}>₹{product.oldPrice.toLocaleString('en-IN')}</span>}
                  {discount && <span style={{ background:'var(--red)', color:'white', padding:'3px 10px', borderRadius:6, fontWeight:800, fontSize:'0.88rem' }}>Save {discount}%</span>}
                </div>
                <div style={{ fontSize:'0.8rem', color:'var(--text-muted)', marginTop:4 }}>{product.unit}</div>
                {product.minQty>1 && <div style={{ fontSize:'0.76rem', color:'var(--primary)', fontWeight:600, marginTop:5 }}>Minimum order: {product.minQty} units</div>}
              </div>

              <div style={{ display:'flex', gap:12, marginBottom:16, flexWrap:'wrap' }}>
                <div style={{ display:'flex', alignItems:'center', border:'1.5px solid var(--border)', borderRadius:9, overflow:'hidden', background:'white' }}>
                  <button onClick={()=>setQty(q=>Math.max(product.minQty||1,q-(product.minQty||1)))} style={{ width:40, height:48, background:'var(--bg)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)', transition:'background .15s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--border)'}
                    onMouseLeave={e=>e.currentTarget.style.background='var(--bg)'}
                  ><Minus size={15}/></button>
                  <span style={{ minWidth:52, textAlign:'center', fontWeight:800, fontSize:'1rem' }}>{qty}</span>
                  <button onClick={()=>setQty(q=>q+(product.minQty||1))} style={{ width:40, height:48, background:'var(--bg)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)', transition:'background .15s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--border)'}
                    onMouseLeave={e=>e.currentTarget.style.background='var(--bg)'}
                  ><Plus size={15}/></button>
                </div>
                <button onClick={handleAddToCart} disabled={!product.inStock} style={{ flex:1, minWidth:160, padding:'12px 24px', borderRadius:9, background:added?'var(--primary-dark)':product.inStock?'var(--primary)':'var(--border)', color:product.inStock?'white':'var(--text-muted)', fontWeight:800, fontSize:'0.95rem', border:'none', cursor:product.inStock?'pointer':'not-allowed', display:'flex', alignItems:'center', justifyContent:'center', gap:8, transition:'background .2s' }}>
                  {added?<><CheckCircle size={17}/>Added to Cart!</>:<><ShoppingCart size={17}/>Add to Cart</>}
                </button>
              </div>

              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', background:'var(--accent-muted)', borderRadius:8, marginBottom:20, fontSize:'0.88rem' }}>
                <span style={{ color:'var(--text-muted)' }}>Subtotal for {qty} units</span>
                <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1.1rem', color:'var(--primary-dark)' }}>₹{subtotal}</span>
              </div>

              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {[{icon:<Truck size={16}/>,text:'Free delivery on orders over ₹5000'},{icon:<ShieldCheck size={16}/>,text:'Genuine product — BIS / ISI certified'},{icon:<RefreshCw size={16}/>,text:'Easy returns within 30 days'}].map(({icon,text})=>(
                  <div key={text} style={{ display:'flex', alignItems:'center', gap:8, fontSize:'0.78rem', color:'var(--text-muted)' }}>
                    <span style={{ color:'var(--primary)' }}>{icon}</span>{text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ marginTop:48 }}>
            <div style={{ display:'flex', borderBottom:'2px solid var(--border)', marginBottom:24, flexWrap:'wrap' }}>
              {[{id:'description',label:'Description'},{id:'specs',label:'Specifications'},{id:'reviews',label:`Reviews (${allReviews.length})`},{id:'tags',label:'Tags'}].map(tab=>(
                <button key={tab.id} onClick={()=>setActiveTab(tab.id)} style={{ padding:'12px 20px', border:'none', background:'none', fontWeight:700, fontSize:'0.88rem', cursor:'pointer', color:activeTab===tab.id?'var(--primary)':'var(--text-muted)', borderBottom:`3px solid ${activeTab===tab.id?'var(--primary)':'transparent'}`, marginBottom:-2, transition:'color .2s', whiteSpace:'nowrap' }}>
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab==='description' && (
              <div style={{ animation:'fadeUp .3s ease' }}>
                {product.description.split('\n\n').map((para,i)=>(
                  <p key={i} style={{ color:'var(--text)', lineHeight:1.85, marginBottom:16, fontSize:'0.92rem' }}>{para}</p>
                ))}
              </div>
            )}

            {activeTab==='specs' && (
              <div style={{ animation:'fadeUp .3s ease', maxWidth:600 }}>
                <table style={{ width:'100%', borderCollapse:'collapse' }}>
                  <tbody>
                    {product.specs.map((spec,i)=>(
                      <tr key={spec.label} style={{ background:i%2===0?'var(--bg)':'white' }}>
                        <td style={{ padding:'11px 16px', fontWeight:600, fontSize:'0.84rem', color:'var(--text-muted)', width:'40%', borderBottom:'1px solid var(--border)' }}>{spec.label}</td>
                        <td style={{ padding:'11px 16px', fontSize:'0.88rem', color:'var(--text)', borderBottom:'1px solid var(--border)' }}>{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab==='reviews' && (
              <div style={{ animation:'fadeUp .3s ease' }}>
                {/* Rating summary */}
                <div style={{ display:'flex', gap:32, flexWrap:'wrap', marginBottom:36, background:'white', border:'1px solid var(--border)', borderRadius:14, padding:'24px 28px' }}>
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minWidth:100 }}>
                    <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'3.5rem', color:'var(--primary-dark)', lineHeight:1 }}>{product.rating}</div>
                    <Stars rating={product.rating} size={18}/>
                    <div style={{ fontSize:'0.76rem', color:'var(--text-muted)', marginTop:5 }}>{allReviews.length} reviews</div>
                  </div>
                  <div style={{ flex:1, minWidth:200, display:'flex', flexDirection:'column', gap:6, justifyContent:'center' }}>
                    {ratingDist.map(({r,count})=>(
                      <RatingBar key={r} label={r} count={count} total={allReviews.length}/>
                    ))}
                  </div>
                </div>

                {/* Write review */}
                <div style={{ marginBottom:28 }}>
                  <WriteReviewForm onSubmit={r=>setUserReviews(prev=>[r,...prev])}/>
                </div>

                {/* Review list */}
                <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                  {allReviews.length===0 ? (
                    <div style={{ textAlign:'center', padding:'40px 24px', color:'var(--text-muted)' }}>No reviews yet. Be the first to review this product!</div>
                  ) : (
                    allReviews.map(review=><ReviewCard key={review.id} review={review}/>)
                  )}
                </div>
              </div>
            )}

            {activeTab==='tags' && (
              <div style={{ display:'flex', flexWrap:'wrap', gap:10, animation:'fadeUp .3s ease' }}>
                {product.tags.map(tag=>(
                  <span key={tag} style={{ background:'var(--accent-muted)', color:'var(--primary-dark)', padding:'5px 14px', borderRadius:20, fontSize:'0.84rem', fontWeight:600, border:'1px solid var(--border)' }}>#{tag}</span>
                ))}
              </div>
            )}
          </div>

          {/* Related Products */}
          {related.length>0 && (
            <div style={{ marginTop:56 }}>
              <h2 className="section-title" style={{ marginBottom:32 }}>Related Products</h2>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(200px, 1fr))', gap:18, marginTop:32 }}>
                {related.map((p,i)=>(
                  <div key={p.id} style={{ animation:`fadeUp .4s ease ${i*0.06}s both` }}>
                    <RelatedCard product={p} onClick={onProductClick}/>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <style>{`
        .product-detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
        @media (max-width: 800px) { .product-detail-grid { grid-template-columns: 1fr; gap: 28px; } }
      `}</style>
    </>
  )
}