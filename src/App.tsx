import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import FeaturedProducts from './components/FeaturedProducts'
import Partners from './components/Partners'
import GamesCatalog from './components/GamesCatalog'
import FreeTier from './components/FreeTier'
import HowItWorks from './components/HowItWorks'
import DiscordSection from './components/DiscordSection'
import FAQ from './components/FAQ'
import PaymentMethods from './components/PaymentMethods'
import Footer from './components/Footer'
import { SupportLauncher, PromoPill } from './components/SupportDrawer'
import AuthModal from './components/modals/AuthModal'
import CartModal from './components/modals/CartModal'
import ProductModal from './components/modals/ProductModal'
import AccountModal from './components/modals/AccountModal'
import type { Product } from './store/products'
import { useAuth } from './store/auth'

export default function App() {
  const [announceOpen, setAnnounceOpen] = useState(true)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [supportOpen, setSupportOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [cursor, setCursor] = useState({ x: -500, y: -500 })
  const { isLoggedIn } = useAuth()

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  function handleToggleSidebar() {
    if (window.innerWidth <= 1100) {
      setMobileSidebarOpen(v => !v)
    } else {
      setSidebarCollapsed(v => !v)
    }
  }

  function openAuth() { setAuthOpen(true) }
  function openCart() { setCartOpen(true) }
  function openAccount() { if (isLoggedIn) setAccountOpen(true); else setAuthOpen(true) }
  function openProduct(p: Product) { setActiveProduct(p) }

  const topOffset = announceOpen ? 'var(--sf-topbar-h)' : 'var(--sf-nav-h)'

  return (
    <div
      data-storefront=""
      style={
        {
          minHeight: '100vh',
          background: 'var(--sf-bg)',
          position: 'relative',
          '--sf-topbar-h': announceOpen ? 'calc(var(--sf-announce-h) + var(--sf-nav-h))' : 'var(--sf-nav-h)',
        } as React.CSSProperties
      }
    >
      {/* Global Interactive Dot-Matrix Background */}
      <div className="sf-dots">
        <div className="sf-dots__base" />
        <div
          className="sf-dots__window"
          style={{ left: cursor.x, top: cursor.y }}
        />
      </div>

      {/* Fixed Topbar + Announcement Bar */}
      <Nav
        announceOpen={announceOpen}
        onAnnounceDismiss={() => setAnnounceOpen(false)}
        onToggleSidebar={handleToggleSidebar}
        onAuthOpen={openAuth}
        onCartOpen={openCart}
        onAccountOpen={openAccount}
      />

      {/* Shell: Sticky Left Sidebar + Main Content */}
      <div
        style={{
          display: 'flex',
          paddingTop: topOffset,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Sidebar
          collapsed={sidebarCollapsed}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onOpenSupport={() => setSupportOpen(true)}
        />

        <div style={{ flex: 1, minWidth: 0 }}>
          <main>
            <Hero onProductOpen={openProduct} />
            <FeaturedProducts onProductOpen={openProduct} onCartOpen={openCart} />
            <Partners />
            <GamesCatalog onProductOpen={openProduct} />
            <FreeTier onStartTasks={openAuth} />
            <HowItWorks onProductOpen={openProduct} />
            <DiscordSection />
            <FAQ onOpenSupport={() => setSupportOpen(true)} />
            <PaymentMethods onOpenSupport={() => setSupportOpen(true)} />
          </main>
          <Footer onOpenSupport={() => setSupportOpen(true)} onAuthOpen={openAccount} />
        </div>
      </div>

      {/* Floating Overlays */}
      <PromoPill />
      <SupportLauncher open={supportOpen} onOpenChange={setSupportOpen} />

      {/* Existing Storefront Modals */}
      {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}
      {cartOpen && <CartModal onClose={() => setCartOpen(false)} />}
      {accountOpen && <AccountModal onClose={() => setAccountOpen(false)} />}
      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onCartOpen={() => { setActiveProduct(null); setCartOpen(true) }}
        />
      )}
    </div>
  )
}
