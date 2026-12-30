import { Gamepad2 } from 'lucide-react'
import { CATALOG_GAMES } from '../store/games'
import { PRODUCTS, type Product } from '../store/products'

interface Props {
  onProductOpen: (p: Product) => void
}

export default function GamesCatalog({ onProductOpen }: Props) {
  function openGame(gameName: string) {
    const match =
      PRODUCTS.find(p => p.game.toLowerCase() === gameName.toLowerCase()) ||
      PRODUCTS[0]
    onProductOpen(match)
  }

  return (
    <section id="games" style={{ paddingBottom: 46 }}>
      <div className="sf-pink-divider" style={{ marginBottom: 28 }} />

      <div className="sf-container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <Gamepad2 size={18} color="var(--sf-accent)" />
          <h2 className="sf-wide" style={{ fontSize: 18, lineHeight: '28px', color: '#fff' }}>
            Games <span style={{ color: 'var(--sf-accent)' }}>Catalog</span>
          </h2>
        </div>

        {/* 5-Column Grid */}
        <div className="sf-games-grid">
          {CATALOG_GAMES.map(g => (
            <button
              key={g.id}
              onClick={() => openGame(g.name)}
              className="sf-gtile"
              style={{ '--tile-accent': g.accent } as React.CSSProperties}
            >
              {/* Top 460:215 Cover Area */}
              <div className="sf-gtile__cover">
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: `radial-gradient(circle at 80% 35%, ${g.accent}aa 0%, #18131a 78%)`,
                  }}
                />
                {g.image && (
                  <img
                    src={g.image}
                    alt={g.name}
                    className="sf-gtile__img"
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: 0,
                      bottom: 0,
                      width: '60%',
                      height: '100%',
                      objectFit: 'cover',
                      maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.55) 45%, black 100%)',
                      WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.55) 45%, black 100%)',
                    }}
                  />
                )}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    padding: '12px 13px',
                    textAlign: 'left',
                    maxWidth: '68%',
                  }}
                >
                  <div
                    className="sf-wide"
                    style={{
                      fontSize: 14.5,
                      lineHeight: '17px',
                      color: '#fff',
                      textTransform: 'uppercase',
                      textShadow: '0 2px 10px rgba(0,0,0,0.7)',
                    }}
                  >
                    {g.name}
                  </div>
                </div>
              </div>

              {/* Bottom Metadata Bar */}
              <div className="sf-gtile__meta">
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
                  <span style={{ fontSize: 11.5, color: 'var(--sf-muted)' }}>From</span>
                  <span style={{ fontSize: 15, fontWeight: 800, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>
                    {g.from}
                  </span>
                </div>
                {g.products > 1 && (
                  <span style={{ fontSize: 11.5, color: 'var(--sf-muted)', fontWeight: 500 }}>
                    {g.products} products
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .sf-games-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 14px 12px;
        }
        .sf-gtile {
          display: flex;
          flex-direction: column;
          border-radius: 10px;
          background: var(--sf-tile);
          border: none;
          padding: 0;
          overflow: hidden;
          cursor: pointer;
          position: relative;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
          transition: box-shadow 0.2s ease, transform 0.2s ease;
        }
        .sf-gtile:hover {
          box-shadow: inset 0 0 0 1px rgba(255, 160, 190, 0.85), 0 12px 28px rgba(0, 0, 0, 0.4);
          transform: translateY(-2px);
        }
        .sf-gtile__cover {
          position: relative;
          width: 100%;
          aspect-ratio: 460 / 215;
          overflow: hidden;
          display: flex;
          align-items: flex-start;
        }
        .sf-gtile__img {
          transition: transform 0.35s ease;
        }
        .sf-gtile:hover .sf-gtile__img {
          transform: scale(1.06);
        }
        .sf-gtile__meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 12px;
          background: #141016;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          background-image: radial-gradient(circle at 95% 100%, rgba(226, 141, 166, 0.14), transparent 55%);
        }
        @media (max-width: 1020px) {
          .sf-games-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (max-width: 640px) {
          .sf-games-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </section>
  )
}
