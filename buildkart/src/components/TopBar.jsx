import { Phone, Globe } from 'lucide-react'

export default function TopBar() {
  return (
    <div style={{
      background: 'var(--primary-dark)',
      color: '#c8e6d8',
      fontSize: '0.78rem',
      padding: '8px 0',
    }}>
      <div className="container" style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:8 }}>
        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
          <Phone size={13} />
          <span>Call us free: <strong style={{color:'var(--accent-light)'}}>+91 7658 915 496</strong></span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          <span>Free delivery on orders over ₹5000</span>
          <div style={{ display:'flex', alignItems:'center', gap:5 }}>
            <Globe size={13} />
            <select style={{ background:'transparent', color:'inherit', border:'none', fontSize:'0.78rem', cursor:'pointer' }}>
              <option>English</option>
              <option>Hindi</option>
              <option>Telugu</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
