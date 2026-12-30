import { ArrowRight, Globe, ShoppingBag, Gamepad2, LifeBuoy, User, Building2 } from 'lucide-react'

interface Props {
  onOpenSupport: () => void
  onAuthOpen: () => void
}

const COLUMNS = [
  {
    title: 'Shop',
    icon: <ShoppingBag size={14} color="var(--sf-accent)" />,
    links: [
      { label: 'All Products', href: '#products' },
      { label: 'Accounts', href: '#games' },
      { label: 'FiveM accounts', href: '#games' },
      { label: 'HWID Spoofers', href: '#faq' },
      { label: 'Updates', href: '#status' },
      { label: 'Free Cheats', href: '#free' },
    ],
  },
  {
    title: 'Popular games',
    icon: <Gamepad2 size={14} color="var(--sf-accent)" />,
    links: [
      { label: 'FiveM', href: '#games' },
      { label: 'Valorant', href: '#games' },
      { label: 'ARK', href: '#games' },
      { label: 'CS2', href: '#games' },
    ],
  },
  {
    title: 'Support',
    icon: <LifeBuoy size={14} color="var(--sf-accent)" />,
    links: [
      { label: 'Support tickets', href: '#faq' },
      { label: 'Product Status', href: '#status' },
      { label: 'Changelog', href: '#status' },
      { label: 'Guides', href: '#how-it-works' },
      { label: 'Contact', href: '#faq' },
    ],
  },
  {
    title: 'Account',
    icon: <User size={14} color="var(--sf-accent)" />,
    links: [
      { label: 'My Dashboard', href: '#account' },
      { label: 'Sign in', href: '#signin' },
    ],
  },
  {
    title: 'Company',
    icon: <Building2 size={14} color="var(--sf-accent)" />,
    links: [
      { label: 'About', href: '#faq' },
      { label: 'Blog', href: '#partners' },
      { label: 'Careers', href: '#discord' },
      { label: 'Resellers', href: '#discord' },
    ],
  },
]

export default function Footer({ onOpenSupport, onAuthOpen }: Props) {
  return (
    <footer
      style={{
        background: 'var(--sf-footer)',
        paddingTop: 52,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="sf-container">
        {/* Top Row: Lead CTA + 5 Link Columns */}
        <div className="sf-footer-top">
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#fff', lineHeight: 1.3, marginBottom: 10 }}>
              Not sure what to get?
              <br />
              Ask an expert.
            </h3>
            <p style={{ fontSize: 13, color: 'var(--sf-muted)', lineHeight: 1.6, marginBottom: 18, maxWidth: 260 }}>
              Real staff who know the products answer you right here on the site.
            </p>
            <button
              onClick={onOpenSupport}
              style={{
                height: 44,
                paddingInline: 18,
                borderRadius: 8,
                border: 'none',
                background: 'var(--sf-accent)',
                color: 'var(--sf-accent-ink)',
                fontSize: 13.5,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                cursor: 'pointer',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#f0a3ba')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--sf-accent)')}
            >
              <span>Get help</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="sf-footer-cols">
            {COLUMNS.map(col => (
              <div key={col.title}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 14 }}>
                  {col.icon}
                  <span>{col.title}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {col.links.map(link => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={e => {
                        if (link.href === '#signin' || link.href === '#account') {
                          e.preventDefault()
                          onAuthOpen()
                        }
                      }}
                      className="sf-footer-link"
                    >
                      <span className="sf-footer-link__arrow">→</span>
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal & Meta Row */}
        <div
          style={{
            borderTop: '1px solid var(--sf-line-faint)',
            marginTop: 42,
            paddingTop: 22,
            paddingBottom: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <span className="sf-wide" style={{ fontSize: 17, color: '#fff' }}>gacho</span>
              <span className="sf-wide" style={{ fontSize: 17, color: 'var(--sf-accent)' }}>.dev</span>
            </div>

            <div
              style={{
                height: 32,
                paddingInline: 10,
                borderRadius: 7,
                background: 'var(--sf-surface-2)',
                border: '1px solid var(--sf-line)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 12,
                color: 'var(--sf-text-2)',
              }}
            >
              <Globe size={13} color="var(--sf-muted)" />
              <span>English</span>
              <span style={{ color: 'var(--sf-line)' }}>|</span>
              <span>USD</span>
            </div>

            <span style={{ fontSize: 12, color: 'var(--sf-muted)' }}>
              © {new Date().getFullYear()} Gacho. All rights reserved.
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap', fontSize: 12.5, color: 'var(--sf-text-3)' }}>
            <a href="#faq">Terms of Service</a>
            <a href="#faq">Refund Policy</a>
            <a href="#faq">Risk Disclosure</a>
          </div>
        </div>

        {/* Disclaimer */}
        <p style={{ fontSize: 11.5, color: 'var(--sf-muted-2)', lineHeight: 1.6, maxWidth: 820, paddingBottom: 28 }}>
          Gacho is an independent online store for PC game software, ready-made game accounts, and HWID spoofers. It is not affiliated with, endorsed by, or sponsored by any game publisher or developer. All product and game names are trademarks of their respective owners, used for identification and compatibility purposes only.
        </p>
      </div>

      {/* Festive Snowy GACHO Bottom Scene */}
      <div
        style={{
          position: 'relative',
          height: 110,
          background: 'linear-gradient(180deg, rgba(17,15,20,0) 0%, #1c101b 55%, #2a1424 100%)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          overflow: 'hidden',
          maskImage: 'linear-gradient(180deg, transparent 0%, black 35%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 35%)',
        }}
      >
        <div
          className="sf-wide"
          style={{
            fontSize: 'clamp(56px, 11vw, 140px)',
            lineHeight: 0.78,
            letterSpacing: '0.04em',
            color: 'rgba(226, 141, 166, 0.12)',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          GACHO
        </div>
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          style={{ position: 'absolute', left: 0, right: 0, bottom: -1, width: '100%', height: 26, pointerEvents: 'none' }}
        >
          <path
            d="M0,26 C200,8 420,40 680,22 C940,4 1180,38 1440,18 L1440,48 L0,48 Z"
            fill="rgba(246, 211, 221, 0.16)"
          />
        </svg>
      </div>

      <style>{`
        .sf-footer-top {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 44px;
        }
        .sf-footer-cols {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 20px;
        }
        .sf-footer-link {
          display: inline-flex;
          align-items: center;
          font-size: 13px;
          color: var(--sf-text-3);
          transition: color 0.15s ease;
          position: relative;
        }
        .sf-footer-link__arrow {
          color: var(--sf-accent);
          opacity: 0;
          width: 0;
          overflow: hidden;
          transition: width 0.16s ease, opacity 0.16s ease;
        }
        .sf-footer-link:hover {
          color: #ffffff;
        }
        .sf-footer-link:hover .sf-footer-link__arrow {
          opacity: 1;
          width: 17px;
        }
        @media (max-width: 1020px) {
          .sf-footer-top {
            grid-template-columns: 1fr;
          }
          .sf-footer-cols {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </footer>
  )
}
