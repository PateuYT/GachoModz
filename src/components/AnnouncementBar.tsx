import { useEffect, useState } from 'react'
import { Copy, Check, X } from 'lucide-react'

interface Props {
  visible: boolean
  onDismiss: () => void
}

export default function AnnouncementBar({ visible, onDismiss }: Props) {
  const [copied, setCopied] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(5 * 86400 + 4 * 3600 + 37 * 60 + 42)

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft(s => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  if (!visible) return null

  const days = Math.floor(secondsLeft / 86400)
  const hours = Math.floor((secondsLeft % 86400) / 3600)
  const mins = Math.floor((secondsLeft % 3600) / 60)

  const pad = (n: number) => String(n).padStart(2, '0')

  function copyCode() {
    navigator.clipboard?.writeText('NEWYEAR').catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div
      style={{
        height: 'var(--sf-announce-h)',
        background: 'linear-gradient(90deg, #08070f 0%, #17142a 50%, #08070f 100%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingInline: 40,
        color: '#fffaf0',
        fontSize: 12.5,
        fontWeight: 500,
      }}
    >
      {/* Subtle celebratory firework bursts */}
      <svg
        width="56"
        height="36"
        viewBox="0 0 56 36"
        fill="none"
        style={{ position: 'absolute', left: '15%', top: 0, opacity: 0.45, pointerEvents: 'none' }}
      >
        <g stroke="#f5c542" strokeWidth="1.2" strokeLinecap="round">
          <line x1="28" y1="18" x2="28" y2="5" />
          <line x1="28" y1="18" x2="28" y2="31" />
          <line x1="28" y1="18" x2="15" y2="18" />
          <line x1="28" y1="18" x2="41" y2="18" />
          <line x1="28" y1="18" x2="19" y2="9" />
          <line x1="28" y1="18" x2="37" y2="27" />
          <line x1="28" y1="18" x2="37" y2="9" />
          <line x1="28" y1="18" x2="19" y2="27" />
        </g>
        <g stroke="#e28da6" strokeWidth="1" strokeLinecap="round">
          <line x1="28" y1="18" x2="22" y2="6" />
          <line x1="28" y1="18" x2="34" y2="30" />
          <line x1="28" y1="18" x2="16" y2="23" />
          <line x1="28" y1="18" x2="40" y2="13" />
        </g>
      </svg>

      <svg
        width="56"
        height="36"
        viewBox="0 0 56 36"
        fill="none"
        style={{ position: 'absolute', right: '17%', top: 0, opacity: 0.4, pointerEvents: 'none' }}
      >
        <g stroke="#c4a3f0" strokeWidth="1.1" strokeLinecap="round">
          <line x1="28" y1="18" x2="28" y2="6" />
          <line x1="28" y1="18" x2="28" y2="30" />
          <line x1="28" y1="18" x2="16" y2="18" />
          <line x1="28" y1="18" x2="40" y2="18" />
          <line x1="28" y1="18" x2="20" y2="10" />
          <line x1="28" y1="18" x2="36" y2="26" />
          <line x1="28" y1="18" x2="36" y2="10" />
          <line x1="28" y1="18" x2="20" y2="26" />
        </g>
      </svg>

      {/* Center content */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, position: 'relative', zIndex: 1, flexWrap: 'nowrap', whiteSpace: 'nowrap' }}>
        <span
          style={{
            background: '#f5c542',
            color: '#08070f',
            fontSize: 10.5,
            fontWeight: 800,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            height: 18,
            paddingInline: 6,
            borderRadius: 4,
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          LIVE
        </span>

        <span style={{ color: '#fffaf0', fontWeight: 500 }}>
          New Year sale 20% off with code
        </span>

        <button
          onClick={copyCode}
          title="Copy promo code"
          style={{
            height: 24,
            paddingInline: 8,
            borderRadius: 5,
            border: '1px dashed rgba(245, 197, 66, 0.55)',
            background: 'rgba(245, 197, 66, 0.08)',
            color: '#f5c542',
            fontFamily: 'var(--sf-mono)',
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: '0.04em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            cursor: 'pointer',
            transition: 'background 0.15s, border-color 0.15s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(245, 197, 66, 0.16)'
            e.currentTarget.style.borderColor = '#f5c542'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(245, 197, 66, 0.08)'
            e.currentTarget.style.borderColor = 'rgba(245, 197, 66, 0.55)'
          }}
        >
          {copied ? 'COPIED' : 'NEWYEAR'}
          {copied ? <Check size={11} /> : <Copy size={11} />}
        </button>

        <div className="hide-mobile" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginLeft: 4, color: 'rgba(255,250,240,0.75)', fontSize: 12 }}>
          <span>Ends in</span>
          {[
            `${days}d`,
            `${pad(hours)}h`,
            `${pad(mins)}m`,
          ].map(seg => (
            <span
              key={seg}
              style={{
                background: 'rgba(0, 0, 0, 0.28)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 4,
                padding: '1px 6px',
                fontFamily: 'var(--sf-mono)',
                fontSize: 11.5,
                fontWeight: 600,
                color: '#fffaf0',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {seg}
            </span>
          ))}
        </div>
      </div>

      {/* Dismiss button */}
      <button
        onClick={onDismiss}
        aria-label="Close announcement"
        style={{
          position: 'absolute',
          right: 12,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 24,
          height: 24,
          borderRadius: 6,
          background: 'transparent',
          border: 'none',
          color: 'rgba(255,255,255,0.55)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'color 0.15s, background 0.15s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.color = '#fff'
          e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.color = 'rgba(255,255,255,0.55)'
          e.currentTarget.style.background = 'transparent'
        }}
      >
        <X size={14} />
      </button>
    </div>
  )
}
