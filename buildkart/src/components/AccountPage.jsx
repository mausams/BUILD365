import { useState } from 'react'
import { ChevronLeft, Eye, EyeOff } from 'lucide-react'

export default function AccountPage({ onGoHome }) {
  const [tab, setTab] = useState('login') // 'login' or 'signup'
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    // In a real app, this would call an API
    setTimeout(() => {
      alert(`${tab === 'login' ? 'Login' : 'Sign up'} successful!`)
      setSubmitted(false)
      setFormData({ email: '', password: '', confirmPassword: '', firstName: '', lastName: '' })
    }, 1000)
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      padding: '20px',
    }}>
      <div className="container" style={{
        maxWidth: 500,
        margin: '0 auto',
        paddingTop: 40,
        paddingBottom: 60,
      }}>
        {/* Back button */}
        <button
          onClick={onGoHome}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            color: 'var(--primary)',
            background: 'transparent',
            fontWeight: 600,
            fontSize: '0.9rem',
            marginBottom: 30,
            padding: 0,
            transition: 'opacity var(--transition)',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = 0.7}
          onMouseLeave={e => e.currentTarget.style.opacity = 1}
        >
          <ChevronLeft size={18} /> Back
        </button>

        {/* Card */}
        <div style={{
          background: 'white',
          borderRadius: 'var(--radius)',
          boxShadow: 'var(--shadow-md)',
          overflow: 'hidden',
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
            color: 'white',
            padding: '24px',
            textAlign: 'center',
          }}>
            <h1 style={{
              margin: 0,
              fontSize: '1.8rem',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
            }}>
              BUILD 365 Account
            </h1>
            <p style={{
              margin: '8px 0 0',
              fontSize: '0.85rem',
              opacity: 0.9,
            }}>
              {tab === 'login' ? 'Welcome back!' : 'Join us today!'}
            </p>
          </div>

          {/* Tabs */}
          <div style={{
            display: 'flex',
            borderBottom: '1px solid var(--border)',
          }}>
            {['login', 'signup'].map(tabName => (
              <button
                key={tabName}
                onClick={() => setTab(tabName)}
                style={{
                  flex: 1,
                  padding: '16px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  background: tab === tabName ? 'var(--bg)' : 'transparent',
                  color: tab === tabName ? 'var(--primary)' : 'var(--text-muted)',
                  borderBottom: tab === tabName ? '3px solid var(--primary)' : 'none',
                  transition: 'all var(--transition)',
                  cursor: 'pointer',
                }}
              >
                {tabName === 'login' ? 'Log In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
            {/* Sign up name fields */}
            {tab === 'signup' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    marginBottom: 6,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}>
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required={tab === 'signup'}
                    placeholder="John"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius)',
                      fontSize: '0.9rem',
                      background: 'white',
                      outline: 'none',
                      transition: 'border-color var(--transition)',
                      boxSizing: 'border-box',
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    marginBottom: 6,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}>
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required={tab === 'signup'}
                    placeholder="Doe"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius)',
                      fontSize: '0.9rem',
                      background: 'white',
                      outline: 'none',
                      transition: 'border-color var(--transition)',
                      boxSizing: 'border-box',
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div style={{ marginBottom: 16 }}>
              <label style={{
                display: 'block',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--text-muted)',
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}>
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.9rem',
                  background: 'white',
                  outline: 'none',
                  transition: 'border-color var(--transition)',
                  boxSizing: 'border-box',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: 16 }}>
              <label style={{
                display: 'block',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--text-muted)',
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  style={{
                    width: '100%',
                    padding: '10px 12px 10px 12px',
                    paddingRight: '40px',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)',
                    fontSize: '0.9rem',
                    background: 'white',
                    outline: 'none',
                    transition: 'border-color var(--transition)',
                    boxSizing: 'border-box',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 4,
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password (signup only) */}
            {tab === 'signup' && (
              <div style={{ marginBottom: 16 }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  marginBottom: 6,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}>
                  Confirm Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required={tab === 'signup'}
                    placeholder="••••••••"
                    style={{
                      width: '100%',
                      padding: '10px 12px 10px 12px',
                      paddingRight: '40px',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius)',
                      fontSize: '0.9rem',
                      background: 'white',
                      outline: 'none',
                      transition: 'border-color var(--transition)',
                      boxSizing: 'border-box',
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 4,
                    }}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            )}

            {/* Forgot password link (login only) */}
            {tab === 'login' && (
              <div style={{ textAlign: 'right', marginBottom: 20 }}>
                <a href="#" style={{
                  fontSize: '0.8rem',
                  color: 'var(--primary)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  transition: 'opacity var(--transition)',
                }}
                  onMouseEnter={e => e.currentTarget.style.opacity = 0.7}
                  onMouseLeave={e => e.currentTarget.style.opacity = 1}
                >
                  Forgot Password?
                </a>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={submitted}
              style={{
                width: '100%',
                padding: '12px',
                background: submitted ? 'var(--text-muted)' : 'var(--primary)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius)',
                fontWeight: 700,
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                cursor: submitted ? 'not-allowed' : 'pointer',
                transition: 'background var(--transition)',
                opacity: submitted ? 0.6 : 1,
              }}
              onMouseEnter={e => !submitted && (e.currentTarget.style.background = 'var(--primary-dark)')}
              onMouseLeave={e => !submitted && (e.currentTarget.style.background = 'var(--primary)')}
            >
              {submitted ? 'Processing...' : (tab === 'login' ? 'Log In' : 'Create Account')}
            </button>
          </form>

          {/* Info text */}
          <div style={{
            padding: '0 24px 24px',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            textAlign: 'center',
            lineHeight: 1.6,
          }}>
            {tab === 'login' ? (
              <>
                Don't have an account? <button onClick={() => setTab('signup')} style={{
                  background: 'transparent',
                  color: 'var(--primary)',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  padding: 0,
                  border: 'none',
                }}>Sign up here</button>
              </>
            ) : (
              <>
                Already have an account? <button onClick={() => setTab('login')} style={{
                  background: 'transparent',
                  color: 'var(--primary)',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  padding: 0,
                  border: 'none',
                }}>Log in here</button>
              </>
            )}
          </div>
        </div>

        {/* Features */}
        <div style={{
          marginTop: 40,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 16,
        }}>
          {[
            { title: 'Secure', desc: 'Bank-level security for your data' },
            { title: 'Fast', desc: 'Quick checkout & delivery' },
            { title: '24/7 Support', desc: 'Always here to help' },
          ].map((feature, i) => (
            <div key={i} style={{
              background: 'white',
              padding: '16px',
              borderRadius: 'var(--radius)',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                marginBottom: 4,
              }}>
                {feature.title}
              </div>
              <div style={{
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
              }}>
                {feature.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
