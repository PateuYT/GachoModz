import { useState, useEffect, useRef } from 'react'
import {
  Menu,
  Gamepad2,
  User as UserIcon,
  ShieldCheck,
  ChevronDown,
  Globe,
  ShoppingCart,
  LogOut,
} from 'lucide-react'
import { useCart } from '../store/cart'
import { useAuth, logoutUser } from '../store/auth'
import { CATALOG_GAMES } from '../store/games'
import AnnouncementBar from './AnnouncementBar'

interface Props {
  announceOpen: boolean
  onAnnounceDismiss: () => void
  onToggleSidebar: () => void
  onAuthOpen: () => void
  onCartOpen: () => void
  onAccountOpen: () => void
}

type SwitchKey = 'cheats' | 'accounts' | 'spoofers'

export default function Nav({
  announceOpen,
  onAnnounceDismiss,
  onToggleSidebar,
  onAuthOpen,
  onCartOpen,
  onAccountOpen,
}: Props) {
  const [activeTab, setActiveTab] = useState<SwitchKey>('cheats')
  const [hoveredTab, setHoveredTab] = useState<SwitchKey | null>(null)
  const [megaOpen, setMegaOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const closeTimer = useRef<number | null>(null)
  const { count } = useCart()
  const { user, isLoggedIn } = useAuth()

  useEffect(() => {
    const fn = () => setUserMenu(false)
    window.addEventListener('click', fn)
    return () => window.removeEventListener('click', fn)
  }, [])

  function openMega(tab: SwitchKey) {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    setHoveredTab(tab)
    if (tab === 'cheats') setMegaOpen(true)
    else setMegaOpen(false)
  }

  function scheduleCloseMega() {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => {
      setMegaOpen(false)
      setHoveredTab(null)
    }, 160)
  }

  const switchItems: { key: SwitchKey; label: string; icon: React.ReactNode; href: string }[] = [
    { key: 'cheats', label: 'Cheats', icon: <Gamepad2 size={15} />, href: '#products' },
    { key: 'accounts', label: 'Accounts', icon: <UserIcon size={15} />, href: '#games' },
    { key: 'spoofers', label: 'Spoofers', icon: <ShieldCheck size={15} />, href: '#faq' },
  ]

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        background: 'var(--sf-topbar)',
      }}
    >
      <AnnouncementBar visible={announceOpen} onDismiss={onAnnounceDismiss} />

      {/* Main 68px Topbar */}
      <div
        style={{
          height: 'var(--sf-nav-h)',
          background: `
            radial-gradient(420px 110px at 8% 50%, rgba(214, 58, 108, 0.22), transparent 70%),
            radial-gradient(420px 110px at 92% 50%, rgba(214, 58, 108, 0.14), transparent 70%),
            #16141a
          `,
          borderBottom: '1px solid var(--sf-line-faint)',
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          paddingInline: 18,
        }}
      >
        {/* Subtle dot grid overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(226,141,166,0.35) 0.7px, transparent 0.7px)',
            backgroundSize: '20px 20px',
            opacity: 0.14,
            maskImage: 'linear-gradient(90deg, black 0%, transparent 28%, transparent 72%, black 100%)',
            WebkitMaskImage: 'linear-gradient(90deg, black 0%, transparent 28%, transparent 72%, black 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Left: Hamburger + Brand Wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative', zIndex: 2 }}>
          <button
            onClick={onToggleSidebar}
            aria-label="Toggle navigation sidebar"
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: 'transparent',
              border: 'none',
              color: 'var(--sf-text-2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
              e.currentTarget.style.color = '#fff'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = 'var(--sf-text-2)'
            }}
          >
            <Menu size={19} />
          </button>

          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 2, userSelect: 'none' }}>
            <span
              className="sf-wide"
              style={{
                fontSize: 20,
                lineHeight: '27px',
                color: '#ffffff',
                letterSpacing: '-0.02em',
              }}
            >
              gacho
            </span>
            <span
              className="sf-wide"
              style={{
                fontSize: 20,
                lineHeight: '27px',
                color: 'var(--sf-accent)',
                letterSpacing: '-0.02em',
              }}
            >
              .dev
            </span>
          </a>
        </div>

        {/* Center: Switch (Cheats, Accounts, Spoofers) */}
        <div
          className="hide-mobile"
          style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center' }}
          onMouseLeave={scheduleCloseMega}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {switchItems.map(item => {
              const isActive = activeTab === item.key
              const isHovered = hoveredTab === item.key
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setActiveTab(item.key)}
                  onMouseEnter={() => openMega(item.key)}
                  className={isActive || isHovered ? 'sf-glass' : ''}
                  style={{
                    height: 40,
                    paddingInline: 14,
                    borderRadius: 8,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 7,
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: isActive || isHovered ? '#ffffff' : 'var(--sf-text-3)',
                    position: 'relative',
                    transition: 'color 0.15s, background 0.15s',
                  }}
                >
                  <span style={{ color: isActive ? 'var(--sf-accent)' : 'var(--sf-muted)', display: 'flex' }}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                  <ChevronDown
                    size={13}
                    style={{
                      color: 'var(--sf-muted)',
                      transform: megaOpen && item.key === 'cheats' ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.15s',
                    }}
                  />
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        left: 10,
                        right: 10,
                        bottom: -1,
                        height: 2,
                        borderRadius: 2,
                        background: 'var(--sf-accent)',
                        boxShadow: '0 0 10px rgba(226, 141, 166, 0.7)',
                      }}
                    />
                  )}
                </a>
              )
            })}
          </div>

          {/* 3-Column Mega-Menu Dropdown */}
          {megaOpen && (
            <div
              onMouseEnter={() => {
                if (closeTimer.current) window.clearTimeout(closeTimer.current)
              }}
              onMouseLeave={scheduleCloseMega}
              style={{
                position: 'absolute',
                top: 'calc(100% + 10px)',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 680,
                background: 'var(--sf-panel)',
                border: '1px solid var(--sf-line)',
                borderRadius: 8,
                boxShadow: '0 18px 40px rgba(0, 0, 0, 0.45)',
                padding: 14,
                zIndex: 250,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 10,
                  marginBottom: 10,
                  borderBottom: '1px solid var(--sf-line-faint)',
                }}
              >
                <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--sf-muted)' }}>
                  All Supported Games ({CATALOG_GAMES.length})
                </span>
                <a
                  href="#games"
                  onClick={() => setMegaOpen(false)}
                  style={{ fontSize: 12, fontWeight: 600, color: 'var(--sf-accent)' }}
                >
                  View full catalog →
                </a>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: 4,
                  maxHeight: 340,
                  overflowY: 'auto',
                }}
              >
                {CATALOG_GAMES.map(g => (
                  <a
                    key={g.id}
                    href="#games"
                    onClick={() => setMegaOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      padding: '6px 8px',
                      borderRadius: 6,
                      transition: 'background 0.12s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--sf-surface-2)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 5,
                        overflow: 'hidden',
                        flexShrink: 0,
                        background: g.image ? '#18131a' : `linear-gradient(135deg, ${g.accent}, #18131a)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 9,
                        fontWeight: 800,
                        color: '#fff',
                      }}
                    >
                      {g.image ? (
                        <img src={g.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        g.name.slice(0, 2).toUpperCase()
                      )}
                    </div>
                    <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--sf-text-2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {g.name}
                    </span>
                    {g.isNew && (
                      <span style={{ marginLeft: 'auto', fontSize: 9, fontWeight: 700, color: 'var(--sf-accent)', letterSpacing: '0.04em' }}>
                        NEW
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Discord, Globe, Cart, Sign in */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 6, position: 'relative', zIndex: 2 }}>
          <a
            href="#discord"
            title="Join Discord"
            className="hide-mobile"
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#8b95ff',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(139, 149, 255, 0.1)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <svg width="19" height="15" viewBox="0 0 17 13" fill="currentColor">
              <path d="M14.4 1.1A13.9 13.9 0 0 0 10.8 0c-.2.3-.3.6-.4.9a12.9 12.9 0 0 0-3.9 0A8.4 8.4 0 0 0 6 0 13.9 13.9 0 0 0 2.5 1.1 14.7 14.7 0 0 0 0 10.6a14 14 0 0 0 4.3 2.2 10.4 10.4 0 0 0 .9-1.5 9.1 9.1 0 0 1-1.4-.7l.3-.3a10 10 0 0 0 8.7 0l.4.3a9 9 0 0 1-1.5.7 10 10 0 0 0 .9 1.5 13.9 13.9 0 0 0 4.3-2.2 14.7 14.7 0 0 0-2.5-9.5ZM5.7 8.7c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Zm5.6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z" />
            </svg>
          </a>

          <a
            href="#languages"
            title="English, prices in USD"
            className="hide-mobile"
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--sf-text-3)',
              transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
              e.currentTarget.style.color = '#fff'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = 'var(--sf-text-3)'
            }}
          >
            <Globe size={17} />
          </a>

          <button
            onClick={onCartOpen}
            aria-label="Open cart"
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              background: 'transparent',
              border: 'none',
              color: 'var(--sf-text-3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative',
              transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
              e.currentTarget.style.color = '#fff'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = 'var(--sf-text-3)'
            }}
          >
            <ShoppingCart size={17} />
            {count > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 4,
                  right: 4,
                  minWidth: 16,
                  height: 16,
                  paddingInline: 4,
                  borderRadius: 999,
                  background: 'var(--sf-accent)',
                  color: 'var(--sf-accent-ink)',
                  fontSize: 10,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {count}
              </span>
            )}
          </button>

          {isLoggedIn ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={e => {
                  e.stopPropagation()
                  setUserMenu(!userMenu)
                }}
                style={{
                  height: 38,
                  paddingInline: 12,
                  borderRadius: 8,
                  background: 'var(--sf-surface-2)',
                  border: '1px solid var(--sf-line)',
                  color: '#fff',
                  fontSize: 13,
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  cursor: 'pointer',
                }}
              >
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: 'rgba(226,141,166,0.2)',
                    color: 'var(--sf-accent)',
                    fontSize: 9.5,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {user!.avatar}
                </span>
                <span>{user!.username}</span>
                <ChevronDown size={13} color="var(--sf-muted)" />
              </button>

              {userMenu && (
                <div
                  onClick={e => e.stopPropagation()}
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    right: 0,
                    minWidth: 180,
                    background: 'var(--sf-panel)',
                    border: '1px solid var(--sf-line)',
                    borderRadius: 10,
                    padding: 6,
                    boxShadow: '0 18px 40px rgba(0,0,0,0.5)',
                    zIndex: 300,
                  }}
                >
                  <button
                    onClick={() => {
                      setUserMenu(false)
                      onAccountOpen()
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      padding: '8px 10px',
                      borderRadius: 7,
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--sf-text-2)',
                      fontSize: 13,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--sf-surface-2)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <UserIcon size={14} color="var(--sf-muted)" /> My Account
                  </button>
                  <button
                    onClick={() => {
                      setUserMenu(false)
                      onCartOpen()
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      padding: '8px 10px',
                      borderRadius: 7,
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--sf-text-2)',
                      fontSize: 13,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--sf-surface-2)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <ShoppingCart size={14} color="var(--sf-muted)" /> My Orders
                  </button>
                  <div style={{ height: 1, background: 'var(--sf-line-faint)', margin: '4px 0' }} />
                  <button
                    onClick={() => {
                      logoutUser()
                      setUserMenu(false)
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      padding: '8px 10px',
                      borderRadius: 7,
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--sf-danger)',
                      fontSize: 13,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(240,101,74,0.1)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <LogOut size={14} /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onAuthOpen}
              style={{
                height: 38,
                paddingInline: 12,
                borderRadius: 8,
                background: 'transparent',
                border: 'none',
                color: 'var(--sf-text-2)',
                fontSize: 13,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                cursor: 'pointer',
                transition: 'background 0.15s, color 0.15s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'var(--sf-text-2)'
              }}
            >
              <UserIcon size={15} color="var(--sf-muted)" />
              <span>Sign in</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
