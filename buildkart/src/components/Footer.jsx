import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const footerLinks = {
  'Get Help':           ['Privacy Policy','Shopping FAQs','Returns & Refunds','Delivery Information','Terms & Conditions'],
  'Popular Categories': ['Red Bricks','AAC Blocks','Sand & Aggregates','PPC Cement','OPC Cement','Fe-500 TMT Steel','Fe-550 TMT Steel'],
  'Customer Care':      ['Blog','Cart','Shop','Wishlist','Checkout','My Account'],
}

export default function Footer() {
  return (
    <>
      <footer>
        <div style={{ background: 'var(--bg-dark)', color: 'rgba(255,255,255,.75)', padding: 'clamp(32px,5vw,56px) 0 32px' }}>
          <div className="container footer-grid">

            {/* Brand col */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ color: 'var(--accent-light)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem' }}>B</span>
                </div>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem', color: 'white' }}>Buil 365</span>
              </div>
              <p style={{ fontSize: '0.82rem', lineHeight: 1.7, marginBottom: 18, color: 'rgba(255,255,255,.6)' }}>
                Sikkim's trusted online marketplace for quality construction materials. Delivered to your site.
              </p>

              {/* Social */}
              <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" style={{
                    width: 34, height: 34, borderRadius: 8,
                    background: 'rgba(255,255,255,.08)',
                    border: '1px solid rgba(255,255,255,.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,.7)', transition: 'all .2s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.color = 'white' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,.08)'; e.currentTarget.style.color = 'rgba(255,255,255,.7)' }}
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>

              {/* Newsletter */}
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'white', marginBottom: 8 }}>
                Subscribe & save ₹500 on first order
              </div>
              <div style={{ display: 'flex', borderRadius: 6, overflow: 'hidden' }}>
                <input placeholder="Your email address" style={{
                  flex: 1, padding: '9px 12px',
                  background: 'rgba(255,255,255,.08)',
                  border: '1px solid rgba(255,255,255,.2)', borderRight: 'none',
                  color: 'white', fontSize: '0.8rem', outline: 'none',
                  borderRadius: '6px 0 0 6px', minWidth: 0,
                }} />
                <button style={{
                  padding: '9px 14px', background: 'var(--accent)',
                  color: '#1a1a18', fontWeight: 700, fontSize: '0.78rem',
                  border: 'none', cursor: 'pointer',
                  borderRadius: '0 6px 6px 0', whiteSpace: 'nowrap',
                }}>
                  Subscribe
                </button>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 style={{
                  color: 'white', fontWeight: 700, fontSize: '0.88rem',
                  marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.06em',
                  paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,.1)',
                }}>
                  {heading}
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {links.map(l => (
                    <li key={l}>
                      <a href="#" style={{
                        fontSize: '0.82rem', color: 'rgba(255,255,255,.6)',
                        transition: 'color .2s',
                      }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.6)'}
                      >
                        › {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact strip */}
          <div className="container" style={{ marginTop: 36, paddingTop: 28, borderTop: '1px solid rgba(255,255,255,.08)' }}>
            <div className="footer-contact">
              {[
                { Icon: MapPin, text: 'Bermiok 73711, West Sikkim, India, Sikkim – 737111' },
                { Icon: Phone, text: '+91 987 6543 321' },
                { Icon: Mail,  text: 'info@build365in' },
              ].map(({ Icon, text }) => (
                <div key={text} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 8,
                  fontSize: '0.8rem', color: 'rgba(255,255,255,.6)',
                }}>
                  <Icon size={14} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          background: '#0f0f0d', padding: '12px 0',
          textAlign: 'center', fontSize: '0.76rem', color: 'rgba(255,255,255,.4)',
        }}>
          <div className="container footer-bottom">
            <span>© 2026 BUILD 365. All rights reserved.</span>
            <div className="footer-bottom-links">
              {['New Arrivals','Best Sale','Top 100 Offers'].map(l => (
                <a key={l} href="#" style={{ color: 'rgba(255,255,255,.4)', transition: 'color .2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.4)'}
                >{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr repeat(3, 1fr);
          gap: 36px;
        }
        .footer-contact {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
        }
        .footer-contact > div { max-width: 260px; }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }
        .footer-bottom-links {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 28px;
          }
        }
        @media (max-width: 520px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .footer-contact > div { max-width: 100%; }
          .footer-bottom { flex-direction: column; align-items: center; text-align: center; }
          .footer-bottom-links { justify-content: center; }
        }
      `}</style>
    </>
  )
}