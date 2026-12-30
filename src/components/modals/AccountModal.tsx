import { X, LogOut, ShoppingBag, Shield, Settings, Download, Key } from 'lucide-react'
import { useAuth, logoutUser } from '../../store/auth'

interface Props { onClose: () => void }

const demoKeys = [
  { product: 'FiveM: Gacho',    duration: 'Lifetime', key: 'GACHO-FM24-X9K2-7PQR', expires: 'Never',          status: 'Active' },
  { product: 'CS2: Gacho',      duration: 'Week',     key: 'GACHO-CS98-M4L7-2WNX', expires: 'Jan 5, 2027',   status: 'Active' },
]

export default function AccountModal({ onClose }: Props) {
  const { user } = useAuth()
  if (!user) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{
        width: '100%', maxWidth: 560,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        overflow: 'hidden',
        maxHeight: '90vh',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{ padding: '18px 22px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <span style={{ fontSize: 15, fontWeight: 700 }}>My Account</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', padding: 4 }}><X size={18} /></button>
        </div>

        <div style={{ overflowY: 'auto', flex: 1, padding: 22 }}>
          {/* Profile card */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, marginBottom: 18 }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              background: 'rgba(227,38,54,0.15)',
              border: '2px solid rgba(227,38,54,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 800, color: 'var(--red)', flexShrink: 0,
            }}>{user.avatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 3 }}>{user.username}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>{user.email}</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--red)', padding: '2px 8px', background: 'rgba(227,38,54,0.1)', border: '1px solid rgba(227,38,54,0.2)', borderRadius: 4 }}>{user.plan} Plan</span>
                <span style={{ fontSize: 11, color: 'var(--muted)' }}>Member since {user.joined}</span>
              </div>
            </div>
            <button onClick={() => { logoutUser(); onClose() }} style={{
              display: 'flex', alignItems: 'center', gap: 5,
              fontSize: 12, fontWeight: 600, color: 'var(--muted)',
              background: 'var(--surface)', border: '1px solid var(--border)',
              padding: '7px 12px', borderRadius: 7, cursor: 'pointer',
              transition: 'color .12s, border-color .12s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#EF4444'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)' }}
            >
              <LogOut size={13} /> Sign out
            </button>
          </div>

          {/* Quick actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 20 }}>
            {[
              { icon: <ShoppingBag size={16} />,  label: 'Order History',    sub: '2 orders' },
              { icon: <Key size={16} />,           label: 'License Keys',     sub: '2 active' },
              { icon: <Download size={16} />,      label: 'Downloads',        sub: 'Loader v1.2' },
              { icon: <Shield size={16} />,        label: 'Security',         sub: '2FA disabled' },
              { icon: <Settings size={16} />,      label: 'Settings',         sub: 'Preferences' },
            ].map(a => (
              <div key={a.label} style={{
                padding: '14px 16px',
                background: 'var(--bg2)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 12,
                transition: 'border-color .12s',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--muted)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                <div style={{ color: 'var(--red)' }}>{a.icon}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{a.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{a.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* License keys */}
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Active License Keys</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {demoKeys.map(k => (
              <div key={k.key} style={{
                padding: '14px 16px',
                background: 'var(--bg2)',
                border: '1px solid var(--border)',
                borderRadius: 10,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{k.product}</div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#22C55E', padding: '2px 8px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 4 }}>{k.status}</span>
                </div>
                <div style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text2)', letterSpacing: '0.08em', marginBottom: 6, background: 'var(--surface)', padding: '5px 10px', borderRadius: 5 }}>{k.key}</div>
                <div style={{ display: 'flex', gap: 16, fontSize: 11, color: 'var(--muted)' }}>
                  <span>Duration: {k.duration}</span>
                  <span>Expires: {k.expires}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
