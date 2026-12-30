import { useState } from 'react'
import { ChevronRight } from 'lucide-react'

interface Props {
  onOpenSupport: () => void
}

const FAQS = [
  {
    q: 'What is Gacho?',
    a: 'Gacho is an online store for PC game software, ready-made accounts, and HWID spoofers. Every product ships with live detection status, instant key delivery after payment, and real human support.',
  },
  {
    q: 'Why should you use Gacho?',
    a: 'We pause sales automatically whenever a product enters Updating or Detected status, deliver license keys immediately on-screen and in your dashboard, and answer support tickets with real staff.',
  },
  {
    q: 'Is Gacho safe?',
    a: 'Every product is tested continuously and displays its live detection status and full history. External loaders avoid modifying game files on disk.',
  },
  {
    q: 'Can I use Gacho to remove bans?',
    a: 'Our HWID Spoofer changes the hardware identifiers that EAC and BattlEye use to flag a banned PC, letting you play again on a fresh account.',
  },
  {
    q: 'How do I buy and receive Gacho cheats?',
    a: 'Pick your game and duration, pay by card, crypto, or wallet, and your license key appears on screen immediately after checkout.',
  },
  {
    q: 'What Windows version is supported?',
    a: 'Windows 10 and Windows 11 (including 24H2 and 25H2) are supported. Each product modal lists exact build compatibility.',
  },
  {
    q: 'Is there any hardware limitation?',
    a: 'No. Gacho supports both Intel and AMD CPUs, any modern GPU, and both laptops and desktops.',
  },
  {
    q: 'Can I get a refund?',
    a: 'Refunds are reviewed case by case under our Refund Policy. Open a support ticket with your order ID and our team will assist you.',
  },
  {
    q: 'How do I get support?',
    a: 'Click the Help button in the bottom-right corner or open a ticket from your dashboard. Typical first response time is under 1 hour.',
  },
]

export default function FAQ({ onOpenSupport }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section id="faq" style={{ padding: '18px 0 56px' }}>
      <div className="sf-container">
        {/* Centered Title */}
        <h2
          className="sf-wide"
          style={{
            fontSize: 'clamp(23px, 3vw, 30px)',
            lineHeight: '38px',
            textAlign: 'center',
            color: '#fff',
            marginBottom: 26,
          }}
        >
          Need help? <span style={{ color: 'var(--sf-accent)' }}>We&apos;re always here!</span>
        </h2>

        {/* Split Container */}
        <div
          className="sf-faq-split"
          style={{
            maxWidth: 1000,
            marginInline: 'auto',
            borderRadius: 11,
            background: 'var(--sf-panel)',
            border: '1px solid var(--sf-line)',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '342px 1fr',
          }}
        >
          {/* Left Support Preview Panel */}
          <div
            style={{
              background: '#16141a',
              padding: '24px 22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderRight: '1px solid var(--sf-line-faint)',
            }}
          >
            <div>
              {/* Wordmark */}
              <div style={{ marginBottom: 22 }}>
                <span className="sf-wide" style={{ fontSize: 19, color: '#fff' }}>gacho</span>
                <span className="sf-wide" style={{ fontSize: 19, color: 'var(--sf-accent)' }}>.dev</span>
              </div>

              {/* Animated Live Chat Preview */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 26 }}>
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '84%',
                    background: 'var(--sf-accent)',
                    color: 'var(--sf-accent-ink)',
                    padding: '9px 12px',
                    borderRadius: '11px 11px 3px 11px',
                    fontSize: 12,
                    fontWeight: 600,
                    lineHeight: 1.4,
                    animation: 'sfChatFloat 5s ease-in-out infinite',
                  }}
                >
                  Hey, does FiveM Gacho work on Windows 11 24H2?
                </div>
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '88%',
                    background: 'var(--sf-lavender-surface)',
                    border: '1px solid rgba(196, 163, 240, 0.2)',
                    color: '#fff',
                    padding: '9px 12px',
                    borderRadius: '11px 11px 11px 3px',
                    fontSize: 12,
                    fontWeight: 500,
                    lineHeight: 1.45,
                  }}
                >
                  Yes! Fully supported on Win 10 &amp; 11 (24H2/25H2). Your key activates immediately.
                </div>
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '72%',
                    background: 'var(--sf-accent)',
                    color: 'var(--sf-accent-ink)',
                    padding: '8px 12px',
                    borderRadius: '11px 11px 3px 11px',
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Awesome, grabbing a Month key now!
                </div>
              </div>
            </div>

            {/* Bottom Title + 2 Stat Boxes */}
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 12 }}>
                Real people. Real answers.
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div
                  style={{
                    background: '#211e27',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 8,
                    padding: '12px 12px',
                  }}
                >
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', lineHeight: 1.1, marginBottom: 4 }}>
                    ~1 h
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--sf-muted)' }}>Typical first answer</div>
                </div>
                <div
                  style={{
                    background: '#211e27',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 8,
                    padding: '12px 12px',
                  }}
                >
                  <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--sf-accent)', lineHeight: 1.1, marginBottom: 4 }}>
                    100%
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--sf-muted)' }}>Human answers</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Accordion Panel */}
          <div
            style={{
              padding: 14,
              background: 'linear-gradient(135deg, rgba(226, 141, 166, 0.14), rgba(196, 163, 240, 0.08))',
            }}
          >
            <div
              style={{
                background: '#211e27',
                borderRadius: 9,
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                height: '100%',
              }}
            >
              {FAQS.map((item, idx) => {
                const isOpen = openIdx === idx
                return (
                  <div
                    key={item.q}
                    style={{
                      background: 'rgba(54, 50, 61, 0.5)',
                      borderRadius: 6,
                      overflow: 'hidden',
                      border: isOpen ? '1px solid rgba(226, 141, 166, 0.35)' : '1px solid transparent',
                      transition: 'border-color 0.2s',
                    }}
                  >
                    <button
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        background: 'transparent',
                        border: 'none',
                        color: '#fff',
                        fontSize: 13.5,
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span>{item.q}</span>
                      <ChevronRight
                        size={15}
                        color="var(--sf-muted)"
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? 'rotate(90deg)' : 'none',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </button>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateRows: isOpen ? '1fr' : '0fr',
                        transition: 'grid-template-rows 0.24s ease',
                      }}
                    >
                      <div style={{ overflow: 'hidden' }}>
                        <p style={{ padding: '0 14px 13px', fontSize: 12.5, color: 'var(--sf-text-3)', lineHeight: 1.6 }}>
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}

              {/* Bottom CTA Bar */}
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: 13, color: 'var(--sf-text-3)', fontWeight: 500 }}>
                  Still stuck? Ask our team.
                </span>
                <button
                  onClick={onOpenSupport}
                  style={{
                    height: 36,
                    paddingInline: 16,
                    borderRadius: 7,
                    border: 'none',
                    background: 'var(--sf-accent)',
                    color: 'var(--sf-accent-ink)',
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#f0a3ba')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'var(--sf-accent)')}
                >
                  Get help
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .sf-faq-split {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
