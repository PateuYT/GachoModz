import { ArrowRight, Users } from 'lucide-react'

interface Props {
  onStartTasks: () => void
}

export default function FreeTier({ onStartTasks }: Props) {
  return (
    <section id="free" style={{ padding: '10px 0 46px' }}>
      <div className="sf-container">
        <div
          style={{
            borderRadius: 14,
            overflow: 'hidden',
            border: '1px solid rgba(226, 141, 166, 0.28)',
            background: '#160c13',
            boxShadow: '0 22px 48px rgba(0, 0, 0, 0.45)',
          }}
        >
          {/* Upper Festive Scene */}
          <div
            style={{
              position: 'relative',
              height: 196,
              background: `
                radial-gradient(ellipse 75% 85% at 50% 45%, rgba(226, 141, 166, 0.28) 0%, rgba(35, 13, 25, 0.96) 72%),
                linear-gradient(180deg, #1b0a12 0%, #311222 100%)
              `,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {/* Subtle mountain silhouettes */}
            <svg
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.28, pointerEvents: 'none' }}
            >
              <polygon points="0,180 180,60 360,180" fill="#521d36" />
              <polygon points="240,180 480,30 740,180" fill="#3f1529" />
              <polygon points="620,180 900,45 1200,180" fill="#521d36" />
            </svg>

            {/* Giant 3D-extruded FREE CHEATS lettering */}
            <div
              className="sf-wide"
              style={{
                position: 'relative',
                zIndex: 2,
                fontSize: 'clamp(40px, 7vw, 88px)',
                lineHeight: 0.95,
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
                background: 'linear-gradient(180deg, #ffffff 0%, #f9c6d5 38%, #e28da6 72%, #b04b6f 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 6px 0 #4d192f) drop-shadow(0 16px 28px rgba(0,0,0,0.6))',
                userSelect: 'none',
                textAlign: 'center',
                paddingInline: 16,
              }}
            >
              FREE CHEATS
            </div>

            {/* Wavy pink snowdrift along bottom */}
            <svg
              viewBox="0 0 1200 44"
              preserveAspectRatio="none"
              style={{ position: 'absolute', left: 0, right: 0, bottom: -1, width: '100%', height: 30, zIndex: 3, pointerEvents: 'none' }}
            >
              <path
                d="M0,24 C180,42 360,8 560,24 C760,40 960,6 1200,22 L1200,44 L0,44 Z"
                fill="#f6d3dd"
              />
            </svg>
          </div>

          {/* Bottom 3-Column Action Strip */}
          <div className="sf-free-bar">
            <p style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--sf-text-2)', lineHeight: 1.55 }}>
              Gacho for FiveM with basic features, free while your 2 tasks stay done.
            </p>

            {/* 2 Task Steps */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: 'rgba(226, 141, 166, 0.16)',
                    color: 'var(--sf-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="15" height="12" viewBox="0 0 17 13" fill="currentColor">
                    <path d="M14.4 1.1A13.9 13.9 0 0 0 10.8 0c-.2.3-.3.6-.4.9a12.9 12.9 0 0 0-3.9 0A8.4 8.4 0 0 0 6 0 13.9 13.9 0 0 0 2.5 1.1 14.7 14.7 0 0 0 0 10.6a14 14 0 0 0 4.3 2.2 10.4 10.4 0 0 0 .9-1.5 9.1 9.1 0 0 1-1.4-.7l.3-.3a10 10 0 0 0 8.7 0l.4.3a9 9 0 0 1-1.5.7 10 10 0 0 0 .9 1.5 13.9 13.9 0 0 0 4.3-2.2 14.7 14.7 0 0 0-2.5-9.5Z" />
                  </svg>
                </span>
                <div style={{ fontSize: 12.5, lineHeight: 1.3 }}>
                  <div style={{ color: 'var(--sf-text-3)', fontWeight: 500 }}>Link your</div>
                  <div style={{ color: '#fff', fontWeight: 700 }}>Discord</div>
                </div>
              </div>

              <span style={{ color: 'rgba(226, 141, 166, 0.5)', fontSize: 14, letterSpacing: '3px' }}>•••</span>

              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: 'rgba(226, 141, 166, 0.16)',
                    color: 'var(--sf-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Users size={15} />
                </span>
                <div style={{ fontSize: 12.5, lineHeight: 1.3 }}>
                  <div style={{ color: 'var(--sf-text-3)', fontWeight: 500 }}>Invite</div>
                  <div style={{ color: '#fff', fontWeight: 700 }}>5 friends</div>
                </div>
              </div>
            </div>

            <button
              onClick={onStartTasks}
              style={{
                height: 50,
                paddingInline: 24,
                borderRadius: 10,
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
                whiteSpace: 'nowrap',
                transition: 'background 0.18s ease, transform 0.15s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#ffffff'
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--sf-accent)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <span>Start the 2 tasks</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .sf-free-bar {
          background: #1b0a12;
          padding: 18px 24px;
          display: grid;
          grid-template-columns: 1.15fr 1.4fr auto;
          align-items: center;
          gap: 20px;
        }
        @media (max-width: 900px) {
          .sf-free-bar {
            grid-template-columns: 1fr;
            text-align: center;
          }
        }
      `}</style>
    </section>
  )
}
