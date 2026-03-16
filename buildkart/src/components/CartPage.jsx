import { useState } from 'react'
import { X, Plus, Minus, ShoppingCart, ChevronRight, ArrowLeft, Tag, Truck, RefreshCw, ShieldCheck } from 'lucide-react'
import { useApp } from '../context/AppContext'

const COUPONS = { 'BUILD10': 10, 'KART20': 20, 'SAVE50': 50 }

function Breadcrumb({ onGoHome }) {
  return (
    <div style={{ background:'var(--surface)', borderBottom:'1px solid var(--border)', padding:'12px 0' }}>
      <div className="container" style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.84rem', color:'var(--text-muted)' }}>
        <button onClick={onGoHome} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--primary)', fontWeight:500, fontSize:'0.84rem', padding:0 }}>Home</button>
        <ChevronRight size={14}/>
        <span style={{ color:'var(--text)', fontWeight:600 }}>Cart</span>
      </div>
    </div>
  )
}

function EmptyCart({ onGoHome }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'80px 24px', textAlign:'center', animation:'fadeUp .5s ease' }}>
      <div style={{ width:120, height:120, borderRadius:'50%', background:'linear-gradient(135deg, var(--accent-muted), var(--bg))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'3.5rem', marginBottom:28, boxShadow:'var(--shadow-md)' }}>🛒</div>
      <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.6rem', fontWeight:700, color:'var(--primary-dark)', marginBottom:10 }}>Your cart is empty</h2>
      <p style={{ color:'var(--text-muted)', maxWidth:360, lineHeight:1.7, marginBottom:28 }}>Browse our store and add construction materials to get started!</p>
      <button onClick={onGoHome} style={{ display:'inline-flex', alignItems:'center', gap:8, background:'var(--primary)', color:'white', padding:'12px 28px', borderRadius:'var(--radius)', fontWeight:700, fontSize:'0.92rem', border:'none', cursor:'pointer', transition:'background .2s' }}
        onMouseEnter={e=>e.currentTarget.style.background='var(--primary-dark)'}
        onMouseLeave={e=>e.currentTarget.style.background='var(--primary)'}
      ><ArrowLeft size={16}/>Start Shopping</button>
    </div>
  )
}

function QtyControl({ qty, onIncrease, onDecrease }) {
  return (
    <div style={{ display:'inline-flex', alignItems:'center', border:'1.5px solid var(--border)', borderRadius:8, overflow:'hidden' }}>
      <button onClick={onDecrease} style={{ width:32, height:32, background:'var(--bg)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)', transition:'background .15s' }}
        onMouseEnter={e=>e.currentTarget.style.background='var(--border)'}
        onMouseLeave={e=>e.currentTarget.style.background='var(--bg)'}
      ><Minus size={13}/></button>
      <span style={{ minWidth:36, textAlign:'center', fontSize:'0.88rem', fontWeight:700, color:'var(--text)', padding:'0 4px' }}>{qty}</span>
      <button onClick={onIncrease} style={{ width:32, height:32, background:'var(--bg)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)', transition:'background .15s' }}
        onMouseEnter={e=>e.currentTarget.style.background='var(--border)'}
        onMouseLeave={e=>e.currentTarget.style.background='var(--bg)'}
      ><Plus size={13}/></button>
    </div>
  )
}

