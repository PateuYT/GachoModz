import { useEffect, useRef, useState } from 'react'
import { Search, Zap, CreditCard, ShieldCheck, Headphones, ArrowRight } from 'lucide-react'
import { PRODUCTS, type Product } from '../store/products'
import { CATALOG_GAMES } from '../store/games'

interface Props {
  onProductOpen: (p: Product) => void
}

const POPULAR_PILLS = [
  { label: 'FiveM', href: '#products' },
  { label: 'Rob Run', href: '#games' },
  { label: 'ARK: Survival Evolved', href: '#games' },
  { label: 'HWID spoofer', href: '#faq' },
  { label: 'Accounts', href: '#games' },
]

const TRUST_ITEMS = [
  { icon: <Zap size={13} />, label: 'Key right after payment' },
  { icon: <CreditCard size={13} />, label: 'Card, crypto or your wallet' },
  { icon: <ShieldCheck size={13} />, label: 'Live status on every product' },
  { icon: <Headphones size={13} />, label: 'Support from real people' },
]

const FLAKES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 4.7 + (i % 3) * 2) % 98}%`,
  size: i % 4 === 0 ? 12 : i % 2 === 0 ? 5 : 3,
  dur: `${8 + (i % 6) * 1.8}s`,
  delay: `${-(i * 0.9)}s`,
  dx: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 6)}px`,
  op: i % 4 === 0 ? 0.25 : 0.45,
  isGlyph: i % 4 === 0,
}))

