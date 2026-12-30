import { useState } from 'react'
import { MessageCircle, X, Send, Sparkles, Copy, Check } from 'lucide-react'

interface SupportProps {
  open: boolean
  onOpenChange: (v: boolean) => void
}

export function SupportLauncher({ open, onOpenChange }: SupportProps) {
  const [messages, setMessages] = useState([
    { from: 'agent', text: 'Hey! Real staff here — ask anything about compatibility, keys, or status.' },
  ])
  const [draft, setDraft] = useState('')

  function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setMessages(m => [
      ...m,
      { from: 'user', text },
      { from: 'agent', text: 'Got it! A support specialist will reply here shortly (typical wait ~1 h).' },
    ])
    setDraft('')
  }

  return (
    <>
      {/* Floating Help Pill */}
      {!open && (
        <button
          onClick={() => onOpenChange(true)}
          style={{
            position: 'fixed',
            right: 20,
            bottom: 20,
            zIndex: 220,
            height: 48,
            paddingInline: 18,
            borderRadius: 999,
            border: '1px solid rgba(255, 255, 255, 0.16)',
            background: 'var(--sf-accent)',
            color: 'var(--sf-accent-ink)',
            fontSize: 13.5,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer',
            boxShadow: '0 10px 28px rgba(0, 0, 0, 0.45)',
            transition: 'transform 0.15s, background 0.15s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.background = '#f0a3ba'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.background = 'var(--sf-accent)'
          }}
        >
          <MessageCircle size={17} />
          <span>Help</span>
        </button>
      )}

      {/* Slide-up 400px Support Drawer */}
      {open && (
        <div
          style={{
            position: 'fixed',
            right: 20,
            bottom: 20,
            width: 'min(400px, calc(100vw - 32px))',
            height: 470,
            zIndex: 260,
            background: 'var(--sf-panel)',
            border: '1px solid var(--sf-line)',
            borderRadius: 14,
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '14px 16px',
              background: '#1c1822',
              borderBottom: '1px solid var(--sf-line-faint)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Gacho Support</div>
              <div style={{ fontSize: 11.5, color: 'var(--sf-green)' }}>● Online · ~1 h typical reply</div>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              aria-label="Close support chat"
              style={{
                width: 28,
                height: 28,
                borderRadius: 7,
                background: 'rgba(255,255,255,0.06)',
                border: 'none',
                color: 'var(--sf-text-2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={15} />
            </button>
          </div>

          <div style={{ flex: 1, padding: 14, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '82%',
                  padding: '9px 12px',
                  borderRadius: m.from === 'user' ? '11px 11px 3px 11px' : '11px 11px 11px 3px',
                  background: m.from === 'user' ? 'var(--sf-accent)' : 'var(--sf-lavender-surface)',
                  color: m.from === 'user' ? 'var(--sf-accent-ink)' : '#fff',
                  fontSize: 12.5,
                  fontWeight: m.from === 'user' ? 600 : 500,
                  lineHeight: 1.45,
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={sendMessage}
            style={{
              padding: 10,
              borderTop: '1px solid var(--sf-line-faint)',
              display: 'flex',
              gap: 8,
              background: '#131117',
            }}
          >
            <input
              value={draft}
              onChange={e => setDraft(e.target.value)}
              placeholder="Ask a question..."
              style={{
                flex: 1,
                height: 38,
                paddingInline: 12,
                borderRadius: 8,
                background: 'var(--sf-surface-2)',
                border: '1px solid var(--sf-line)',
                color: '#fff',
                fontSize: 13,
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                border: 'none',
                background: 'var(--sf-accent)',
                color: 'var(--sf-accent-ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  )
}

export function PromoPill() {
  const [dismissed, setDismissed] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  if (dismissed) return null

  return (
    <>
      <div
        style={{
          position: 'fixed',
          left: 16,
          bottom: 20,
          zIndex: 220,
          height: 40,
          padding: '0 6px 0 14px',
          borderRadius: 999,
          background: 'var(--sf-accent)',
          color: 'var(--sf-accent-ink)',
          fontSize: 13,
          fontWeight: 700,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          boxShadow: '0 10px 26px rgba(0, 0, 0, 0.45)',
        }}
      >
        <button
          onClick={() => setModalOpen(true)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'inherit',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Sparkles size={13} />
          <span>Get 10% off</span>
        </button>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss offer"
          style={{
            width: 26,
            height: 26,
            borderRadius: '50%',
            background: 'rgba(26, 14, 19, 0.14)',
            border: 'none',
            color: 'var(--sf-accent-ink)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={13} />
        </button>
      </div>

      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 320,
            background: 'rgba(0, 0, 0, 0.68)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: 'min(420px, 100%)',
              background: 'var(--sf-panel)',
              border: '1px solid var(--sf-line)',
              borderRadius: 14,
              padding: 26,
              position: 'relative',
              textAlign: 'center',
            }}
          >
            <button
              onClick={() => setModalOpen(false)}
              style={{
                position: 'absolute',
                right: 12,
                top: 12,
                width: 28,
                height: 28,
                borderRadius: 7,
                background: 'var(--sf-surface-2)',
                border: 'none',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={14} />
            </button>
            <div className="sf-wide" style={{ fontSize: 24, color: '#fff', marginBottom: 8 }}>
              Get <span style={{ color: 'var(--sf-accent)' }}>10% off</span> your first order
            </div>
            <p style={{ fontSize: 13, color: 'var(--sf-text-3)', marginBottom: 18 }}>
              Use code <strong style={{ color: '#fff' }}>NEWYEAR</strong> at checkout for up to 20% off during our New Year sale.
            </p>
            <button
              onClick={() => {
                navigator.clipboard?.writeText('NEWYEAR').catch(() => {})
                setCopied(true)
                setTimeout(() => setCopied(false), 1600)
              }}
              style={{
                width: '100%',
                height: 44,
                borderRadius: 9,
                border: 'none',
                background: 'var(--sf-accent)',
                color: 'var(--sf-accent-ink)',
                fontSize: 14,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                cursor: 'pointer',
              }}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? 'Code NEWYEAR copied!' : 'Copy code NEWYEAR'}</span>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