function CartRow({ item, onRemove, onQtyChange }) {
  const { product, qty } = item
  return (
    <tr style={{ borderBottom:'1px solid var(--border)', transition:'background .15s' }}
      onMouseEnter={e=>e.currentTarget.style.background='#fafaf7'}
      onMouseLeave={e=>e.currentTarget.style.background='white'}
    >
      <td style={{ padding:'18px 16px', width:44 }}>
        <button onClick={()=>onRemove(product.id)} style={{ width:28, height:28, borderRadius:'50%', background:'var(--bg)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'var(--text-muted)', transition:'all .2s' }}
          onMouseEnter={e=>{e.currentTarget.style.background='var(--red)';e.currentTarget.style.color='white';e.currentTarget.style.borderColor='var(--red)'}}
          onMouseLeave={e=>{e.currentTarget.style.background='var(--bg)';e.currentTarget.style.color='var(--text-muted)';e.currentTarget.style.borderColor='var(--border)'}}
        ><X size={13}/></button>
      </td>
      <td style={{ padding:'18px 16px', width:88 }}>
        <div style={{ width:72, height:72, background:'linear-gradient(135deg, var(--bg), var(--accent-muted))', borderRadius:10, border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem' }}>{product.emoji}</div>
      </td>
      <td style={{ padding:'18px 16px' }}>
        <div style={{ fontWeight:600, fontSize:'0.95rem', marginBottom:4 }}>{product.name}</div>
        <div style={{ fontSize:'0.74rem', color:'var(--primary)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em' }}>{product.brand}</div>
      </td>
      <td style={{ padding:'18px 16px', whiteSpace:'nowrap' }}>
        <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1rem', color:'var(--primary-dark)' }}>₹{product.price.toLocaleString('en-IN')}</span>
        <div style={{ fontSize:'0.72rem', color:'var(--text-muted)', marginTop:2 }}>{product.unit}</div>
      </td>
      <td style={{ padding:'18px 16px' }}>
        <QtyControl qty={qty}
          onIncrease={()=>onQtyChange(product.id, qty+1)}
          onDecrease={()=>qty>1 && onQtyChange(product.id, qty-1)}
        />
      </td>
      <td style={{ padding:'18px 16px', whiteSpace:'nowrap' }}>
        <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1.05rem', color:'var(--primary-dark)' }}>₹{(product.price*qty).toLocaleString('en-IN')}</span>
      </td>
    </tr>
  )
}

function CartCard({ item, onRemove, onQtyChange }) {
  const { product, qty } = item
  return (
    <div style={{ background:'white', border:'1px solid var(--border)', borderRadius:12, padding:'14px', display:'flex', gap:14, position:'relative', animation:'fadeUp .4s ease' }}>
      <button onClick={()=>onRemove(product.id)} style={{ position:'absolute', top:10, right:10, width:26, height:26, borderRadius:'50%', background:'var(--bg)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'var(--text-muted)' }}><X size={12}/></button>
      <div style={{ width:68, height:68, flexShrink:0, background:'linear-gradient(135deg, var(--bg), var(--accent-muted))', borderRadius:10, border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.8rem' }}>{product.emoji}</div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:'0.7rem', color:'var(--primary)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:2 }}>{product.brand}</div>
        <div style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:8 }}>{product.name}</div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:8 }}>
          <QtyControl qty={qty} onIncrease={()=>onQtyChange(product.id,qty+1)} onDecrease={()=>qty>1&&onQtyChange(product.id,qty-1)}/>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1rem', color:'var(--primary-dark)' }}>₹{(product.price*qty).toLocaleString('en-IN')}</div>
            <div style={{ fontSize:'0.7rem', color:'var(--text-muted)' }}>₹{product.price}/{product.unit?.split(' ')[1]||'unit'}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function OrderSummary({ items, onCheckout }) {
  const [couponInput, setCouponInput] = useState('')
  const [couponError, setCouponError] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)

  const subtotal = items.reduce((s,i)=>s+i.product.price*i.qty,0)
  const discount = appliedCoupon ? subtotal*(COUPONS[appliedCoupon]/100) : 0
  const shipping = subtotal >= 5000 ? 0 : 299
  const total = subtotal - discount + shipping

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase()
    if (COUPONS[code]) { setAppliedCoupon(code); setCouponError(''); setCouponInput('') }
    else { setCouponError('Invalid coupon code.'); setAppliedCoupon(null) }
  }

  return (
    <div style={{ background:'white', border:'1px solid var(--border)', borderRadius:14, overflow:'hidden', boxShadow:'var(--shadow-sm)', position:'sticky', top:100 }}>
      <div style={{ background:'linear-gradient(135deg, var(--primary-dark), var(--primary))', padding:'18px 22px', display:'flex', alignItems:'center', gap:10 }}>
        <ShoppingCart size={18} color="var(--accent-light)"/>
        <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1.05rem', color:'white' }}>Order Summary</span>
      </div>
      <div style={{ padding:'20px 22px' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:16 }}>
          {items.map(i=>(
            <div key={i.product.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:8 }}>
              <span style={{ fontSize:'0.82rem', color:'var(--text-muted)', flex:1, minWidth:0 }}>{i.product.name} <span style={{ color:'var(--text)', fontWeight:600 }}>× {i.qty}</span></span>
              <span style={{ fontSize:'0.88rem', fontWeight:600, whiteSpace:'nowrap' }}>₹{(i.product.price*i.qty).toLocaleString('en-IN')}</span>
            </div>
          ))}
        </div>
        <div style={{ borderTop:'1px dashed var(--border)', paddingTop:14, marginBottom:14, display:'flex', flexDirection:'column', gap:10 }}>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.88rem' }}>
            <span style={{ color:'var(--text-muted)' }}>Subtotal</span>
            <span style={{ fontWeight:600 }}>₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          {discount>0 && (
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.88rem' }}>
              <span style={{ color:'var(--red)', display:'flex', alignItems:'center', gap:5 }}><Tag size={13}/> Coupon ({appliedCoupon})</span>
              <span style={{ fontWeight:600, color:'var(--red)' }}>-₹{discount.toFixed(2)}</span>
            </div>
          )}
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.88rem' }}>
            <span style={{ color:'var(--text-muted)', display:'flex', alignItems:'center', gap:5 }}><Truck size={13}/> Shipping</span>
            {shipping===0 ? <span style={{ fontWeight:600, color:'#1a5c38' }}>FREE 🎉</span> : <span style={{ fontWeight:600 }}>₹{shipping}</span>}
          </div>
          {shipping>0 && (
            <div style={{ background:'var(--accent-muted)', borderRadius:6, padding:'7px 10px', fontSize:'0.75rem', color:'var(--primary-dark)', fontWeight:500 }}>
              Add ₹{(5000-subtotal).toLocaleString('en-IN')} more for <strong>FREE delivery</strong>
            </div>
          )}
        </div>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:'2px solid var(--border)', paddingTop:14, marginBottom:20 }}>
          <span style={{ fontWeight:700, fontSize:'1rem' }}>Total</span>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1.3rem', color:'var(--primary-dark)' }}>₹{total.toLocaleString('en-IN')}</span>
        </div>
        {!appliedCoupon ? (
          <div style={{ marginBottom:18 }}>
            <label style={{ fontSize:'0.78rem', fontWeight:600, color:'var(--text-muted)', marginBottom:6, display:'block', textTransform:'uppercase', letterSpacing:'0.06em' }}>Have a coupon?</label>
            <div style={{ display:'flex', borderRadius:8, overflow:'hidden', border:`1.5px solid ${couponError?'var(--red)':'var(--border)'}` }}>
              <input value={couponInput} onChange={e=>{setCouponInput(e.target.value.toUpperCase());setCouponError('')}} onKeyDown={e=>e.key==='Enter'&&applyCoupon()} placeholder="Enter coupon code"
                style={{ flex:1, padding:'9px 12px', border:'none', outline:'none', fontSize:'0.84rem', color:'var(--text)', background:'var(--bg)' }}/>
              <button onClick={applyCoupon} style={{ padding:'9px 14px', background:'var(--primary)', color:'white', fontWeight:700, fontSize:'0.8rem', border:'none', cursor:'pointer', whiteSpace:'nowrap', transition:'background .2s' }}
                onMouseEnter={e=>e.currentTarget.style.background='var(--primary-dark)'}
                onMouseLeave={e=>e.currentTarget.style.background='var(--primary)'}
              >Apply</button>
            </div>
            {couponError && <p style={{ color:'var(--red)', fontSize:'0.74rem', marginTop:5 }}>{couponError}</p>}
            <p style={{ fontSize:'0.72rem', color:'var(--text-muted)', marginTop:5 }}>Try: BUILD10 · KART20 · SAVE50</p>
          </div>
        ) : (
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', background:'#e8f5ee', border:'1px solid #a8d5bb', borderRadius:8, padding:'9px 12px', marginBottom:18 }}>
            <span style={{ fontSize:'0.84rem', color:'#1a5c38', fontWeight:600, display:'flex', alignItems:'center', gap:6 }}><Tag size={14}/>{appliedCoupon} — {COUPONS[appliedCoupon]}% off!</span>
            <button onClick={()=>{setAppliedCoupon(null);setCouponError('');setCouponInput('')}} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)' }}><X size={15}/></button>
          </div>
        )}
        <button onClick={onCheckout} style={{ width:'100%', padding:'13px 0', background:'var(--accent)', color:'#1a1a18', fontWeight:800, fontSize:'0.95rem', borderRadius:10, border:'none', cursor:'pointer', transition:'background .2s, transform .15s', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}
          onMouseEnter={e=>{e.currentTarget.style.background='var(--accent-light)';e.currentTarget.style.transform='translateY(-1px)'}}
          onMouseLeave={e=>{e.currentTarget.style.background='var(--accent)';e.currentTarget.style.transform='translateY(0)'}}
        >Proceed to Checkout →</button>
        <div style={{ display:'flex', justifyContent:'center', gap:20, marginTop:16 }}>
          {[{icon:<ShieldCheck size={14}/>,text:'Secure'},{icon:<Truck size={14}/>,text:'Fast Delivery'},{icon:<RefreshCw size={14}/>,text:'Easy Returns'}].map(({icon,text})=>(
            <div key={text} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:3, fontSize:'0.7rem', color:'var(--text-muted)' }}>
              <span style={{ color:'var(--primary)' }}>{icon}</span>{text}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function CartPage({ onGoHome }) {
  const { cartItems, removeFromCart, updateCartQty, clearCart } = useApp()
  const [checkoutMsg, setCheckoutMsg] = useState(false)

  const handleCheckout = () => {
    setCheckoutMsg(true)
    setTimeout(() => setCheckoutMsg(false), 3000)
  }

  return (
    <>
      <Breadcrumb onGoHome={onGoHome}/>
      <main style={{ padding:'clamp(24px, 4vw, 48px) 0', minHeight:'60vh' }}>
        <div className="container">
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12, marginBottom:28 }}>
            <div style={{ display:'flex', alignItems:'center', gap:12 }}>
              <div style={{ width:44, height:44, borderRadius:12, background:'linear-gradient(135deg, var(--primary), var(--primary-dark))', display:'flex', alignItems:'center', justifyContent:'center' }}><ShoppingCart size={22} color="white"/></div>
              <div>
                <h1 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'clamp(1.4rem, 3vw, 1.9rem)', color:'var(--primary-dark)', lineHeight:1 }}>Shopping Cart</h1>
                <p style={{ color:'var(--text-muted)', fontSize:'0.82rem', marginTop:3 }}>{cartItems.length===0?'No items in cart':`${cartItems.length} item${cartItems.length>1?'s':''} in your cart`}</p>
              </div>
            </div>
            {cartItems.length>0 && (
              <button onClick={clearCart} style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'9px 16px', borderRadius:'var(--radius)', background:'#fdecea', color:'var(--red)', fontWeight:600, fontSize:'0.84rem', border:'none', cursor:'pointer', transition:'all .2s' }}
                onMouseEnter={e=>{e.currentTarget.style.background='var(--red)';e.currentTarget.style.color='white'}}
                onMouseLeave={e=>{e.currentTarget.style.background='#fdecea';e.currentTarget.style.color='var(--red)'}}
              ><X size={15}/>Clear Cart</button>
            )}
          </div>

          {checkoutMsg && (
            <div style={{ background:'#e8f5ee', border:'1px solid #a8d5bb', borderRadius:10, padding:'14px 20px', marginBottom:24, display:'flex', alignItems:'center', gap:10, animation:'fadeUp .3s ease' }}>
              <span style={{ fontSize:'1.3rem' }}>🎉</span>
              <div>
                <div style={{ fontWeight:700, color:'var(--primary-dark)', fontSize:'0.92rem' }}>Order placed successfully!</div>
                <div style={{ fontSize:'0.8rem', color:'var(--text-muted)' }}>Thank you for shopping with BUILD 365. You'll receive a confirmation shortly.</div>
              </div>
            </div>
          )}

          {cartItems.length===0 ? <EmptyCart onGoHome={onGoHome}/> : (
            <div className="cart-layout">
              <div style={{ flex:1, minWidth:0 }}>
                <div className="cart-table-wrap" style={{ background:'white', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden', boxShadow:'var(--shadow-sm)', marginBottom:16 }}>
                  <table style={{ width:'100%', borderCollapse:'collapse' }}>
                    <thead>
                      <tr style={{ background:'var(--bg)', borderBottom:'2px solid var(--border)' }}>
                        {['','','Product','Unit Price','Quantity','Subtotal'].map((h,i)=>(
                          <th key={i} style={{ padding:'14px 16px', textAlign:'left', fontSize:'0.76rem', fontWeight:700, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.07em', whiteSpace:'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map(item=><CartRow key={item.product.id} item={item} onRemove={removeFromCart} onQtyChange={updateCartQty}/>)}
                    </tbody>
                  </table>
                </div>
                <div className="cart-cards" style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:16 }}>
                  {cartItems.map(item=><CartCard key={item.product.id} item={item} onRemove={removeFromCart} onQtyChange={updateCartQty}/>)}
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
                  <button onClick={onGoHome} style={{ display:'inline-flex', alignItems:'center', gap:7, padding:'10px 20px', borderRadius:'var(--radius)', border:'2px solid var(--primary)', background:'transparent', color:'var(--primary)', fontWeight:600, fontSize:'0.88rem', cursor:'pointer', transition:'all .2s' }}
                    onMouseEnter={e=>{e.currentTarget.style.background='var(--primary)';e.currentTarget.style.color='white'}}
                    onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--primary)'}}
                  ><ArrowLeft size={15}/>Continue Shopping</button>
                  <button onClick={()=>{}} style={{ display:'inline-flex', alignItems:'center', gap:7, padding:'10px 20px', borderRadius:'var(--radius)', border:'2px solid var(--border)', background:'white', color:'var(--text)', fontWeight:600, fontSize:'0.88rem', cursor:'pointer', transition:'all .2s' }}
                    onMouseEnter={e=>e.currentTarget.style.borderColor='var(--primary)'}
                    onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border)'}
                  ><RefreshCw size={14}/>Update Cart</button>
                </div>
              </div>
              <div className="cart-summary-col">
                <OrderSummary items={cartItems} onCheckout={handleCheckout}/>
              </div>
            </div>
          )}
        </div>
      </main>
      <style>{`
        .cart-layout { display: grid; grid-template-columns: 1fr 340px; gap: 28px; align-items: start; }
        .cart-table-wrap { display: block; }
        .cart-cards      { display: none;  }
        @media (max-width: 960px) { .cart-layout { grid-template-columns: 1fr; } }
        @media (max-width: 680px) { .cart-table-wrap { display: none; } .cart-cards { display: flex; } }
      `}</style>
    </>
  )
}