export default function Hero({ onProductOpen }: Props) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur()
        setFocused(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const trimmed = query.trim().toLowerCase()
  const matchedProducts = trimmed
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(trimmed) || p.game.toLowerCase().includes(trimmed)).slice(0, 4)
    : []
  const matchedGames = trimmed
    ? CATALOG_GAMES.filter(g => g.name.toLowerCase().includes(trimmed)).slice(0, 5)
    : []

  return (
    <section
      style={{
        position: 'relative',
        minHeight: 412,
        padding: '44px 16px 86px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderBottom: '1px solid var(--sf-line)',
      }}
    >
      {/* Background gameplay image + grayscale/pink vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/games/fivem.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 35%',
          filter: 'grayscale(100%) contrast(1.1) brightness(0.28)',
          transform: 'scale(1.04)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse 75% 75% at 50% 45%, rgba(15, 12, 17, 0.35) 0%, rgba(15, 12, 17, 0.92) 85%),
            linear-gradient(180deg, rgba(15, 12, 17, 0.72) 0%, rgba(15, 12, 17, 0.45) 45%, rgba(226, 141, 166, 0.14) 100%)
          `,
          pointerEvents: 'none',
        }}
      />

      {/* Falling Snowflakes */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {FLAKES.map(f => (
          <span
            key={f.id}
            className="sf-flake"
            style={
              {
                left: f.left,
                '--flake-dur': f.dur,
                '--flake-delay': f.delay,
                '--flake-dx': f.dx,
                '--flake-op': f.op,
                '--flake-rot': '180deg',
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: f.isGlyph ? f.size : undefined,
                width: f.isGlyph ? undefined : f.size,
                height: f.isGlyph ? undefined : f.size,
                borderRadius: f.isGlyph ? undefined : '50%',
                background: f.isGlyph ? undefined : 'rgba(255, 255, 255, 0.85)',
                filter: f.isGlyph ? undefined : 'blur(0.4px)',
              } as React.CSSProperties
            }
          >
            {f.isGlyph ? '❄' : null}
          </span>
        ))}
      </div>

      {/* Main Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          width: '100%',
          maxWidth: 820,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <h1
          className="sf-wide"
          style={{
            fontSize: 'clamp(28px, 5.2vw, 56px)',
            lineHeight: 1.06,
            letterSpacing: '-0.01em',
            marginBottom: 26,
            textShadow: '0 6px 32px rgba(0, 0, 0, 0.55)',
          }}
        >
          <span style={{ display: 'block', color: '#ffffff' }}>Get the edge.</span>
          <span style={{ display: 'block', color: 'var(--sf-accent)' }}>Stay undetected.</span>
        </h1>

        {/* Search Combobox */}
        <div style={{ position: 'relative', width: '100%', maxWidth: 760, marginBottom: 16 }}>
          <div
            style={{
              height: 64,
              borderRadius: 16,
              border: `1px solid ${focused ? 'var(--sf-accent)' : '#4a4452'}`,
              background: 'rgba(22, 20, 26, 0.94)',
              boxShadow: focused
                ? '0 0 0 3px rgba(226, 141, 166, 0.16), 0 18px 40px rgba(0, 0, 0, 0.45)'
                : '0 14px 36px rgba(0, 0, 0, 0.35)',
              display: 'flex',
              alignItems: 'center',
              paddingInline: 20,
              gap: 14,
              transition: 'border-color 0.15s, box-shadow 0.15s',
            }}
          >
            <Search size={19} color="var(--sf-muted)" style={{ flexShrink: 0 }} />
            <input
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 180)}
              placeholder="Search games, cheats, spoofers, accounts, guides..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#ffffff',
                fontSize: 15,
                fontWeight: 500,
              }}
            />
            <kbd
              className="hide-mobile"
              style={{
                height: 26,
                paddingInline: 8,
                borderRadius: 6,
                background: 'var(--sf-surface-2)',
                border: '1px solid var(--sf-line)',
                color: 'var(--sf-text-3)',
                fontSize: 11.5,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                flexShrink: 0,
              }}
            >
              Ctrl K
            </kbd>
          </div>

          {/* Search Results Popover */}
          {focused && trimmed.length > 0 && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                left: 0,
                right: 0,
                background: 'var(--sf-panel)',
                border: '1px solid var(--sf-line)',
                borderRadius: 12,
                boxShadow: '0 22px 48px rgba(0, 0, 0, 0.6)',
                padding: 8,
                textAlign: 'left',
                zIndex: 50,
              }}
            >
              {matchedProducts.length === 0 && matchedGames.length === 0 ? (
                <div style={{ padding: '14px 12px', color: 'var(--sf-muted)', fontSize: 13 }}>
                  No results found for "{query}"
                </div>
              ) : (
                <>
                  {matchedProducts.map(p => (
                    <button
                      key={p.id}
                      onMouseDown={() => onProductOpen(p)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '9px 12px',
                        borderRadius: 8,
                        background: 'transparent',
                        border: 'none',
                        color: '#fff',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'var(--sf-surface-2)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src={p.image} alt="" style={{ width: 28, height: 28, borderRadius: 6, objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                          <div style={{ fontSize: 11.5, color: 'var(--sf-green)' }}>✓ {p.status}</div>
                        </div>
                      </div>
                      <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--sf-accent)', display: 'flex', alignItems: 'center', gap: 4 }}>
                        From ${p.pricing[0].price.toFixed(2)} <ArrowRight size={13} />
                      </span>
                    </button>
                  ))}
                  {matchedGames.map(g => (
                    <a
                      key={g.id}
                      href="#games"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '8px 12px',
                        borderRadius: 8,
                        color: 'var(--sf-text-2)',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'var(--sf-surface-2)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{g.name}</span>
                      <span style={{ fontSize: 12, color: 'var(--sf-muted)' }}>From {g.from}</span>
                    </a>
                  ))}
                </>
              )}
            </div>
          )}
        </div>

        {/* Popular Filter Pills */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 22,
          }}
        >
          <span style={{ fontSize: 12.5, color: 'var(--sf-muted)', marginRight: 4 }}>Popular:</span>
          {POPULAR_PILLS.map(pill => (
            <a
              key={pill.label}
              href={pill.href}
              style={{
                height: 34,
                paddingInline: 14,
                borderRadius: 999,
                background: 'rgba(22, 20, 26, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'var(--sf-text-2)',
                fontSize: 12.5,
                fontWeight: 500,
                display: 'inline-flex',
                alignItems: 'center',
                transition: 'border-color 0.15s, background 0.15s, color 0.15s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(226, 141, 166, 0.5)'
                e.currentTarget.style.background = 'rgba(37, 34, 43, 0.95)'
                e.currentTarget.style.color = '#ffffff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.background = 'rgba(22, 20, 26, 0.85)'
                e.currentTarget.style.color = 'var(--sf-text-2)'
              }}
            >
              {pill.label}
            </a>
          ))}
        </div>

        {/* 4 Trust Promises */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '10px 26px',
          }}
        >
          {TRUST_ITEMS.map(item => (
            <div
              key={item.label}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontSize: 12.5,
                fontWeight: 500,
                color: 'var(--sf-text-3)',
              }}
            >
              <span style={{ color: 'var(--sf-accent)', display: 'flex' }}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Wavy Snowbank Edge */}
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: -1,
          width: '100%',
          height: 34,
          pointerEvents: 'none',
          zIndex: 4,
        }}
      >
        <path
          d="M0,28 C160,46 310,12 490,28 C670,44 830,10 1020,28 C1190,44 1330,16 1440,26 L1440,56 L0,56 Z"
          fill="rgba(226, 141, 166, 0.12)"
        />
        <path
          d="M0,36 C190,18 350,48 540,34 C730,20 910,48 1120,32 C1270,20 1370,38 1440,34 L1440,56 L0,56 Z"
          fill="#d9dbe6"
          opacity="0.92"
        />
      </svg>
    </section>
  )
}
