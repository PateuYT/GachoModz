import { useState } from 'react'
import { Crown, ArrowRight, ShoppingCart, Check } from 'lucide-react'
import { PRODUCTS, type Product } from '../store/products'
import { addToCart } from '../store/cart'

interface Props {
  onProductOpen: (p: Product) => void
  onCartOpen: () => void
}

const CARD_TONES = ['#a83a5c', '#a8643a', '#17706f', '#b23244', '#a83a5c']

export default function FeaturedProducts({ onProductOpen, onCartOpen }: Props) {
  const lead = PRODUCTS[0]
  const secondary = PRODUCTS.slice(1, 5)
  const [leadDurationIdx, setLeadDurationIdx] = useState(2) // Month default
  const activePricing = lead.pricing[leadDurationIdx] || lead.pricing[0]

  function handleLeadBuy(e: React.MouseEvent) {
    e.stopPropagation()
    addToCart({
      id: `${lead.id}-${activePricing.duration}`,
      name: lead.name,
      game: lead.game,
      duration: activePricing.duration,
      price: activePricing.price,
      image: lead.image,
    })
    onCartOpen()
  }

  return (
    <section
      id="products"
      style={{
        padding: '34px 0 42px',
        background: 'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(214, 58, 108, 0.14) 0%, transparent 70%)',
      }}
    >
      <div className="sf-container">
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Crown size={18} color="var(--sf-accent)" />
            <h2 className="sf-wide" style={{ fontSize: 18, lineHeight: '28px', color: '#fff' }}>
              Best <span style={{ color: 'var(--sf-accent)' }}>Sellers</span>
            </h2>
          </div>
          <a
            href="#games"
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: 'var(--sf-muted)',
              transition: 'color 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--sf-muted)')}
          >
            View All
          </a>
        </div>

        {/* 5-Card Bento Grid */}
        <div className="sf-bento">
          {/* Lead Card (Span 2 rows) */}
          <div
            onClick={() => onProductOpen(lead)}
            className="sf-hit sf-hit--lead"
            style={{
              '--tone': CARD_TONES[0],
            } as React.CSSProperties}
          >
            {/* Background Art + Radial Glow + Dot Grid */}
            <div
              className="sf-hit__bg"
              style={{
                background: `radial-gradient(circle at 82% 55%, rgba(168, 58, 92, 0.55) 0%, rgba(18, 16, 20, 0.96) 72%)`,
              }}
            />
            <div className="sf-hit__dots" />
            <img
              src={lead.image}
              alt={lead.game}
              className="sf-hit__fig"
              style={{
                position: 'absolute',
                right: 0,
                top: 0,
                bottom: 0,
                width: '52%',
                height: '100%',
                objectFit: 'cover',
                maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 38%, black 100%)',
                WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 38%, black 100%)',
                pointerEvents: 'none',
              }}
            />

            {/* Left Content */}
            <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%', maxWidth: '62%' }}>
              <div className="sf-wide" style={{ fontSize: 36, lineHeight: '38px', color: '#fff', marginBottom: 6 }}>
                {lead.game}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 4 }}>
                <span style={{ color: 'var(--sf-accent)', fontWeight: 800 }}>G</span>
                <span>Gacho</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, fontWeight: 600, color: 'var(--sf-ok)', marginBottom: 'auto' }}>
                <Check size={13} strokeWidth={2.5} />
                <span>{lead.status}</span>
              </div>

              {/* Segmented Duration Radio */}
              <div
                onClick={e => e.stopPropagation()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  background: 'rgba(15, 12, 17, 0.78)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 8,
                  padding: 3,
                  gap: 2,
                  marginTop: 18,
                  marginBottom: 12,
                  width: 'fit-content',
                }}
              >
                {lead.pricing.map((opt, idx) => {
                  const active = idx === leadDurationIdx
                  return (
                    <button
                      key={opt.duration}
                      onClick={() => setLeadDurationIdx(idx)}
                      style={{
                        height: 28,
                        paddingInline: 10,
                        borderRadius: 6,
                        border: 'none',
                        background: active ? 'var(--sf-surface-3)' : 'transparent',
                        color: active ? '#fff' : 'var(--sf-muted)',
                        fontSize: 12,
                        fontWeight: active ? 700 : 500,
                        cursor: 'pointer',
                        transition: 'background 0.12s, color 0.12s',
                      }}
                    >
                      {opt.duration}
                    </button>
                  )
                })}
              </div>

              {/* Dynamic Price */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
                <span style={{ fontSize: 25, fontWeight: 800, color: '#fff', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
                  ${activePricing.price.toFixed(2)}
                </span>
                <span style={{ fontSize: 13, color: 'var(--sf-text-3)', fontWeight: 500 }}>
                  {activePricing.duration.toLowerCase()}
                </span>
              </div>

              {/* Buy now + Cart Icon */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  onClick={handleLeadBuy}
                  style={{
                    flex: 1,
                    height: 40,
                    borderRadius: 9,
                    border: 'none',
                    background: 'var(--sf-accent)',
                    color: 'var(--sf-accent-ink)',
                    fontSize: 13.5,
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    cursor: 'pointer',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#f0a3ba')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'var(--sf-accent)')}
                >
                  <span>Buy now</span>
                  <ArrowRight size={15} />
                </button>
                <button
                  onClick={handleLeadBuy}
                  aria-label="Add to cart"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 9,
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: 'rgba(18, 16, 20, 0.85)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                    transition: 'border-color 0.15s, background 0.15s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--sf-accent)'
                    e.currentTarget.style.background = 'var(--sf-surface-2)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'
                    e.currentTarget.style.background = 'rgba(18, 16, 20, 0.85)'
                  }}
                >
                  <ShoppingCart size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* 4 Secondary Cards */}
          {secondary.map((p, idx) => {
            const tone = CARD_TONES[idx + 1] || '#a83a5c'
            return (
              <div
                key={p.id}
                onClick={() => onProductOpen(p)}
                className="sf-hit"
              >
                <div
                  className="sf-hit__bg"
                  style={{
                    background: `radial-gradient(circle at 86% 60%, ${tone}88 0%, rgba(18, 16, 20, 0.96) 75%)`,
                  }}
                />
                <div className="sf-hit__dots" />
                <img
                  src={p.image}
                  alt={p.game}
                  className="sf-hit__fig"
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 0,
                    bottom: 0,
                    width: '50%',
                    height: '100%',
                    objectFit: 'cover',
                    maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 40%, black 100%)',
                    WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 40%, black 100%)',
                    pointerEvents: 'none',
                  }}
                />

                <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                  <div>
                    <div className="sf-wide" style={{ fontSize: 19, lineHeight: '21px', color: '#fff', marginBottom: 4 }}>
                      {p.game.replace('Counter-Strike 2', 'CS2').replace('Call of Duty: Warzone', 'Warzone')}
                    </div>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--sf-text-2)', marginBottom: 2 }}>
                      Gacho
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: 'var(--sf-ok)' }}>
                      <Check size={12} strokeWidth={2.5} />
                      <span>{p.status}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ fontSize: 12.5, color: 'var(--sf-text-3)', fontWeight: 500 }}>From</span>
                    <span style={{ fontSize: 21, fontWeight: 800, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>
                      ${p.pricing[0].price.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        .sf-bento {
          display: grid;
          grid-template-columns: minmax(0, 1.34fr) repeat(2, minmax(0, 1fr));
          grid-auto-rows: minmax(142px, auto);
          gap: 10px;
        }
        .sf-hit {
          position: relative;
          border-radius: 10px;
          background: var(--sf-hit);
          padding: 18px 20px;
          overflow: hidden;
          cursor: pointer;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
          transition: box-shadow 0.2s ease, transform 0.2s ease;
        }
        .sf-hit:hover {
          box-shadow: inset 0 0 0 1px rgba(226, 141, 166, 0.55);
        }
        .sf-hit--lead {
          grid-row: span 2;
          padding: 22px 24px;
        }
        .sf-hit__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .sf-hit__dots {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.22) 0.7px, transparent 0.7px);
          background-size: 14px 14px;
          opacity: 0.22;
          mask-image: linear-gradient(135deg, black 0%, transparent 65%);
          -webkit-mask-image: linear-gradient(135deg, black 0%, transparent 65%);
          pointer-events: none;
        }
        .sf-hit__fig {
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sf-hit:hover .sf-hit__fig {
          transform: scale(1.045);
        }
        @media (max-width: 1040px) {
          .sf-bento {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .sf-hit--lead {
            grid-column: span 2;
            grid-row: span 1;
          }
        }
        @media (max-width: 640px) {
          .sf-bento {
            grid-template-columns: 1fr;
          }
          .sf-hit--lead {
            grid-column: span 1;
          }
        }
      `}</style>
    </section>
  )
}
