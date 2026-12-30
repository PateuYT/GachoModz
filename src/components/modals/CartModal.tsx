import { useState } from 'react'
import { X, Trash2, ArrowRight, ShoppingCart, CreditCard, Bitcoin, CheckCircle } from 'lucide-react'
import { useCart, removeFromCart, clearCart } from '../../store/cart'

interface Props { onClose: () => void }

type Step = 'cart' | 'checkout' | 'confirm'

export default function CartModal({ onClose }: Props) {
  const { items, total } = useCart()
  const [step, setStep]   = useState<Step>('cart')
  const [method, setMethod] = useState<'card' | 'crypto'>('card')
  const [cardNum, setCardNum] = useState('')
  const [cardExp, setCardExp] = useState('')
  const [cardCvc, setCardCvc] = useState('')
  const [name, setName]   = useState('')

  function checkout() {
    clearCart()
    setStep('confirm')
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{
        width: '100%', maxWidth: step === 'checkout' ? 540 : 480,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        overflow: 'hidden',
        maxHeight: '90vh',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{
          padding: '18px 22px',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {step === 'cart' && <ShoppingCart size={17} color="var(--red)" />}
            {step === 'checkout' && <CreditCard size={17} color="var(--red)" />}
            {step === 'confirm' && <CheckCircle size={17} color="#22C55E" />}
            <span style={{ fontSize: 15, fontWeight: 700 }}>
              {step === 'cart' ? `Cart (${items.length})` : step === 'checkout' ? 'Checkout' : 'Order Confirmed'}
            </span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', padding: 4 }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ overflowY: 'auto', flex: 1 }}>

          {/* ── CART ── */}
          {step === 'cart' && (
            <div style={{ padding: 22 }}>
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--muted)' }}>
                  <ShoppingCart size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>Your cart is empty</div>
                  <div style={{ fontSize: 13 }}>Browse products and add one to get started.</div>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                    {items.map(item => (
                      <div key={item.id} style={{
                        display: 'flex', alignItems: 'center', gap: 14,
                        padding: '12px 14px',
                        background: 'var(--bg2)',
                        border: '1px solid var(--border)',
                        borderRadius: 10,
                      }}>
                        <img src={item.image} alt={item.game} style={{
                          width: 52, height: 36, objectFit: 'cover', borderRadius: 6, flexShrink: 0,
                        }} onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--muted)' }}>{item.duration}</div>
                        </div>
                        <div style={{ fontSize: 15, fontWeight: 700, marginRight: 8 }}>${item.price.toFixed(2)}</div>
                        <button onClick={() => removeFromCart(item.id)} style={{
                          background: 'none', border: 'none', cursor: 'pointer',
                          color: 'var(--muted)', padding: 4,
                          transition: 'color .12s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#EF4444')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Total */}
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    padding: '14px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
                    marginBottom: 16,
                  }}>
                    <span style={{ fontSize: 14, color: 'var(--text2)' }}>Total</span>
                    <span style={{ fontSize: 20, fontWeight: 800 }}>${total.toFixed(2)}</span>
                  </div>

                  <button onClick={() => setStep('checkout')} style={{
                    width: '100%', padding: '12px',
                    background: 'var(--red)', color: '#fff',
                    border: 'none', borderRadius: 9,
                    fontSize: 14, fontWeight: 700, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    transition: 'background .12s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--red2)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'var(--red)')}
                  >
                    Proceed to checkout <ArrowRight size={15} />
                  </button>
                </>
              )}
            </div>
          )}

          {/* ── CHECKOUT ── */}
          {step === 'checkout' && (
            <div style={{ padding: 22 }}>
              {/* Order summary */}
              <div style={{ marginBottom: 20, padding: '14px', background: 'var(--bg2)', borderRadius: 10, border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', marginBottom: 10, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Order Summary</div>
                {items.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text2)', marginBottom: 6 }}>
                    <span>{item.name} · {item.duration}</span>
                    <span style={{ fontWeight: 600, color: 'var(--text)' }}>${item.price.toFixed(2)}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 800, marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment method toggle */}
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>Payment Method</div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                {[
                  { key: 'card',   icon: <CreditCard size={15} />, label: 'Card' },
                  { key: 'crypto', icon: <Bitcoin size={15} />,    label: 'Crypto' },
                ].map(m => (
                  <button key={m.key} onClick={() => setMethod(m.key as 'card' | 'crypto')} style={{
                    flex: 1, padding: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                    background: method === m.key ? 'rgba(227,38,54,0.08)' : 'var(--bg2)',
                    border: `1px solid ${method === m.key ? 'var(--red)' : 'var(--border)'}`,
                    borderRadius: 8,
                    color: method === m.key ? 'var(--red)' : 'var(--text2)',
                    fontSize: 13, fontWeight: 600, cursor: 'pointer',
                    transition: 'all .12s',
                  }}>
                    {m.icon} {m.label}
                  </button>
                ))}
              </div>

              {/* Card form */}
              {method === 'card' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                  {[
                    { label: 'Cardholder Name', val: name,    set: setName,    ph: 'John Doe',       type: 'text' },
                    { label: 'Card Number',      val: cardNum, set: setCardNum, ph: '4242 4242 4242 4242', type: 'text' },
                  ].map(f => (
                    <div key={f.label}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', display: 'block', marginBottom: 5 }}>{f.label}</label>
                      <input value={f.val} onChange={e => f.set(e.target.value)} type={f.type} placeholder={f.ph}
                        style={{ width: '100%', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 14, padding: '10px 14px', outline: 'none', transition: 'border-color .15s' }}
                        onFocus={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                        onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                      />
                    </div>
                  ))}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[
                      { label: 'Expiry', val: cardExp, set: setCardExp, ph: 'MM / YY' },
                      { label: 'CVC',    val: cardCvc, set: setCardCvc, ph: '•••' },
                    ].map(f => (
                      <div key={f.label}>
                        <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', display: 'block', marginBottom: 5 }}>{f.label}</label>
                        <input value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.ph}
                          style={{ width: '100%', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 14, padding: '10px 14px', outline: 'none', transition: 'border-color .15s' }}
                          onFocus={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                          onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Crypto instructions */}
              {method === 'crypto' && (
                <div style={{ padding: '16px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, marginBottom: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Pay with Crypto</div>
                  <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7 }}>
                    After clicking "Pay now" you'll receive a wallet address and a payment window. We accept Bitcoin, Litecoin, Ethereum and USDT.
                  </p>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>
                    Your license key is delivered within 1–5 minutes of network confirmation.
                  </div>
                </div>
              )}

              {/* Pay button */}
              <button onClick={checkout} style={{
                width: '100%', padding: '13px',
                background: 'var(--red)', color: '#fff',
                border: 'none', borderRadius: 9,
                fontSize: 14, fontWeight: 700, cursor: 'pointer',
                transition: 'background .12s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--red2)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--red)')}
              >
                Pay ${total.toFixed(2)} now
              </button>
              <p style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center', marginTop: 10 }}>
                🔒 Payments processed securely. This is a demo — no real charges occur.
              </p>
            </div>
          )}

          {/* ── CONFIRM ── */}
          {step === 'confirm' && (
            <div style={{ padding: '40px 24px', textAlign: 'center' }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <CheckCircle size={28} color="#22C55E" />
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 10 }}>Order Confirmed!</div>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 24 }}>
                Your license key has been sent to your dashboard. Download the loader and follow the setup guide to get started.
              </p>
              <div style={{ padding: '14px 20px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, marginBottom: 20, fontSize: 13, color: 'var(--text2)' }}>
                Key: <span style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--text)', letterSpacing: '0.05em' }}>GACHO-XXXX-XXXX-XXXX</span>
              </div>
              <button onClick={onClose} style={{
                padding: '11px 28px', background: 'var(--red)', color: '#fff',
                border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: 'pointer',
              }}>Go to dashboard</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
