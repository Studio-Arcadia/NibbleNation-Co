import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { IoAddOutline, IoCallOutline, IoCloseOutline, IoLogoWhatsapp, IoRemoveOutline, IoTrashOutline } from 'react-icons/io5'
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'

import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import useBodyScrollLock from './hooks/useBodyScrollLock.js'
import useFocusTrap from './hooks/useFocusTrap.js'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'

const ROUTE_META = {
  '/': {
    title: 'Nibble Nation | Fresh Juices & Crispy Treats',
    description:
      'Fresh handcrafted juices and crispy treats at the University of Ghana (Pentagon Hostel). Order via WhatsApp for quick campus delivery.',
  },
  '/about': {
    title: 'About | Nibble Nation',
    description: 'Our story — a student-run venture bringing fresh juices and crispy treats to campus.',
  },
  '/menu': {
    title: 'Menu | Nibble Nation',
    description: 'Explore our juices, treats, and specials — crafted fresh and packed with bold flavours.',
  },
  '/contact': {
    title: 'Contact | Nibble Nation',
    description: 'Call, WhatsApp, or send a message to place an order or ask a question.',
  },
}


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
    window.open(`https://wa.me/233247103037?text=${msg}`, '_blank', 'noopener,noreferrer')
  }

  const callNow = () => {
    window.location.href = 'tel:0247103037'
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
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
            initial={{ scale: 0.88, y: 32, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.88, y: 32, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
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
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: 'var(--dark)' }}>
                  Your Order 🛒
                </div>
                {cartCount > 0 && (
                  <div
                    style={{
                      background: 'var(--yellow)',
                      color: '#1A0E00',
                      borderRadius: 999,
                      padding: '6px 10px',
                      fontFamily: "'Syne', sans-serif",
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
                whileHover={{ rotate: 90, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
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
                <div style={{ fontSize: 56 }} aria-hidden="true">
                  🛒
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 18,
                    color: 'var(--dark)',
                  }}
                >
                  Your cart is empty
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
                  Browse the menu and add your favourites!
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
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                >
                  Browse Menu
                </NavLink>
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
                              fontFamily: "'Playfair Display', serif",
                              fontWeight: 700,
                              fontSize: 15,
                              color: 'var(--dark)',
                            }}
                          >
                            {name}
                          </div>
                          <div style={{ marginTop: 4, fontFamily: "'Playfair Display', serif", fontSize: 14, color: 'var(--text-muted)' }}>
                            {item.price > 0 ? `₵${item.price} each` : 'Ask us'}
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <motion.button
                            type="button"
                            onClick={() => onChangeQty(name, -1)}
                            whileTap={{ scale: 0.88 }}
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
                              fontFamily: "'Playfair Display', serif",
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
                            whileTap={{ scale: 0.88 }}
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
                  <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 17, color: 'var(--dark)' }}>
                    Total
                  </div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 26, color: 'var(--orange)' }}>
                    ₵{total}
                  </div>
                </div>

                <motion.button
                  type="button"
                  onClick={orderViaWhatsApp}
                  whileHover={{ scale: 1.03 }}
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
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: '15px',
                    background: 'linear-gradient(135deg, #25D366, #128C7E)',
                    boxShadow: '0 6px 24px rgba(37,211,102,0.3)',
                  }}
                >
                  <IoLogoWhatsapp size={22} />
                  Order via WhatsApp
                </motion.button>

                <motion.button
                  type="button"
                  onClick={callNow}
                  whileHover={{ scale: 1.02 }}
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
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                >
                  <IoCallOutline size={18} />
                  Call 0247103037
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
                    fontFamily: "'Syne', sans-serif",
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
                  whileHover={{ scale: 1.02 }}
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
                    fontFamily: "'Syne', sans-serif",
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

  return (
    <AnimatePresence>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15, ease: 'easeInOut' }}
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
    document.getElementById('main-content')?.focus?.({ preventScroll: true })
  }, [location.pathname])

  return null
}

function RouteMeta() {
  const location = useLocation()

  useEffect(() => {
    const meta = ROUTE_META[location.pathname] ?? ROUTE_META['/']
    if (meta?.title) document.title = meta.title

    const desc = document.querySelector('meta[name="description"]')
    if (desc && meta?.description) desc.setAttribute('content', meta.description)
  }, [location.pathname])

  return null
}

export default function App() {
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)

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
    <HashRouter>
      <ScrollToTop />
      <RouteMeta />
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
    </HashRouter>
  )
}
