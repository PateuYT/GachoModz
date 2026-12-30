import { useState } from 'react'
import { X, Check, Clock, Monitor, ShoppingCart, ChevronRight } from 'lucide-react'
import type { Product } from '../../store/products'
import { addToCart } from '../../store/cart'

interface Props { product: Product; onClose: () => void; onCartOpen: () => void }

type Status = 'Undetected' | 'Updating' | 'Testing' | 'Detected'
const sc: Record<Status, { text: string; bg: string }> = {
  Undetected: { text: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
  Updating:   { text: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  Testing:    { text: '#A1A1AA', bg: 'rgba(161,161,170,0.1)' },
  Detected:   { text: '#EF4444', bg: 'rgba(239,68,68,0.1)' },
}

export default function ProductModal({ product: p, onClose, onCartOpen }: Props) {
  const [duration, setDuration] = useState(p.pricing[0])
  const [added, setAdded] = useState(false)
  const s = sc[p.status]

  function addCart() {
    addToCart({
      id: `${p.id}-${duration.duration}`,
      name: p.name,
      game: p.game,
      duration: duration.duration,
      price: duration.price,
      image: p.image,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{
        width: '100%', maxWidth: 680,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        overflow: 'hidden',
        maxHeight: '90vh',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Game banner */}
        <div style={{ position: 'relative', height: 180, flexShrink: 0 }}>
          <img src={p.image} alt={p.game} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(9,9,11,0.9))' }} />
          {/* Close */}
          <button onClick={onClose} style={{
            position: 'absolute', top: 14, right: 14,
            background: 'rgba(0,0,0,0.5)', border: 'none', cursor: 'pointer',
            color: '#fff', padding: 7, borderRadius: 7,
          }}>
            <X size={16} />
          </button>
          {/* Info overlay */}
          <div style={{ position: 'absolute', bottom: 16, left: 20, right: 20, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 6 }}>{p.name}</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 20, background: s.bg, color: s.text, fontSize: 11, fontWeight: 700 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.text, display: 'inline-block' }} />
                  {p.status}
                </span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Monitor size={11} /> {p.platform}
                </span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={11} /> Updated {p.updated}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 20 }}>
            {/* Left */}
            <div>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 20 }}>{p.description}</p>

              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Features</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 20 }}>
                {p.features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                    <Check size={13} color="#22C55E" />
                    <span style={{ color: 'var(--text2)' }}>{f}</span>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Status History</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {p.history.map((h, i) => {
                  const hc = sc[h.label as Status]
                  return (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--text2)' }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: hc?.text ?? '#888', flexShrink: 0 }} />
                      <span style={{ color: hc?.text, fontWeight: 600 }}>{h.label}</span>
                      <span style={{ color: 'var(--muted)' }}>· {h.date}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right — pricing */}
            <div>
              <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px', position: 'sticky', top: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Choose Duration</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 16 }}>
                  {p.pricing.map(opt => (
                    <button key={opt.duration} onClick={() => setDuration(opt)} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '10px 14px',
                      background: duration.duration === opt.duration ? 'rgba(227,38,54,0.08)' : 'var(--surface)',
                      border: `1px solid ${duration.duration === opt.duration ? 'var(--red)' : 'var(--border)'}`,
                      borderRadius: 8,
                      cursor: 'pointer', transition: 'all .12s',
                    }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: duration.duration === opt.duration ? 'var(--text)' : 'var(--text2)' }}>{opt.duration}</span>
                      <span style={{ fontSize: 14, fontWeight: 800, color: duration.duration === opt.duration ? 'var(--red)' : 'var(--text)' }}>${opt.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>

                <button onClick={addCart} style={{
                  width: '100%', padding: '12px',
                  background: added ? '#22C55E' : 'var(--red)', color: '#fff',
                  border: 'none', borderRadius: 9,
                  fontSize: 14, fontWeight: 700, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  transition: 'background .2s',
                }}>
                  {added ? <><Check size={15} /> Added!</> : <><ShoppingCart size={15} /> Add to cart</>}
                </button>

                <button onClick={() => { addCart(); onClose(); onCartOpen() }} style={{
                  width: '100%', padding: '10px',
                  background: 'transparent', color: 'var(--text2)',
                  border: '1px solid var(--border)', borderRadius: 9, marginTop: 8,
                  fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  transition: 'border-color .12s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--muted)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                >
                  Buy now <ChevronRight size={13} />
                </button>

                <div style={{ marginTop: 14, padding: '10px', background: 'var(--surface)', borderRadius: 7, border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.6 }}>
                    ✅ Key delivered instantly after payment<br />
                    🔒 Encrypted loader download<br />
                    💬 Support included
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
