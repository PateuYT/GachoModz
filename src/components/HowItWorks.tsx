import { useEffect, useState } from 'react'
import { Check, Copy, ArrowRight, ShoppingCart } from 'lucide-react'
import { PRODUCTS, type Product } from '../store/products'

interface Props {
  onProductOpen: (p: Product) => void
}

const DEMO_PRODUCTS = [
  { id: 'fivem-gacho', label: 'Gacho FiveM', tone: '#e28da6', price: '$14.99', period: 'week', keyPrefix: 'GCH' },
  { id: 'fortnite-gacho', label: 'Gacho Fortnite', tone: '#8b6ff8', price: '$19.99', period: 'week', keyPrefix: 'FNT' },
  { id: 'cs2-gacho', label: 'Gacho CS2', tone: '#f59e0b', price: '$7.99', period: 'week', keyPrefix: 'CS2' },
]

const STEPS = [
  { title: 'Buy', desc: 'Pick a duration and pay by card or crypto.' },
  { title: 'Get the key', desc: 'It shows on screen right after payment.' },
  { title: 'Play', desc: 'Load it and open the menu. Your time starts when you activate the key.' },
]

export default function HowItWorks({ onProductOpen }: Props) {
  const [selectedProd, setSelectedProd] = useState(0)
  const [activeStep, setActiveStep] = useState(1)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveStep(s => (s + 1) % 3)
    }, 4500)
    return () => window.clearInterval(id)
  }, [])

  const demo = DEMO_PRODUCTS[selectedProd]
  const realProduct = PRODUCTS.find(p => p.id === demo.id) || PRODUCTS[0]

  function copyDemoKey() {
    navigator.clipboard?.writeText(`${demo.keyPrefix}-9X4K-28PM`).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <section
      id="how-it-works"
      style={{
        padding: '24px 0 46px',
        background: 'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(214, 58, 108, 0.1) 0%, transparent 70%)',
      }}
    >
      <div className="sf-container">
        {/* Header + Product Switcher Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 18,
          }}
        >
          <h2 className="sf-wide" style={{ fontSize: 30, lineHeight: '38px', color: '#fff' }}>
            How it <span style={{ color: 'var(--sf-accent)' }}>works</span>
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {DEMO_PRODUCTS.map((d, idx) => {
              const isActive = idx === selectedProd
              return (
                <button
                  key={d.id}
                  onClick={() => setSelectedProd(idx)}
                  style={{
                    height: 36,
                    paddingInline: 14,
                    borderRadius: 8,
                    border: isActive ? `1px solid ${d.tone}55` : '1px solid transparent',
                    background: isActive ? 'var(--sf-surface-2)' : 'transparent',
                    color: isActive ? '#fff' : 'var(--sf-muted)',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'all 0.15s',
                  }}
                >
                  {d.label}
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        left: 10,
                        right: 10,
                        bottom: -1,
                        height: 2,
                        borderRadius: 2,
                        background: d.tone,
                        boxShadow: `0 0 10px ${d.tone}`,
                      }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* 3-Layer Interactive Stage */}
        <div
          className="sf-how-stage"
          style={{
            position: 'relative',
            borderRadius: 14,
            border: '1px solid var(--sf-line)',
            background: `
              radial-gradient(circle at 75% 50%, ${demo.tone}22 0%, transparent 60%),
              #131017
            `,
            overflow: 'hidden',
            padding: '28px 24px',
            marginBottom: 18,
          }}
        >
          {/* Layer 1: Left Product Card */}
          <div
            onClick={() => onProductOpen(realProduct)}
            style={{
              background: '#1b1721',
              border: `1px solid ${activeStep === 0 ? demo.tone : 'rgba(255,255,255,0.1)'}`,
              borderRadius: 12,
              padding: 18,
              cursor: 'pointer',
              boxShadow: activeStep === 0 ? `0 0 36px -8px ${demo.tone}` : '0 14px 32px rgba(0,0,0,0.4)',
              transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
              transform: activeStep === 0 ? 'translateY(-4px)' : 'none',
            }}
          >
            <div
              style={{
                height: 82,
                borderRadius: 8,
                background: `radial-gradient(circle at 50% 30%, ${demo.tone}55, #141019 85%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 14,
              }}
            >
              <span className="sf-wide" style={{ fontSize: 18, color: '#fff', letterSpacing: '0.03em' }}>
                {demo.label.toUpperCase()}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{demo.label}</span>
              <span style={{ fontSize: 11.5, color: 'var(--sf-muted)' }}>More info ›</span>
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--sf-ok)', marginBottom: 12 }}>
              ✓ Undetected
            </div>
            <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
              {['Week', 'Month', 'Lifetime'].map((dur, i) => (
                <span
                  key={dur}
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    padding: '5px 0',
                    borderRadius: 6,
                    fontSize: 11.5,
                    fontWeight: 600,
                    background: i === 0 ? 'var(--sf-surface-3)' : 'var(--sf-surface-1)',
                    color: i === 0 ? '#fff' : 'var(--sf-muted)',
                  }}
                >
                  {dur}
                </span>
              ))}
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 12, fontVariantNumeric: 'tabular-nums' }}>
              {demo.price} <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--sf-muted)' }}>/{demo.period}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <div
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: 8,
                  background: 'var(--sf-accent)',
                  color: 'var(--sf-accent-ink)',
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                Buy now <ArrowRight size={14} />
              </div>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  border: '1px solid var(--sf-line)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                }}
              >
                <ShoppingCart size={15} />
              </div>
            </div>
          </div>

          {/* Layer 2: Center Payment Received Card */}
          <div
            style={{
              background: '#191620',
              border: `1px solid ${activeStep === 1 ? '#4ade80' : 'rgba(255,255,255,0.1)'}`,
              borderRadius: 12,
              padding: 20,
              boxShadow: activeStep === 1 ? '0 0 36px -10px rgba(74, 222, 128, 0.5)' : '0 14px 32px rgba(0,0,0,0.4)',
              transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
              transform: activeStep === 1 ? 'translateY(-4px)' : 'none',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: '#58dc90',
                  color: '#0b1c12',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Check size={18} strokeWidth={3} />
              </div>
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 700, color: '#fff' }}>Payment received</div>
                <div style={{ fontSize: 12, color: 'var(--sf-muted)' }}>{demo.label}, 1 {demo.period}</div>
              </div>
            </div>

            <div
              onClick={copyDemoKey}
              style={{
                background: '#110e15',
                border: '1px solid var(--sf-line)',
                borderRadius: 8,
                padding: '11px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                marginBottom: 10,
              }}
            >
              <span style={{ fontFamily: 'var(--sf-mono)', fontSize: 14, fontWeight: 700, color: '#fff', letterSpacing: '0.06em' }}>
                {demo.keyPrefix} - XXXX - XXXX
              </span>
              <span style={{ color: copied ? 'var(--sf-green)' : 'var(--sf-muted)', display: 'flex' }}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </span>
            </div>

            <div style={{ fontSize: 11.5, color: 'var(--sf-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>Saved in your dashboard too</span>
            </div>
          </div>

          {/* Layer 3: Right In-Game Menu Preview */}
          <div
            style={{
              background: '#121017',
              border: `1px solid ${activeStep === 2 ? demo.tone : 'rgba(255,255,255,0.1)'}`,
              borderRadius: 12,
              padding: 16,
              boxShadow: activeStep === 2 ? `0 0 70px -14px ${demo.tone}` : '0 14px 32px rgba(0,0,0,0.45)',
              transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
              transform: activeStep === 2 ? 'translateY(-4px)' : 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 10, marginBottom: 12, borderBottom: '1px solid var(--sf-line-faint)' }}>
              <span className="sf-wide" style={{ fontSize: 13, color: '#fff' }}>{demo.label}</span>
              <span style={{ fontSize: 10.5, fontWeight: 700, color: demo.tone, padding: '2px 8px', borderRadius: 99, background: `${demo.tone}22` }}>
                INJECTED
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { name: 'Aim Assist', val: 'Active', pct: 76 },
                { name: 'FOV Radius', val: '50 px', pct: 50 },
                { name: 'Smoothing', val: '0.85', pct: 85 },
                { name: 'Player ESP', val: 'Boxes + Skeleton', pct: 100 },
              ].map(ctrl => (
                <div
                  key={ctrl.name}
                  style={{
                    background: 'var(--sf-surface-1)',
                    border: '1px solid var(--sf-line-faint)',
                    borderRadius: 8,
                    padding: '9px 10px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 7 }}>
                    <span style={{ color: 'var(--sf-text-2)', fontWeight: 600 }}>{ctrl.name}</span>
                    <span style={{ color: 'var(--sf-muted)' }}>{ctrl.val}</span>
                  </div>
                  <div style={{ height: 4, borderRadius: 99, background: 'var(--sf-surface-3)', overflow: 'hidden' }}>
                    <div style={{ width: `${ctrl.pct}%`, height: '100%', background: demo.tone, borderRadius: 99 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Clickable Step Progress Bars */}
        <div className="sf-how-steps">
          {STEPS.map((step, idx) => {
            const isActive = idx === activeStep
            return (
              <button
                key={step.title}
                onClick={() => setActiveStep(idx)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: '6px 0',
                }}
              >
                <div style={{ height: 2, background: 'var(--sf-surface-3)', borderRadius: 2, marginBottom: 12, overflow: 'hidden' }}>
                  <div
                    style={{
                      width: isActive ? '100%' : idx < activeStep ? '100%' : '0%',
                      height: '100%',
                      background: 'var(--sf-accent)',
                      transition: 'width 0.35s ease',
                    }}
                  />
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: isActive ? '#fff' : 'var(--sf-text-3)', marginBottom: 4 }}>
                  {step.title}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--sf-muted)', lineHeight: 1.45 }}>
                  {step.desc}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <style>{`
        .sf-how-stage {
          display: grid;
          grid-template-columns: 245px 310px 1fr;
          gap: 18px;
          align-items: center;
        }
        .sf-how-steps {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }
        @media (max-width: 1020px) {
          .sf-how-stage {
            grid-template-columns: 1fr;
          }
          .sf-how-steps {
            grid-template-columns: 1fr;
            gap: 14px;
          }
        }
      `}</style>
    </section>
  )
}
