import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { IoAddOutline, IoBagHandleOutline, IoCallOutline, IoCloseOutline, IoLogoWhatsapp, IoRemoveOutline, IoTrashOutline } from 'react-icons/io5'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'

import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import Seo from './components/Seo.jsx'
import useBodyScrollLock from './hooks/useBodyScrollLock.js'
import useFocusTrap from './hooks/useFocusTrap.js'
import useReveal from './hooks/useReveal.js'
import { SITE } from './content/site.js'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'


const CART_KEY = 'nibble-nation-cart'

function CartModal({ open, onClose, cart, total, onChangeQty, onClearCart }) {
  const modalRef = useRef(null)
  useBodyScrollLock(open)
  useFocusTrap(open, modalRef, { onEscape: onClose })

  const cartCount = Object.values(cart).reduce((sum, i) => sum + i.qty, 0)
  const entries = Object.entries(cart)

  const orderViaWhatsApp = () => {
    const items = Object.entries(cart)
      .map(([k, v]) => `• ${k} x${v.qty} — ₵${v.price * v.qty}`)
      .join('\n')
    const msg = encodeURIComponent(
      `Hi Nibble Nation! 🧡\n\nI'd like to order:\n${items}\n\nTotal: ₵${total}\n\nPlease confirm. Thank you!`,
    )
    window.open(`${SITE.whatsapp}?text=${msg}`, '_blank', 'noopener,noreferrer')
  }

  const callNow = () => {
    window.location.href = 'tel:0247103037'
  }

  const startWhatsApp = () => {
    const message = encodeURIComponent("Hi Nibble Nation! I'd like to place an order.")
    window.open(`${SITE.whatsapp}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(26,14,0,0.75)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <motion.div
            initial={{ scale: 0.96, y: 8, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 8, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Your order"
            tabIndex={-1}
            ref={modalRef}
            style={{
              background: 'var(--cream)',
              borderRadius: 28,
              padding: 36,
              width: '100%',
              maxWidth: 480,
              maxHeight: '85vh',
              overflowY: 'auto',
              border: '1px solid var(--border)',
              boxShadow: '0 30px 90px rgba(0,0,0,0.35)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
                marginBottom: 28,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, fontWeight: 700, color: 'var(--dark)' }}>
                  Your order
                </div>
                {cartCount > 0 && (
                  <div
                    style={{
                      background: 'var(--yellow)',
                      color: '#1A0E00',
                      borderRadius: 999,
                      padding: '6px 10px',
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 800,
                      fontSize: 12,
                      lineHeight: 1,
                    }}
                    aria-label={`${cartCount} items`}
                  >
                    {cartCount}
                  </div>
                )}
              </div>

              <motion.button
                type="button"
                onClick={onClose}
                aria-label="Close"
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  border: 'none',
                  cursor: 'pointer',
                  background: 'rgba(26,14,0,0.07)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--dark)',
                }}
              >
                <IoCloseOutline size={22} />
              </motion.button>
            </div>

            {entries.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div aria-hidden="true" style={{ color: 'var(--orange-deep)' }}>
                  <IoBagHandleOutline size={48} />
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: 18,
                    color: 'var(--dark)',
                  }}
                >
                  Nothing in your order yet
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 14,
                    color: 'var(--text-muted)',
                    lineHeight: 1.7,
                  }}
                >
                  Add items from the menu, or just message us on WhatsApp.
                </div>
                <NavLink
                  to="/menu"
                  onClick={onClose}
                  style={{
                    marginTop: 18,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '12px 22px',
                    borderRadius: 999,
                    background: 'var(--orange)',
                    color: 'white',
                    textDecoration: 'none',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                >
                  Browse Menu
                </NavLink>
                <div style={{ marginTop: 10, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <motion.button
                    type="button"
                    onClick={startWhatsApp}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '12px 18px',
                      borderRadius: 999,
                      border: 'none',
                      background: 'var(--dark)',
                      color: 'white',
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: 14,
                      cursor: 'pointer',
                    }}
                  >
                    <IoLogoWhatsapp size={18} />
                    Order on WhatsApp
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={callNow}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '12px 18px',
                      borderRadius: 999,
                      border: '1.5px solid var(--border)',
                      background: 'transparent',
                      color: 'var(--dark)',
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 600,
                      fontSize: 14,
                      cursor: 'pointer',
                    }}
                  >
                    <IoCallOutline size={18} />
                    Call 024 710 3037
                  </motion.button>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <AnimatePresence initial={false}>
                    {entries.map(([name, item]) => (
                      <motion.div
                        layout
                        key={name}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 16 }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 16,
                          padding: '14px 0',
                          borderBottom: '1px solid var(--border)',
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontFamily: "'Bebas Neue', sans-serif",
                              fontWeight: 700,
                              fontSize: 15,
                              color: 'var(--dark)',
                            }}
                          >
                            {name}
                          </div>
                          <div style={{ marginTop: 4, fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, color: 'var(--text-muted)' }}>
                            {item.price > 0 ? `₵${item.price} each` : 'Ask us'}
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <motion.button
                            type="button"
                            onClick={() => onChangeQty(name, -1)}
                            aria-label={`Remove one ${name}`}
                            whileTap={{ scale: 0.97 }}
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '8px',
                              border: '1.5px solid var(--border)',
                              background: 'white',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'var(--text-muted)',
                            }}
                          >
                            <IoRemoveOutline size={16} />
                          </motion.button>
                          <span
                            style={{
                              fontFamily: "'Bebas Neue', sans-serif",
                              fontWeight: 700,
                              fontSize: '16px',
                              minWidth: '28px',
                              textAlign: 'center',
                              color: 'var(--dark)',
                            }}
                          >
                            {item.qty}
                          </span>
                          <motion.button
                            type="button"
                            onClick={() => onChangeQty(name, 1)}
                            aria-label={`Add one ${name}`}
                            whileTap={{ scale: 0.97 }}
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '8px',
                              border: 'none',
                              background: 'var(--orange)',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'white',
                            }}
                          >
                            <IoAddOutline size={16} />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '20px 0 0',
                    borderTop: '2px solid var(--border)',
                    marginTop: 8,
                    alignItems: 'baseline',
                    gap: 16,
                  }}
                >
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontWeight: 700, fontSize: 17, color: 'var(--dark)' }}>
                    Total
                  </div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontWeight: 800, fontSize: 26, color: 'var(--orange)' }}>
                    ₵{total}
                  </div>
                </div>

                <motion.button
                  type="button"
                  onClick={orderViaWhatsApp}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    marginTop: 16,
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: '14px',
                    padding: '16px 24px',
                    color: 'white',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: '15px',
                    background: '#075E54',
                  }}
                >
                  <IoLogoWhatsapp size={22} />
                  Order via WhatsApp
                </motion.button>

                <motion.button
                  type="button"
                  onClick={callNow}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    marginTop: 8,
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    border: '1.5px solid var(--border)',
                    background: 'transparent',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    borderRadius: '14px',
                    padding: '13px 24px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                >
                  <IoCallOutline size={18} />
                  Call 024 710 3037
                </motion.button>

                <NavLink
                  to="/menu"
                  onClick={onClose}
                  style={{
                    marginTop: 12,
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    border: '1.5px solid var(--orange)',
                    background: 'transparent',
                    color: 'var(--orange)',
                    cursor: 'pointer',
                    borderRadius: '14px',
                    padding: '13px 24px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: '14px',
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                  }}
                >
                  <IoAddOutline size={18} />
                  Add More Items
                </NavLink>

                <motion.button
                  type="button"
                  onClick={onClearCart}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    marginTop: 8,
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    border: '1.5px solid rgba(192,57,43,0.25)',
                    background: 'transparent',
                    color: '#C0392B',
                    cursor: 'pointer',
                    borderRadius: '14px',
                    padding: '13px 24px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                >
                  <IoTrashOutline size={18} />
                  Clear Cart
                </motion.button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function AnimatedRoutes({ addToCart, openCart }) {
  const location = useLocation()
  // The first page arrives prerendered and visible; only later navigations cross-fade.
  const firstPath = useRef(location.pathname)
  const navigated = location.pathname !== firstPath.current || firstPath.current === null
  if (navigated) firstPath.current = null

  return (
    <AnimatePresence>
      <motion.div
        key={location.pathname}
        initial={navigated ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        style={{ position: 'relative' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home onOrderClick={openCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu onAddToCart={addToCart} />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function ScrollToTop() {
  const location = useLocation()
  const firstRender = useRef(true)

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'

    const root = document.documentElement
    const previousScrollBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    try {
      window.scrollTo(0, 0)
    } finally {
      root.style.scrollBehavior = previousScrollBehavior
    }
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    document.getElementById('main-content')?.focus?.({ preventScroll: true })
  }, [location.pathname])

  return null
}

export default function App() {
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const cartLoaded = useRef(false)

  useReveal()

  // Keep the order on this device, so a reload or a trip to WhatsApp and back doesn't lose it.
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(CART_KEY) ?? '{}')
      if (saved && typeof saved === 'object' && Object.keys(saved).length > 0) setCart(saved)
    } catch {
      // storage unavailable or corrupt: start empty
    }
    cartLoaded.current = true
  }, [])

  useEffect(() => {
    if (!cartLoaded.current) return
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart))
    } catch {
      // storage full or blocked: the cart still works for this visit
    }
  }, [cart])

  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  const addToCart = useCallback((name, price) => {
    setCart((prev) => ({
      ...prev,
      [name]: prev[name] ? { ...prev[name], qty: prev[name].qty + 1 } : { price, qty: 1 },
    }))
    openCart()
  }, [openCart])

  const changeQty = useCallback((name, delta) => {
    setCart((prev) => {
      const updated = { ...prev }
      if (!updated[name]) return updated
      updated[name] = { ...updated[name], qty: updated[name].qty + delta }
      if (updated[name].qty <= 0) delete updated[name]
      return updated
    })
  }, [])

  const clearCart = useCallback(() => setCart({}), [])

  const { cartTotal, cartCount } = useMemo(() => {
    let total = 0
    let count = 0
    for (const item of Object.values(cart)) {
      total += item.price * item.qty
      count += item.qty
    }
    return { cartTotal: total, cartCount: count }
  }, [cart])

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Seo />
      <a className="nn-skipLink" href="#main-content">
        Skip to content
      </a>
      <Navbar onOrderClick={openCart} cartCount={cartCount} />

      <div id="main-content" tabIndex={-1} style={{ paddingTop: 0 }}>
        <AnimatedRoutes addToCart={addToCart} openCart={openCart} />
      </div>

      <Footer />

      <CartModal
        open={cartOpen}
        onClose={closeCart}
        cart={cart}
        total={cartTotal}
        onChangeQty={changeQty}
        onClearCart={clearCart}
      />
    </MotionConfig>
  )
}
