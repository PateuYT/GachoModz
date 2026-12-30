import { useState } from 'react'
import {
  Home,
  Gamepad2,
  User,
  ShieldCheck,
  Gift,
  Search,
  Activity,
  BookOpen,
  FileText,
  Briefcase,
  LifeBuoy,
} from 'lucide-react'
import { CATALOG_GAMES } from '../store/games'

interface Props {
  collapsed: boolean
  mobileOpen: boolean
  onCloseMobile: () => void
  onOpenSupport: () => void
}

export default function Sidebar({ collapsed, mobileOpen, onCloseMobile, onOpenSupport }: Props) {
  const [query, setQuery] = useState('')
  const [activeNav, setActiveNav] = useState('Home')

  const storeLinks = [
    { label: 'Home', icon: <Home size={16} />, href: '#' },
    { label: 'Cheats', icon: <Gamepad2 size={16} />, href: '#products' },
    { label: 'Accounts', icon: <User size={16} />, href: '#games' },
    { label: 'Spoofers', icon: <ShieldCheck size={16} />, href: '#faq' },
    { label: 'Free Cheats', icon: <Gift size={16} />, href: '#free' },
  ]

  const helpLinks = [
    { label: 'Status', icon: <Activity size={15} />, href: '#status' },
    { label: 'Guides', icon: <BookOpen size={15} />, href: '#how-it-works' },
    { label: 'Blog', icon: <FileText size={15} />, href: '#partners' },
    { label: 'Jobs', icon: <Briefcase size={15} />, href: '#discord' },
    { label: 'Support', icon: <LifeBuoy size={15} />, onClick: onOpenSupport },
  ]

  const filteredGames = CATALOG_GAMES.filter(g =>
    g.name.toLowerCase().includes(query.toLowerCase())
  )

  const sidebarContent = (isDrawer: boolean) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: collapsed && !isDrawer ? '12px 10px' : '12px 12px',
        overflow: 'hidden',
      }}
    >
      {/* Top Store Links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, marginBottom: 14 }}>
        {storeLinks.map(item => {
          const active = activeNav === item.label
          return (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                setActiveNav(item.label)
                if (isDrawer) onCloseMobile()
              }}
              className={active ? 'sf-glass' : ''}
              title={collapsed && !isDrawer ? item.label : undefined}
              style={{
                height: 36,
                paddingInline: collapsed && !isDrawer ? 0 : 10,
                justifyContent: collapsed && !isDrawer ? 'center' : 'flex-start',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 13,
                fontWeight: active ? 600 : 500,
                color: active ? '#ffffff' : 'var(--sf-text-3)',
                transition: 'background 0.15s, color 0.15s',
              }}
              onMouseEnter={e => {
                if (!active) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                  e.currentTarget.style.color = '#ffffff'
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = 'var(--sf-text-3)'
                }
              }}
            >
              <span style={{ color: active ? 'var(--sf-accent)' : 'var(--sf-muted)', display: 'flex', flexShrink: 0 }}>
                {item.icon}
              </span>
              {(!collapsed || isDrawer) && <span>{item.label}</span>}
            </a>
          )
        })}
      </nav>

      {/* Games Section Header + Search */}
      {(!collapsed || isDrawer) && (
        <div style={{ marginBottom: 8 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              paddingInline: 8,
              marginBottom: 8,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: 'var(--sf-muted)',
            }}
          >
            <Gamepad2 size={13} color="var(--sf-muted)" />
            <span>GAMES</span>
            <span
              style={{
                background: 'var(--sf-surface-2)',
                color: 'var(--sf-text-3)',
                fontSize: 10.5,
                fontWeight: 600,
                padding: '1px 6px',
                borderRadius: 5,
              }}
            >
              {CATALOG_GAMES.length}
            </span>
          </div>

          <div style={{ position: 'relative' }}>
            <Search
              size={13}
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--sf-muted)',
                pointerEvents: 'none',
              }}
            />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search games..."
              style={{
                width: '100%',
                height: 34,
                padding: '0 10px 0 30px',
                background: 'var(--sf-surface-1)',
                border: '1px solid var(--sf-line)',
                borderRadius: 8,
                color: '#fff',
                fontSize: 12.5,
                outline: 'none',
                transition: 'border-color 0.15s',
              }}
              onFocus={e => (e.currentTarget.style.borderColor = 'var(--sf-accent)')}
              onBlur={e => (e.currentTarget.style.borderColor = 'var(--sf-line)')}
            />
          </div>
        </div>
      )}

      {/* Scrollable Games List */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          paddingRight: 2,
          marginBottom: 10,
        }}
      >
        {filteredGames.map(g => (
          <a
            key={g.id}
            href="#games"
            title={g.name}
            onClick={() => {
              if (isDrawer) onCloseMobile()
            }}
            style={{
              height: 32,
              paddingInline: collapsed && !isDrawer ? 0 : 8,
              justifyContent: collapsed && !isDrawer ? 'center' : 'flex-start',
              borderRadius: 7,
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              flexShrink: 0,
              color: 'var(--sf-text-3)',
              fontSize: 12.5,
              fontWeight: 500,
              transition: 'background 0.12s, color 0.12s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
              e.currentTarget.style.color = '#fff'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = 'var(--sf-text-3)'
            }}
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
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
              }}
            >
              {g.image ? (
                <img src={g.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                g.name.slice(0, 2).toUpperCase()
              )}
            </div>
            {(!collapsed || isDrawer) && (
              <>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>
                  {g.shortName || g.name}
                </span>
                {g.isNew && (
                  <span style={{ fontSize: 9.5, fontWeight: 700, color: 'var(--sf-text-3)', letterSpacing: '0.04em', opacity: 0.8 }}>
                    NEW
                  </span>
                )}
              </>
            )}
          </a>
        ))}
      </div>

      {/* Bottom Help Links */}
      <div
        style={{
          borderTop: '1px solid var(--sf-line-faint)',
          paddingTop: 10,
          paddingBottom: 52,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        {helpLinks.map(item =>
          item.onClick ? (
            <button
              key={item.label}
              onClick={() => {
                item.onClick?.()
                if (isDrawer) onCloseMobile()
              }}
              style={{
                height: 32,
                paddingInline: collapsed && !isDrawer ? 0 : 10,
                justifyContent: collapsed && !isDrawer ? 'center' : 'flex-start',
                borderRadius: 7,
                background: 'transparent',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                color: 'var(--sf-muted)',
                fontSize: 12.5,
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'background 0.12s, color 0.12s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'var(--sf-muted)'
              }}
            >
              <span style={{ display: 'flex' }}>{item.icon}</span>
              {(!collapsed || isDrawer) && <span>{item.label}</span>}
            </button>
          ) : (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                if (isDrawer) onCloseMobile()
              }}
              style={{
                height: 32,
                paddingInline: collapsed && !isDrawer ? 0 : 10,
                justifyContent: collapsed && !isDrawer ? 'center' : 'flex-start',
                borderRadius: 7,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                color: 'var(--sf-muted)',
                fontSize: 12.5,
                fontWeight: 500,
                transition: 'background 0.12s, color 0.12s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'var(--sf-muted)'
              }}
            >
              <span style={{ display: 'flex' }}>{item.icon}</span>
              {(!collapsed || isDrawer) && <span>{item.label}</span>}
            </a>
          )
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        className="sf-desktop-sidebar"
        style={{
          width: collapsed ? 'var(--sf-rail-w)' : 'var(--sf-sidebar-w)',
          flexShrink: 0,
          position: 'sticky',
          top: 'var(--sf-topbar-h)',
          height: 'calc(100dvh - var(--sf-topbar-h))',
          background: 'var(--sf-sidebar)',
          borderInlineEnd: '1px solid rgba(237, 234, 240, 0.05)',
          transition: 'width 0.2s ease',
          zIndex: 40,
        }}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(4px)',
            zIndex: 280,
          }}
        >
          <aside
            onClick={e => e.stopPropagation()}
            style={{
              width: 260,
              height: '100%',
              background: 'var(--sf-sidebar)',
              borderRight: '1px solid var(--sf-line)',
            }}
          >
            {sidebarContent(true)}
          </aside>
        </div>
      )}

      <style>{`
        @media (max-width: 1100px) {
          .sf-desktop-sidebar { display: none !important; }
        }
      `}</style>
    </>
  )
}
