import { motion } from 'framer-motion'
import { IoCallOutline, IoLogoInstagram, IoLogoSnapchat } from 'react-icons/io5'
import { NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/menu', label: 'Menu' },
  { to: '/contact', label: 'Contact' },
]

const menuLinks = ['Pine Fusion', 'Mango Ecstasy', 'Pine Mist', 'Floral Elixir', 'Spring Rolls', 'Samosa']

export default function Footer() {
  const openSnapchat = () => window.open('https://snapchat.com/add/ella.xion', '_blank', 'noopener,noreferrer')
  const openInstagram = () => window.open('https://instagram.com', '_blank', 'noopener,noreferrer')
  const callPhone = () => {
    window.location.href = 'tel:0502780785'
  }

  return (
    <footer className="nn-footer">
      <div className="nn-footer-container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="nn-footer-grid">
            <div className="nn-footer-brand">
              <NavLink to="/" end className="nn-footer-logo">
                <picture>
                  <source type="image/avif" srcSet="/logo-72.avif 72w, /logo-144.avif 144w" sizes="72px" />
                  <source type="image/webp" srcSet="/logo-72.webp 72w, /logo-144.webp 144w" sizes="72px" />
                  <img
                    className="nn-footerBrandLogo"
                    src="/logo.png"
                    alt="Nibble Nation"
                    draggable={false}
                    width="72"
                    height="72"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                </picture>
                <span className="nn-footerBrandName">Nibble Nation</span>
              </NavLink>

              <p className="nn-footer-tagline">
                Juice up your day, nibble your way. Fresh handcrafted juices and crispy treats at the University of
                Ghana, Pentagon Hostel.
              </p>

              <div className="nn-footer-social">
                <motion.button
                  type="button"
                  className="nn-footer-iconBtn"
                  aria-label="Snapchat"
                  onClick={openSnapchat}
                  whileTap={{ scale: 0.96 }}
                >
                  <IoLogoSnapchat size={18} />
                </motion.button>
                <motion.button
                  type="button"
                  className="nn-footer-iconBtn"
                  aria-label="Call"
                  onClick={callPhone}
                  whileTap={{ scale: 0.96 }}
                >
                  <IoCallOutline size={18} />
                </motion.button>
                <motion.button
                  type="button"
                  className="nn-footer-iconBtn"
                  aria-label="Instagram"
                  onClick={openInstagram}
                  whileTap={{ scale: 0.96 }}
                >
                  <IoLogoInstagram size={18} />
                </motion.button>
              </div>
            </div>

            <div className="nn-footer-cols">
              <div className="nn-footer-col">
                <div className="nn-footer-colTitle">Navigate</div>
                <ul className="nn-footer-list">
                  {navLinks.map((link) => (
                    <li key={link.to}>
                      <NavLink to={link.to} end={link.end} className="nn-footer-link">
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="nn-footer-col">
                <div className="nn-footer-colTitle">Our Menu</div>
                <ul className="nn-footer-list">
                  {menuLinks.map((label) => (
                    <li key={label}>
                      <NavLink to="/menu" className="nn-footer-link">
                        {label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="nn-footer-bottom">
          <div className="nn-footer-bottomText">© 2026 Nibble Nation. All rights reserved.</div>
          <div className="nn-footer-bottomRight">
            <span>Developed by Arcadia</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
