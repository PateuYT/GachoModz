import { ShieldCheck } from 'lucide-react'
import { CATALOG_GAMES } from '../store/games'

interface Props {
  onOpenSupport: () => void
}

const LANGUAGES = [
  'Português (Brasil)',
  'Deutsch',
  'Français',
  'Türkçe',
  'Español',
  'Italiano',
  'Polski',
  'العربية',
  'ไทย',
]

export default function PaymentMethods({ onOpenSupport }: Props) {
  const tiles = CATALOG_GAMES.slice(0, 12)

  return (
    <section style={{ borderTop: '1px solid var(--sf-line-faint)' }}>
      {/* Ready to play? CTA Band */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse 65% 85% at 25% 50%, rgba(214, 58, 108, 0.12) 0%, transparent 70%)',
          padding: '54px 0',
        }}
      >
        <div
          className="sf-container sf-ready-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr',
            alignItems: 'center',
            gap: 32,
          }}
        >
          {/* Left CTA */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <h2 className="sf-wide" style={{ fontSize: 34, lineHeight: '42px', color: '#fff', marginBottom: 12 }}>
              Ready to <span style={{ color: 'var(--sf-accent)' }}>play?</span>
            </h2>
            <p style={{ fontSize: 14, color: 'var(--sf-text-3)', lineHeight: 1.65, maxWidth: 460, marginBottom: 24 }}>
              Pick your game, pay in a few seconds, and your key is in your dashboard right after. Need a hand? Our team is one ticket away.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <a
                href="#products"
                style={{
                  height: 48,
                  paddingInline: 22,
                  borderRadius: 9,
                  background: 'var(--sf-accent)',
                  color: 'var(--sf-accent-ink)',
                  fontSize: 14,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#f0a3ba')}
                onMouseLeave={e => (e.currentTarget.style.background = 'var(--sf-accent)')}
              >
                Browse cheats
              </a>
              <button
                onClick={onOpenSupport}
                style={{
                  height: 48,
                  paddingInline: 22,
                  borderRadius: 9,
                  background: 'var(--sf-surface-2)',
                  border: '1px solid var(--sf-line)',
                  color: '#fff',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'border-color 0.15s, background 0.15s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--sf-accent)'
                  e.currentTarget.style.background = 'var(--sf-surface-3)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--sf-line)'
                  e.currentTarget.style.background = 'var(--sf-surface-2)'
                }}
              >
                Talk to support
              </button>
            </div>
          </div>

          {/* Right Tilted Drifting Game Cover Wall */}
          <div
            className="hide-mobile"
            style={{
              position: 'relative',
              height: 240,
              overflow: 'hidden',
              maskImage: 'linear-gradient(90deg, transparent 0%, black 22%, black 85%, transparent 100%), linear-gradient(180deg, transparent 0%, black 20%, black 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 22%, black 85%, transparent 100%)',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 96px)',
                gap: 10,
                transform: 'rotate(-12deg) translateY(-30px)',
                justifyContent: 'center',
              }}
            >
              {tiles.map(t => (
                <div
                  key={t.id}
                  style={{
                    width: 96,
                    height: 128,
                    borderRadius: 8,
                    overflow: 'hidden',
                    background: `linear-gradient(145deg, ${t.accent}88, #18131a)`,
                    border: '1px solid rgba(255,255,255,0.1)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 8,
                  }}
                >
                  {t.image && (
                    <img
                      src={t.image}
                      alt=""
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        opacity: 0.72,
                      }}
                    />
                  )}
                  <span
                    className="sf-wide"
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      fontSize: 10,
                      color: '#fff',
                      textShadow: '0 2px 8px rgba(0,0,0,0.9)',
                    }}
                  >
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Preferred Payment Methods Strip */}
      <div
        style={{
          background: 'rgba(13, 12, 16, 0.55)',
          borderTop: '1px solid var(--sf-line-faint)',
          borderBottom: '1px solid var(--sf-line-faint)',
          padding: '18px 0',
        }}
      >
        <div
          className="sf-container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 8,
                background: 'rgba(74, 222, 128, 0.12)',
                color: 'var(--sf-green)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldCheck size={18} />
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: '#fff' }}>Preferred Payment Methods</div>
              <div style={{ fontSize: 12, color: 'var(--sf-muted)' }}>
                Pay by card or crypto. Checkout takes a few seconds.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {/* VISA */}
            <div
              style={{
                width: 50,
                height: 32,
                borderRadius: 6,
                background: '#16141a',
                border: '1px solid var(--sf-line)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: '0.04em',
                color: '#fff',
              }}
            >
              VISA
            </div>
            {/* Mastercard */}
            <div
              style={{
                width: 50,
                height: 32,
                borderRadius: 6,
                background: '#16141a',
                border: '1px solid var(--sf-line)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ width: 13, height: 13, borderRadius: '50%', background: '#eb001b', display: 'inline-block', marginRight: -4 }} />
              <span style={{ width: 13, height: 13, borderRadius: '50%', background: '#f79e1b', opacity: 0.9, display: 'inline-block' }} />
            </div>
            {/* Bitcoin */}
            <div
              style={{
                width: 50,
                height: 32,
                borderRadius: 6,
                background: '#16141a',
                border: '1px solid var(--sf-line)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14,
                fontWeight: 800,
                color: '#f7931a',
              }}
            >
              ₿
            </div>
            {/* Litecoin */}
            <div
              style={{
                width: 50,
                height: 32,
                borderRadius: 6,
                background: '#16141a',
                border: '1px solid var(--sf-line)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14,
                fontWeight: 800,
                color: '#8ba4d0',
              }}
            >
              Ł
            </div>
            <span style={{ fontSize: 12, color: 'var(--sf-muted)', marginLeft: 4 }}>
              More options at checkout
            </span>
          </div>
        </div>
      </div>

      {/* Languages Strip */}
      <div id="languages" style={{ padding: '20px 0', borderBottom: '1px solid var(--sf-line-faint)' }}>
        <div
          className="sf-container"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: 12.5, color: 'var(--sf-muted)', marginRight: 4 }}>
            This page in other languages
          </span>
          {LANGUAGES.map(lang => (
            <a
              key={lang}
              href="#languages"
              style={{
                height: 28,
                paddingInline: 10,
                borderRadius: 6,
                background: 'var(--sf-surface-2)',
                border: '1px solid rgba(255,255,255,0.06)',
                color: 'var(--sf-text-2)',
                fontSize: 12,
                fontWeight: 500,
                display: 'inline-flex',
                alignItems: 'center',
                transition: 'border-color 0.12s, color 0.12s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--sf-accent)'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                e.currentTarget.style.color = 'var(--sf-text-2)'
              }}
            >
              {lang}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .sf-ready-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
