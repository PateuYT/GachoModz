import { useState } from 'react'
import { X, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { loginUser } from '../../store/auth'

interface Props { onClose: () => void }

export default function AuthModal({ onClose }: Props) {
  const [mode, setMode]       = useState<'signin' | 'register'>('signin')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail]     = useState('')
  const [showPw, setShowPw]   = useState(false)
  const [error, setError]     = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!username.trim() || !password.trim()) { setError('Fill in all fields.'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    loginUser(username, password)
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{
        width: '100%', maxWidth: 420,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="/logo-dark.png" alt="Gacho" style={{ height: 24 }} />
            <span style={{ fontSize: 15, fontWeight: 700 }}>
              {mode === 'signin' ? 'Sign in to Gacho' : 'Create your account'}
            </span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', padding: 4 }}>
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
          {(['signin', 'register'] as const).map(m => (
            <button key={m} onClick={() => { setMode(m); setError('') }} style={{
              flex: 1, padding: '12px',
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 13, fontWeight: 600,
              color: mode === m ? 'var(--text)' : 'var(--muted)',
              borderBottom: mode === m ? '2px solid var(--red)' : '2px solid transparent',
              transition: 'color .15s, border-color .15s',
            }}>
              {m === 'signin' ? 'Sign In' : 'Register'}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={submit} style={{ padding: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', display: 'block', marginBottom: 6 }}>Username</label>
              <input
                value={username} onChange={e => setUsername(e.target.value)}
                placeholder="Enter your username"
                style={{
                  width: '100%', background: 'var(--bg2)',
                  border: '1px solid var(--border)', borderRadius: 8,
                  color: 'var(--text)', fontSize: 14, padding: '10px 14px', outline: 'none',
                  transition: 'border-color .15s',
                }}
                onFocus={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
              />
            </div>

            {mode === 'register' && (
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', display: 'block', marginBottom: 6 }}>Email</label>
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  style={{
                    width: '100%', background: 'var(--bg2)',
                    border: '1px solid var(--border)', borderRadius: 8,
                    color: 'var(--text)', fontSize: 14, padding: '10px 14px', outline: 'none',
                    transition: 'border-color .15s',
                  }}
                  onFocus={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                  onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                />
              </div>
            )}

            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', display: 'block', marginBottom: 6 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  style={{
                    width: '100%', background: 'var(--bg2)',
                    border: '1px solid var(--border)', borderRadius: 8,
                    color: 'var(--text)', fontSize: 14, padding: '10px 40px 10px 14px', outline: 'none',
                    transition: 'border-color .15s',
                  }}
                  onFocus={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                  onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', padding: 2,
                }}>
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && <div style={{ fontSize: 12, color: '#EF4444', padding: '8px 12px', background: 'rgba(239,68,68,0.08)', borderRadius: 6, border: '1px solid rgba(239,68,68,0.2)' }}>{error}</div>}

            <button type="submit" style={{
              width: '100%', padding: '12px',
              background: 'var(--red)', color: '#fff',
              border: 'none', borderRadius: 9,
              fontSize: 14, fontWeight: 700, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'background .15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--red2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--red)')}
            >
              {mode === 'signin' ? 'Sign in' : 'Create account'} <ArrowRight size={15} />
            </button>

            {mode === 'signin' && (
              <div style={{ textAlign: 'center' }}>
                <a href="#" style={{ fontSize: 12, color: 'var(--muted)', transition: 'color .12s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text2)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
                >Forgot password?</a>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
