import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { IoBagHandleOutline, IoCloseOutline } from 'react-icons/io5'
import { NavLink, useLocation } from 'react-router-dom'

import useBodyScrollLock from '../hooks/useBodyScrollLock.js'
import useFocusTrap from '../hooks/useFocusTrap.js'

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 700)
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth <= 700)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return isMobile
}

const navItems = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar({ onOrderClick, cartCount = 0 }) {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobilePanelRef = useRef(null)
  const hamburgerRef = useRef(null)
  const isMobile = useIsMobile()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const closeMobileMenu = useCallback(() => setMobileOpen(false), [])

  useBodyScrollLock(mobileOpen)
  useFocusTrap(mobileOpen, mobilePanelRef, { onEscape: closeMobileMenu })

  useEffect(() => {
    if (!mobileOpen) return

    const onResize = () => {
      if (window.innerWidth > 900) closeMobileMenu()
    }

    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
    }
  }, [closeMobileMenu, mobileOpen])

  const handleOrderClick = () => {
    closeMobileMenu()
    onOrderClick?.()
  }

  return (
    <>
      <header className={`nn-navbar${scrolled ? ' scrolled' : ''}`} style={{ padding: isMobile ? '14px 20px' : undefined }}>
        <div className="nn-nav-inner">
          <NavLink to="/" end className="nn-brand" onClick={() => setMobileOpen(false)} aria-label="Nibble Nation Home">
            <picture>
              <source type="image/avif" srcSet="/logo-72.avif 72w, /logo-144.avif 144w" sizes="72px" />
              <source type="image/webp" srcSet="/logo-72.webp 72w, /logo-144.webp 144w" sizes="72px" />
              <img
                className="nn-brandLogo"
                src="/logo.png"
                alt="Nibble Nation"
                width="72"
                height="72"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
            {!isMobile && (
              <span className="nn-brandName">Nibble Nation</span>
            )}
          </NavLink>

          <nav className="nn-nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nn-link${isActive ? ' active' : ''}`}
              >
                <span className="nn-linkLabel">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="nn-nav-actions">
            {isMobile ? (
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={handleOrderClick}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'var(--orange)',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  position: 'relative',
                  flexShrink: 0,
                }}
              >
                <IoBagHandleOutline size={20} />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{
                      position: 'absolute',
                      top: '-4px',
                      right: '-4px',
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: '#FFD93D',
                      color: '#1A0E00',
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: '9px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '2px solid white',
                    }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>
            ) : (
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleOrderClick}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--orange)',
                  color: 'white',
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: '14px',
                  padding: '0 6px 0 18px',
                  borderRadius: '100px',
                  border: 'none',
                  cursor: 'pointer',
                  height: '44px',
                  position: 'relative',
                }}
              >
                Order Now
                <span
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--orange-deep)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <IoBagHandleOutline size={16} />
                </span>
                <AnimatePresence>
                  {cartCount > 0 ? (
                    <motion.span
                      key="nav-cart-badge"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                      style={{
                        position: 'absolute',
                        top: '-6px',
                        right: '-4px',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: '#FFD93D',
                        color: '#1A0E00',
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 800,
                        fontSize: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid white',
                      }}
                    >
                      {cartCount}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </motion.button>
            )}

            <motion.button
              type="button"
              className="nn-hamburger"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="nn-mobile-menu"
              whileTap={{ scale: 0.96 }}
              ref={hamburgerRef}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span className="nn-hamburgerBars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </motion.button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="nn-mobileBackdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              className="nn-mobilePanel"
              id="nn-mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              tabIndex={-1}
              ref={mobilePanelRef}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="nn-mobileTop">
                <div className="nn-mobileBrand" aria-label="Nibble Nation">
                  <picture>
                    <source type="image/avif" srcSet="/logo-42.avif 42w, /logo-84.avif 84w" sizes="42px" />
                    <source type="image/webp" srcSet="/logo-42.webp 42w, /logo-84.webp 84w" sizes="42px" />
                    <img
                      className="nn-mobileBrandLogo"
                      src="/logo.png"
                      alt=""
                      aria-hidden="true"
                      width="42"
                      height="42"
                      decoding="async"
                      loading="lazy"
                      fetchPriority="low"
                    />
                  </picture>
                  <div className="nn-mobileBrandName">Nibble Nation</div>
                </div>

                <motion.button
                  type="button"
                  className="nn-mobileClose"
                  aria-label="Close menu"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setMobileOpen(false)}
                >
                  <IoCloseOutline size={22} />
                </motion.button>
              </div>

              <nav className="nn-mobileNav" aria-label="Mobile navigation">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.22, delay: 0.04 * index, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) => `nn-mobileLink${isActive ? ' active' : ''}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleOrderClick}
                style={{
                  width: '100%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  background: 'var(--orange)',
                  color: 'white',
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: '15px',
                  padding: '0 8px 0 20px',
                  borderRadius: '100px',
                  border: 'none',
                  cursor: 'pointer',
                  height: '52px',
                }}
              >
                <span>Order Now</span>
                <span
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'var(--orange-deep)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    flexShrink: 0,
                  }}
                >
                  <IoBagHandleOutline size={18} />
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
