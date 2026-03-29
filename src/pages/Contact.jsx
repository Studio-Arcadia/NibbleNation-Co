import { motion, useAnimation } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import {
  IoBagHandleOutline,
  IoCallOutline,
  IoCheckmarkCircle,
  IoChevronForward,
  IoLocationOutline,
  IoMapOutline,
  IoLogoSnapchat,
  IoLogoWhatsapp,
  IoTimeOutline,
} from 'react-icons/io5'

const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 48 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay },
})

function useWindowWidth() {
  const [width, setWidth] = useState(() => (typeof window === 'undefined' ? 1200 : window.innerWidth))

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return width
}

export default function Contact() {
  const width = useWindowWidth()
  const showHeroDecor = width >= 900
  const submitControls = useAnimation()

  const [submitted, setSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState(null)

  const [name, setName] = useState('')
  const [handle, setHandle] = useState('')
  const [room, setRoom] = useState('')
  const [order, setOrder] = useState('Mix — surprise me!')
  const [notes, setNotes] = useState('')

  const fieldStyle = (isFocused) => ({
    width: '100%',
    background: isFocused ? 'rgba(240,117,0,0.06)' : 'rgba(240,117,0,0.04)',
    border: `1.5px solid ${isFocused ? 'var(--orange)' : 'var(--border)'}`,
    borderRadius: 12,
    padding: '14px 18px',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 15,
    color: 'var(--dark)',
    outline: 'none',
    transition: 'border-color 0.2s ease, background 0.2s ease',
  })

  const orderOptions = useMemo(
    () => [
      'Pine Fusion Juice (350ml)',
      'Pine Fusion Juice (500ml)',
      'Mango Ecstasy Juice (350ml)',
      'Mango Ecstasy Juice (500ml)',
      'Pine Mist Juice (350ml)',
      'Pine Mist Juice (500ml)',
      'Floral Elixir — Sobolo',
      'Kenkey Puree',
      'Spring Rolls + Samosa Combo',
      'MashKe (ask for flavour)',
      'Mix — surprise me!',
    ],
    [],
  )

  const infoItems = useMemo(
    () => [
      { icon: <IoCallOutline size={22} color="var(--orange)" />, label: 'Phone', value: '0502780785 / 0247103037' },
      {
        icon: <IoLocationOutline size={22} color="var(--orange)" />,
        label: 'Location',
        value: 'Pentagon Hostel, University of Ghana, Legon',
      },
      { icon: <IoLogoSnapchat size={22} color="var(--orange)" />, label: 'Snapchat', value: 'ella.xion / joihr2020' },
      { icon: <IoTimeOutline size={22} color="var(--orange)" />, label: 'Hours', value: 'Daily — Morning until Evening' },
      { icon: <IoLocationOutline size={22} color="var(--orange)" />, label: 'Block', value: 'UG – Pent Block A' },
    ],
    [],
  )

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi Nibble Nation! I'd like to place an order.")
    window.open(`https://wa.me/233502780785?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  const resetForm = () => {
    setSubmitted(false)
    setName('')
    setHandle('')
    setRoom('')
    setOrder('Mix — surprise me!')
    setNotes('')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !handle.trim()) {
      await submitControls.start({ x: [0, -8, 8, -8, 8, 0], transition: { duration: 0.4 } })
      return
    }
    setSubmitted(true)
  }

  return (
    <main>
      {/* SECTION 1 — Page hero */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #1A0E00 0%, #7B3F00 60%, #C47A00 100%)',
          padding: '160px 6vw 80px',
        }}
      >
        <div style={{ maxWidth: 1080, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ width: showHeroDecor ? '55%' : '100%' }}>
            <motion.div
              {...revealProps(0)}
              style={{
                color: 'var(--orange)',
                fontSize: 11,
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: 'uppercase',
                marginBottom: 14,
              }}
            >
              Get In Touch
            </motion.div>

            <motion.h1
              {...revealProps(0.1)}
              style={{
                margin: 0,
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(64px, 10vw, 120px)',
                lineHeight: 0.85,
                color: 'white',
                letterSpacing: 1,
              }}
            >
              Let&apos;s Talk
              <br />
              <span style={{ color: '#FFD93D' }}>Flavors</span>
            </motion.h1>

            <motion.p
              {...revealProps(0.2)}
              style={{
                margin: '18px 0 0',
                maxWidth: 440,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 18,
                lineHeight: 1.7,
                color: 'rgba(255,255,255,0.7)',
              }}
            >
              Have a question? Want to place a bulk order? Just want to say hi? We&apos;re always here.
              Reach us any way you prefer.
            </motion.p>
          </div>
        </div>

        {showHeroDecor && (
          <>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: '6vw',
                bottom: 0,
                opacity: 0.12,
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            >
              <IoBagHandleOutline size={220} color="white" />
            </div>

            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              style={{
                position: 'absolute',
                top: '30%',
                right: '4vw',
                background: 'white',
                borderRadius: 16,
                padding: '16px 20px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <IoCallOutline size={18} color="var(--orange)" aria-hidden="true" />
              <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: 'var(--dark)' }}>
                0502780785
              </span>
            </motion.div>

            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              style={{
                position: 'absolute',
                top: '55%',
                right: '12vw',
                background: 'white',
                borderRadius: 16,
                padding: '16px 20px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <IoLocationOutline size={18} color="var(--orange)" aria-hidden="true" />
              <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: 'var(--dark)' }}>
                Pent Block A, UG
              </span>
            </motion.div>
          </>
        )}
      </section>

      {/* SECTION 2 — Contact info + form */}
      <section style={{ background: 'var(--cream)', padding: '80px 6vw 100px' }}>
        <div
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: width >= 900 ? '1fr 1.2fr' : '1fr',
            gap: width >= 900 ? 80 : 44,
            alignItems: 'start',
          }}
        >
          {/* LEFT — Contact info */}
          <div>
            <motion.div
              {...revealProps(0)}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: 22,
                color: 'var(--dark)',
              }}
            >
              Find Us Anytime
            </motion.div>
            <motion.p
              {...revealProps(0.1)}
              style={{
                margin: '10px 0 36px',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                   color: 'var(--text-muted)',
                lineHeight: 1.7,
              }}
            >
              We&apos;re students just like you — always reachable and happy to take your order.
            </motion.p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {infoItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      flexShrink: 0,
                      background: 'rgba(240,117,0,0.1)',
                      border: '1px solid rgba(240,117,0,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: 1,
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)',
                        marginBottom: 4,
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 15,
                        fontWeight: 500,
                        color: 'var(--dark)',
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              {...revealProps(0.2)}
              style={{
                borderRadius: 20,
                padding: 28,
                background: 'var(--yellow)',
                marginTop: 36,
              }}
            >
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 28,
                  color: 'var(--dark)',
                  letterSpacing: 1,
                }}
              >
                Prefer WhatsApp?
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  color: 'var(--text-muted)',
                  marginBottom: 20,
                  lineHeight: 1.6,
                }}
              >
                Tap below to start a chat — we usually reply within minutes.
              </div>
              <motion.button
                type="button"
                onClick={openWhatsApp}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  width: '100%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  border: 'none',
                  cursor: 'pointer',
                  background: 'var(--dark)',
                  color: 'white',
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  padding: 16,
                  borderRadius: 12,
                }}
              >
                <IoLogoWhatsapp size={20} />
                Chat on WhatsApp
              </motion.button>
            </motion.div>
          </div>

          {/* RIGHT — Contact form */}
          <div>
            <motion.div
              {...revealProps(0)}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: 22,
                color: 'var(--dark)',
                marginBottom: 18,
              }}
            >
              Send a Message
            </motion.div>

            {submitted ? (
              <motion.div
                {...revealProps(0.1)}
                style={{
                  background: 'white',
                  borderRadius: 24,
                  padding: 48,
                  textAlign: 'center',
                  border: '2px solid rgba(39,174,96,0.3)',
                }}
              >
                <IoCheckmarkCircle size={64} color="#27AE60" aria-hidden="true" />
                <div
                  style={{
                    marginTop: 16,
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 40,
                    color: 'var(--dark)',
                    letterSpacing: 1,
                    lineHeight: 0.95,
                  }}
                >
                  Message Sent!
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 15,
                    color: 'var(--text-muted)',
                    lineHeight: 1.7,
                  }}
                >
                  We&apos;ll reach out to you shortly on the number you provided.
                </div>
                <motion.button
                  type="button"
                  onClick={resetForm}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    marginTop: 22,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: 14,
                    background: 'var(--orange)',
                    color: 'white',
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 15,
                    padding: '14px 22px',
                    boxShadow: '0 6px 24px rgba(240,117,0,0.3)',
                  }}
                >
                  Send Another
                  <IoChevronForward size={18} />
                </motion.button>
              </motion.div>
            ) : (
              <motion.form
                {...revealProps(0.1)}
                onSubmit={onSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: width >= 900 ? '1fr 1fr' : '1fr', gap: 16 }}>
                  <div>
                    <div
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 12,
                        fontWeight: 700,
                        color: 'var(--dark)',
                        marginBottom: 8,
                      }}
                    >
                      Your Name
                    </div>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField((f) => (f === 'name' ? null : f))}
                      placeholder="e.g. Ama Asante"
                      style={fieldStyle(focusedField === 'name')}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 12,
                        fontWeight: 700,
                        color: 'var(--dark)',
                        marginBottom: 8,
                      }}
                    >
                      Phone / Snapchat
                    </div>
                    <input
                      required
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      onFocus={() => setFocusedField('handle')}
                      onBlur={() => setFocusedField((f) => (f === 'handle' ? null : f))}
                      placeholder="0XX XXX XXXX or @snap"
                      style={fieldStyle(focusedField === 'handle')}
                    />
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 12,
                      fontWeight: 700,
                      color: 'var(--dark)',
                      marginBottom: 8,
                    }}
                  >
                    Room &amp; Block
                  </div>
                  <input
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    onFocus={() => setFocusedField('room')}
                    onBlur={() => setFocusedField((f) => (f === 'room' ? null : f))}
                    placeholder="e.g. Pentagon Hostel, Room 204"
                    style={fieldStyle(focusedField === 'room')}
                  />
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 12,
                      fontWeight: 700,
                      color: 'var(--dark)',
                      marginBottom: 8,
                    }}
                  >
                    What are you ordering?
                  </div>
                  <select
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                    onFocus={() => setFocusedField('order')}
                    onBlur={() => setFocusedField((f) => (f === 'order' ? null : f))}
                    style={fieldStyle(focusedField === 'order')}
                  >
                    {orderOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 12,
                      fontWeight: 700,
                      color: 'var(--dark)',
                      marginBottom: 8,
                    }}
                  >
                    Message / Special Notes
                  </div>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    onFocus={() => setFocusedField('notes')}
                    onBlur={() => setFocusedField((f) => (f === 'notes' ? null : f))}
                    placeholder="Extra ginger? Extra crispy? Let us know!"
                    style={{ ...fieldStyle(focusedField === 'notes'), resize: 'vertical' }}
                  />
                </div>

                <motion.div {...revealProps(0.15)} style={{ marginTop: 8 }}>
                  <motion.button
                    type="submit"
                    animate={submitControls}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      width: '100%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      border: 'none',
                      cursor: 'pointer',
                      background: 'var(--orange)',
                      color: 'white',
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: '15px',
                      padding: '16px 36px',
                      borderRadius: 14,
                      boxShadow: '0 6px 24px rgba(240,117,0,0.3)',
                    }}
                  >
                    Send Message
                    <IoChevronForward size={18} />
                  </motion.button>
                </motion.div>
              </motion.form>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Map placeholder + location */}
      <section style={{ background: 'var(--dark)', padding: '72px 6vw' }}>
        <div
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            display: 'flex',
            gap: 48,
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: '1 1 280px', minWidth: 280 }}>
            <motion.div
              {...revealProps(0)}
              style={{
                color: 'var(--orange)',
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: 12,
                letterSpacing: 2,
                textTransform: 'uppercase',
                marginBottom: 14,
              }}
            >
              Where to Find Us
            </motion.div>
            <motion.div
              {...revealProps(0.1)}
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 52,
                lineHeight: 0.9,
                letterSpacing: 1,
                color: 'white',
              }}
            >
              Pentagon Hostel
              <br />
              University of Ghana
            </motion.div>
            <motion.p
              {...revealProps(0.2)}
              style={{
                margin: '16px 0 0',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 15,
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.8,
                maxWidth: 520,
              }}
            >
              We&apos;re based at Pentagon Hall, University of Ghana, Legon. Right on campus — easily accessible from
              any hostel block.
            </motion.p>

            <motion.div
              {...revealProps(0.3)}
              style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}
            >
              {[
                { icon: <IoLocationOutline size={16} />, text: 'Pent Block A' },
                { icon: <IoTimeOutline size={16} />, text: 'Daily Orders' },
                { icon: <IoBagHandleOutline size={16} />, text: 'Campus Delivery' },
              ].map((pill) => (
                <div
                  key={pill.text}
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 999,
                    padding: '10px 20px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    color: 'white',
                  }}
                >
                  {pill.icon}
                  {pill.text}
                </div>
              ))}
            </motion.div>
          </div>

          <div style={{ flex: '1 1 280px', minWidth: 280 }}>
            <motion.div
              {...revealProps(0.15)}
              style={{
                borderRadius: 24,
                overflow: 'hidden',
                background: 'rgba(240,117,0,0.08)',
                border: '1px solid rgba(240,117,0,0.15)',
                height: 280,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 12,
                textAlign: 'center',
                padding: 20,
              }}
            >
              <IoMapOutline size={64} color="white" aria-hidden="true" />
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: 'white' }}>
                Pentagon Hostel, Legon
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
                University of Ghana Campus
              </div>
              <a
                href="https://maps.google.com/?q=Pentagon+Hall+University+of+Ghana+Legon"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginTop: 10,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px 18px',
                  borderRadius: 999,
                  background: 'var(--orange)',
                  color: 'white',
                  textDecoration: 'none',
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                Get Directions
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
