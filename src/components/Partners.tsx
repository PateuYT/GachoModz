import { useState } from 'react'
import { Users } from 'lucide-react'

const PARTNERS = [
  { name: 'TabzWare', subs: '94.2K subscribers', initials: 'TW', accent: '#a83a5c', bg: 'linear-gradient(135deg, #2b1824 0%, #151118 100%)' },
  { name: 'Mercys', subs: '155K subscribers', initials: 'MC', accent: '#7c5cbf', bg: 'linear-gradient(135deg, #221933 0%, #151118 100%)' },
  { name: 'Redz', subs: '42.1K subscribers', initials: 'RZ', accent: '#b8643a', bg: 'linear-gradient(135deg, #2e1d18 0%, #151118 100%)' },
  { name: 'Luciano', subs: '30.8K subscribers', initials: 'LC', accent: '#2c7a7b', bg: 'linear-gradient(135deg, #16292c 0%, #151118 100%)' },
  { name: 'Zoom', subs: '61.8K subscribers', initials: 'ZM', accent: '#a83a5c', bg: 'linear-gradient(135deg, #2a1724 0%, #151118 100%)' },
]

export default function Partners() {
  const [active, setActive] = useState(0)

  return (
    <section id="partners" style={{ padding: '18px 0 46px' }}>
      <div className="sf-container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <Users size={18} color="var(--sf-accent)" />
          <h2 className="sf-wide" style={{ fontSize: 18, lineHeight: '28px', color: '#fff' }}>
            Our <span style={{ color: 'var(--sf-accent)' }}>Partners</span>
          </h2>
        </div>

        {/* 5-card Horizontal Interactive Accordion */}
        <div className="sf-partners-row">
          {PARTNERS.map((p, idx) => {
            const isActive = idx === active
            return (
              <div
                key={p.name}
                onMouseEnter={() => setActive(idx)}
                onClick={() => setActive(idx)}
                style={{
                  flex: isActive ? 2.15 : 1,
                  height: 150,
                  borderRadius: 8,
                  background: p.bg,
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  padding: '18px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: isActive ? 'space-between' : 'center',
                  boxShadow: isActive
                    ? 'inset 0 0 0 1px rgba(226, 141, 166, 0.55), 0 12px 30px rgba(0,0,0,0.35)'
                    : 'inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
                  transition: 'flex 0.45s cubic-bezier(0.3, 0.7, 0.2, 1), box-shadow 0.25s ease',
                }}
              >
                {/* Radial glow */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: `radial-gradient(circle at 78% 40%, ${p.accent}55 0%, transparent 65%)`,
                    pointerEvents: 'none',
                  }}
                />

                {/* Left Text (visible when expanded) */}
                {isActive && (
                  <div style={{ position: 'relative', zIndex: 2, minWidth: 0 }}>
                    <div style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--sf-text-3)', marginBottom: 4 }}>
                      Official Partner
                    </div>
                    <div style={{ fontSize: 21, fontWeight: 800, color: '#fff', lineHeight: 1.15, marginBottom: 10 }}>
                      {p.name}
                    </div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: 'var(--sf-text-2)' }}>
                      <span
                        style={{
                          width: 18,
                          height: 13,
                          borderRadius: 3,
                          background: '#ff0033',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 8,
                          color: '#fff',
                        }}
                      >
                        ▶
                      </span>
                      <span>{p.subs}</span>
                    </div>
                  </div>
                )}

                {/* Creator Avatar Cutout */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    width: isActive ? 104 : 84,
                    height: isActive ? 104 : 84,
                    borderRadius: '50%',
                    background: `radial-gradient(circle at 35% 30%, ${p.accent}cc, #1a1620 80%)`,
                    border: '2px solid rgba(255,255,255,0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: isActive ? 26 : 22,
                    fontWeight: 800,
                    color: '#fff',
                    boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
                    transition: 'width 0.35s ease, height 0.35s ease',
                  }}
                >
                  {p.initials}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        .sf-partners-row {
          display: flex;
          gap: 14px;
        }
        @media (max-width: 860px) {
          .sf-partners-row {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  )
}
