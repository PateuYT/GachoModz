export default function DiscordSection() {
  const perks = [
    { word: 'UPDATES', sub: 'When a product changes status.', opacity: 0.95 },
    { word: 'GIVEAWAYS', sub: 'For members of the server.', opacity: 0.65 },
    { word: 'EVENTS', sub: 'Announced with date and time.', opacity: 0.55 },
    { word: 'NEWS', sub: 'New products and sales.', opacity: 0.45 },
  ]

  return (
    <section id="discord" style={{ padding: '10px 0 46px' }}>
      <div className="sf-container">
        <div
          className="sf-dc-card"
          style={{
            position: 'relative',
            borderRadius: 12,
            background: '#100a0d',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            overflow: 'hidden',
            minHeight: 310,
            padding: '38px 40px',
            display: 'grid',
            gridTemplateColumns: '1fr 1.25fr',
            alignItems: 'center',
            gap: 28,
          }}
        >
          {/* Ambient pink & blurple glows */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `
                radial-gradient(ellipse 55% 80% at 88% 45%, rgba(214, 58, 108, 0.35) 0%, transparent 70%),
                radial-gradient(ellipse 45% 60% at 15% 85%, rgba(88, 101, 242, 0.14) 0%, transparent 70%)
              `,
              pointerEvents: 'none',
            }}
          />

          {/* Spotlight Lamp Cone */}
          <div
            style={{
              position: 'absolute',
              left: '26%',
              top: '-25%',
              width: '48%',
              height: '150%',
              background: 'conic-gradient(from 155deg at 30% 10%, rgba(255, 214, 228, 0.22), rgba(226, 141, 166, 0.06) 26deg, transparent 46deg)',
              mixBlendMode: 'screen',
              pointerEvents: 'none',
            }}
          />

          {/* Left Column */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <h2
              className="sf-wide"
              style={{
                fontSize: 'clamp(34px, 4.4vw, 50px)',
                lineHeight: 1.02,
                letterSpacing: '-0.012em',
                color: '#ffffff',
                marginBottom: 24,
              }}
            >
              Join the
              <br />
              Gacho
              <br />
              <span style={{ color: 'var(--sf-accent)' }}>Discord</span>
            </h2>

            <a
              href="#"
              style={{
                height: 48,
                paddingInline: 22,
                borderRadius: 8,
                background: '#5865f2',
                color: '#ffffff',
                fontSize: 14,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                boxShadow: '0 8px 26px rgba(88, 101, 242, 0.35)',
                transition: 'background 0.15s, transform 0.15s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#4954d6'
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#5865f2'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <svg width="18" height="14" viewBox="0 0 17 13" fill="currentColor">
                <path d="M14.4 1.1A13.9 13.9 0 0 0 10.8 0c-.2.3-.3.6-.4.9a12.9 12.9 0 0 0-3.9 0A8.4 8.4 0 0 0 6 0 13.9 13.9 0 0 0 2.5 1.1 14.7 14.7 0 0 0 0 10.6a14 14 0 0 0 4.3 2.2 10.4 10.4 0 0 0 .9-1.5 9.1 9.1 0 0 1-1.4-.7l.3-.3a10 10 0 0 0 8.7 0l.4.3a9 9 0 0 1-1.5.7 10 10 0 0 0 .9 1.5 13.9 13.9 0 0 0 4.3-2.2 14.7 14.7 0 0 0-2.5-9.5ZM5.7 8.7c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Zm5.6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z" />
              </svg>
              <span>Join the Discord</span>
            </a>
          </div>

          {/* Right Column: Stacked Spotlight Words */}
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {perks.map(p => (
              <div key={p.word} style={{ opacity: p.opacity }}>
                <div
                  className="sf-wide"
                  style={{
                    fontSize: 'clamp(28px, 4vw, 46px)',
                    lineHeight: 0.94,
                    color: p.opacity > 0.8 ? '#ffffff' : 'rgba(226, 141, 166, 0.72)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {p.word}
                </div>
                <div style={{ fontSize: 12, color: 'var(--sf-text-3)', marginTop: 2, marginBottom: 4 }}>
                  {p.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .sf-dc-card {
            grid-template-columns: 1fr !important;
            padding: 28px 24px !important;
          }
        }
      `}</style>
    </section>
  )
}
