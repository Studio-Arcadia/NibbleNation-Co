import { AnimatePresence, motion } from 'framer-motion'
import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { IoBagHandleOutline, IoCallOutline, IoChevronBack, IoChevronForward, IoLogoWhatsapp } from 'react-icons/io5'

import ResponsiveImage from '../components/ResponsiveImage.jsx'
import { menuImages, productImages } from '../imageSources.js'

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 700)
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth <= 700)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return isMobile
}

const menuData = [
  {
    id: 1,
    category: 'juice',
    name: 'Pine Fusion',
    emoji: '🍍',
    image: productImages.pineFusion,
    desc: 'Pineapple & ginger — zesty, fresh, energising. Our original bestseller.',
    price350: 10,
    price500: 20,
    bg: 'linear-gradient(135deg,#FFF3CD,#FFD93D)',
    badge: null,
    tag: 'Original',
  },
  {
    id: 2,
    category: 'juice',
    name: 'Mango Ecstasy',
    emoji: '🥭',
    image: productImages.mangoEcstasy,
    desc: 'Ripe mango & ginger — tropical, bold, divine. You will not stop at one.',
    price350: 10,
    price500: 20,
    bg: 'linear-gradient(135deg,#FFF0CC,#FFB347)',
    badge: 'Best Seller',
    tag: null,
  },
  {
    id: 3,
    category: 'juice',
    name: 'Pine Mist',
    emoji: '🌿',
    image: productImages.pineFusion,
    desc: 'Pineapple, ginger & mint — refreshing, cool and clean.',
    price350: 10,
    price500: 20,
    bg: 'linear-gradient(135deg,#E8F8E8,#A8E6A8)',
    badge: null,
    tag: 'Refreshing',
  },
  {
    id: 4,
    category: 'special',
    name: 'Floral Elixir',
    emoji: '🌺',
    image: menuImages.sobolo,
    desc: 'Sobolo (hibiscus) — deep, floral, slightly tart. A Ghanaian classic.',
    price350: 10,
    price500: null,
    bg: 'linear-gradient(135deg,#FFE5E5,#FF9999)',
    badge: null,
    tag: null,
  },
  {
    id: 6,
    category: 'treat',
    name: 'Spring Rolls',
    emoji: '🥟',
    image: productImages.springRolls,
    desc: 'Golden, perfectly crispy spring rolls with a savoury filling. Pack of 7 pieces.',
    price: 30,
    isCombo: true,
    bg: 'linear-gradient(135deg,#FFF0E0,#FFB870)',
    badge: 'Pack of 7',
    tag: null,
  },
  {
    id: 7,
    category: 'treat',
    name: 'Samosa',
    emoji: '🫔',
    image: productImages.samosa,
    desc: 'Flaky, golden samosas with spiced filling. Crispy on the outside, soft inside. Pack of 6.',
    price: 30,
    isCombo: true,
    bg: 'linear-gradient(135deg,#FFF3E0,#FFC97A)',
    badge: 'Pack of 6',
    tag: null,
  },
  {
    id: 8,
    category: 'special',
    name: 'MashKe',
    emoji: '☕',
    image: menuImages.mashke,
    desc: "A creamy, warming signature Nibble Nation blend. Ask us about today's flavour.",
    price: 10,
    bg: 'linear-gradient(135deg,#FFF8E0,#FFE680)',
    badge: 'Signature',
    tag: null,
  },
  {
    id: 9,
    category: 'special',
    name: 'Custom Order',
    emoji: '✨',
    image: menuImages.customOrder,
    desc: "Can't find what you're looking for? Let us create something special just for you.",
    price: null,
    bg: 'linear-gradient(135deg,#F5F5F5,#E0E0E0)',
    badge: 'Your Choice',
    tag: null,
  },
]

const allPages = menuData.map(item => ({
  item,
  accent: item.category === 'juice'
    ? '#F07500'
    : item.category === 'treat'
    ? '#C85A00'
    : '#C0392B',
  section: item.category === 'juice'
    ? 'Juices'
    : item.category === 'treat'
    ? 'Treats'
    : 'Specials',
}))

const totalCards = allPages.length


export default memo(Menu)

function Menu({ onAddToCart }) {
  const [direction, setDirection] = useState(1)
  const [toast, setToast] = useState(null)

  const toastTimerRef = useRef(0)

  const showToast = useCallback((name) => {
    setToast(name)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  const openWhatsApp = useCallback(() => {
    const message = encodeURIComponent("Hi Nibble Nation! I'd like to place an order.")
    window.open(`https://wa.me/233247103037?text=${message}`, '_blank', 'noopener,noreferrer')
  }, [])

  const isMobile = useIsMobile()
  const [cardIndex, setCardIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState(250)
  const [showSwipeHint, setSwipeHint] = useState(true)

  useEffect(() => {
    setSelectedSize(250)
  }, [cardIndex])

  useEffect(() => {
    const t = setTimeout(() => setSwipeHint(false), 3000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' && cardIndex < totalCards - 1) {
        setDirection(1)
        setCardIndex(i => i + 1)
        setSwipeHint(false)
      }
      if (e.key === 'ArrowLeft' && cardIndex > 0) {
        setDirection(-1)
        setCardIndex(i => i - 1)
        setSwipeHint(false)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [cardIndex])

  return (
    <main style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #F07500 0%, #FFB347 100%)',
          padding: 'clamp(120px, 18vh, 160px) 6vw 72px',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 0,
            right: '6vw',
            fontFamily: "'Playfair Display', serif",
            fontSize: 220,
            color: 'rgba(255,255,255,0.06)',
            pointerEvents: 'none',
            lineHeight: 1,
            userSelect: 'none',
          }}
        >
          08
        </div>

        <div
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 32,
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div style={{ minWidth: 280 }}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              style={{
                color: 'white',
                fontFamily: "'Playfair Display', serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 2,
                opacity: 0.95,
                marginBottom: 14,
                textTransform: 'uppercase',
              }}
            >
              What We Serve
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1], delay: 0.08 }}
              style={{
                margin: 0,
                fontFamily: "'Playfair Display', serif",
                fontStyle: 'italic',
                fontWeight: 700,
                fontSize: 'clamp(54px, 10vw, 120px)',
                lineHeight: 0.85,
                color: 'white',
                letterSpacing: '-0.6px',
              }}
            >
              Juice It.
              <br />
              <span style={{ color: '#FFD93D' }}>Nibble It.</span>
            </motion.h1>
          </div>
        </div>
      </section>

      <div style={{
        background: 'linear-gradient(160deg, #1A0E00 0%, #2C1800 60%, #0D0700 100%)',
        padding: 'clamp(40px, 6vw, 80px) clamp(16px, 5vw, 6vw) clamp(60px, 8vw, 100px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0px',
        position: 'relative',
        minHeight: '70vh',
      }}>

        <div style={{
          textAlign: 'center',
          marginBottom: 'clamp(24px, 4vw, 48px)',
          width: '100%',
        }}>
          <p style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 600,
            fontSize: 'clamp(10px, 1.5vw, 12px)',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            color: 'rgba(255,217,61,0.7)',
            marginBottom: '8px',
          }}>
            Nibble Nation
          </p>
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(44px, 8vw, 88px)',
            color: 'white',
            lineHeight: 0.9,
          }}>
            Our Menu
          </h2>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(12px, 1.8vw, 15px)',
            color: 'rgba(255,255,255,0.4)',
            marginTop: '8px',
          }}>
            Handcrafted fresh daily at Pentagon Hostel, UG
          </p>
        </div>

        <div style={{
          width: 'min(clamp(320px, 88vw, 700px), 92vw)',
          position: 'relative',
        }}>

          <div style={{
            position: 'absolute',
            inset: 0,
            background: '#FFF8EE',
            borderRadius: '24px',
            transform: 'translateY(12px) scale(0.92)',
            zIndex: 0,
            opacity: 0.4,
          }} />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: '#FFFDF7',
            borderRadius: '24px',
            transform: 'translateY(6px) scale(0.96)',
            zIndex: 1,
            opacity: 0.7,
          }} />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={cardIndex}
              custom={direction}
              initial={{
                opacity: 0,
                x: direction > 0 ? 80 : -80,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: direction > 0 ? -80 : 80,
                scale: 0.96,
              }}
              transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(e, info) => {
                if (info.offset.x < -60 && cardIndex < totalCards - 1) {
                  setDirection(1)
                  setCardIndex(i => i + 1)
                  setSwipeHint(false)
                } else if (info.offset.x > 60 && cardIndex > 0) {
                  setDirection(-1)
                  setCardIndex(i => i - 1)
                  setSwipeHint(false)
                }
              }}
              style={{
                position: 'relative',
                zIndex: 2,
                background: '#FFFDF7',
                borderRadius: '24px',
                padding: 'clamp(24px, 4vw, 48px)',
                paddingBottom: 'clamp(60px, 8vw, 88px)',
                minHeight: 'clamp(480px, 70vh, 680px)',
                boxShadow: '0 24px 64px rgba(26,14,0,0.22)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'grab',
              }}
            >

              {/* ── TOP IMAGE — bleeds to card edges ── */}
              <div style={{
                width: 'calc(100% + clamp(48px, 8vw, 96px))',
                marginLeft: 'clamp(-48px, -4vw, -24px)',
                marginTop: 'clamp(-48px, -4vw, -24px)',
                height: 'clamp(220px, 35vw, 400px)',
                borderRadius: '24px 24px 0 0',
                overflow: 'hidden',
                position: 'relative',
                flexShrink: 0,
                background: allPages[cardIndex].item.bg,
              }}>
                {allPages[cardIndex].item.image ? (
                  <ResponsiveImage
                    image={allPages[cardIndex].item.image}
                    sizes="min(88vw, 700px)"
                    priority={cardIndex === 0}
                    alt={allPages[cardIndex].item.name}
                    draggable={false}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      display: 'block',
                    }}
                  />
                ) : (
                  <div style={{
                    width: '100%',
                    height: '100%',
                    background: allPages[cardIndex].item.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 'clamp(80px, 15vw, 140px)',
                  }}>
                    {allPages[cardIndex].item.emoji}
                  </div>
                )}

                {/* Fade into card background */}
                <div style={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  height: '80px',
                  background: 'linear-gradient(to bottom, transparent, #FFFDF7)',
                  pointerEvents: 'none',
                }} />

                {/* Category label pill — top left over image */}
                <div style={{
                  position: 'absolute',
                  top: 'clamp(12px, 2vw, 20px)',
                  left: 'clamp(12px, 2vw, 24px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(255,255,255,0.88)',
                  backdropFilter: 'blur(8px)',
                  borderRadius: '100px',
                  padding: '5px 12px',
                }}>
                  <div style={{
                    width: '6px', height: '6px',
                    borderRadius: '50%',
                    background: allPages[cardIndex].accent,
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 'clamp(9px, 1.2vw, 11px)',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: allPages[cardIndex].accent,
                  }}>
                    {allPages[cardIndex].section}
                  </span>
                </div>

                {/* Logo watermark — top right over image */}
                <div style={{
                  position: 'absolute',
                  top: 'clamp(12px, 2vw, 20px)',
                  right: 'clamp(12px, 2vw, 24px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  opacity: 0.25,
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}>
                  <div style={{
                    width: 'clamp(26px, 4vw, 38px)',
                    height: 'clamp(26px, 4vw, 38px)',
                    borderRadius: '50%',
                    background: '#C0392B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <span style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: 'clamp(5px, 0.8vw, 7px)',
                      color: 'white',
                      textAlign: 'center',
                      textTransform: 'uppercase',
                      lineHeight: 1.2,
                    }}>
                      nibble<br/>nation
                    </span>
                  </div>
                  <span style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: 'clamp(5px, 0.8vw, 8px)',
                    color: 'white',
                    marginTop: '3px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                  }}>
                    Nibble Nation
                  </span>
                </div>
              </div>
              {/* ── END IMAGE ── */}

              {/* ── ITEM DETAILS ── */}
              <div style={{
                paddingTop: 'clamp(16px, 3vw, 28px)',
                position: 'relative',
                zIndex: 1,
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
              }}>

                {/* Badge */}
                {allPages[cardIndex].item.badge && (
                  <span style={{
                    display: 'inline-block',
                    alignSelf: 'flex-start',
                    marginBottom: 'clamp(8px, 1.5vw, 14px)',
                    background: 'rgba(240,117,0,0.1)',
                    color: 'var(--orange)',
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 'clamp(9px, 1.2vw, 11px)',
                    padding: '4px 12px',
                    borderRadius: '100px',
                    border: '1px solid rgba(240,117,0,0.2)',
                  }}>
                    {allPages[cardIndex].item.badge}
                  </span>
                )}

                {/* Item name */}
                <h2 style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 'clamp(36px, 6vw, 72px)',
                  color: '#1A0E00',
                  lineHeight: 0.9,
                  marginBottom: 'clamp(10px, 2vw, 16px)',
                  letterSpacing: '0.5px',
                }}>
                  {allPages[cardIndex].item.name}
                </h2>

                {/* Description */}
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 'clamp(12px, 1.6vw, 15px)',
                  color: 'rgba(26,14,0,0.55)',
                  lineHeight: 1.7,
                  marginBottom: 'clamp(16px, 3vw, 28px)',
                  flex: 1,
                }}>
                  {allPages[cardIndex].item.desc}
                </p>

                {/* Price + Add to Order row */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}>
                  {/* Price + size picker */}
                  <div>
                    {allPages[cardIndex].item.price350 &&
                     allPages[cardIndex].item.price500 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          {[
                            { label: '250ml', size: 250, price: allPages[cardIndex].item.price350 },
                            { label: '500ml', size: 500, price: allPages[cardIndex].item.price500 },
                          ].map(opt => (
                            <motion.button
                              key={opt.size}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setSelectedSize(opt.size)}
                              style={{
                                padding: 'clamp(6px, 1vw, 10px) clamp(14px, 2vw, 20px)',
                                borderRadius: '100px',
                                border: selectedSize === opt.size
                                  ? `2px solid ${allPages[cardIndex].accent}`
                                  : '2px solid rgba(26,14,0,0.1)',
                                background: selectedSize === opt.size
                                  ? `${allPages[cardIndex].accent}12`
                                  : 'transparent',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'baseline',
                                gap: '5px',
                              }}
                            >
                              <span style={{
                                fontFamily: "'DM Sans', sans-serif",
                                fontWeight: 500,
                                fontStyle: 'italic',
                                fontSize: 'clamp(16px, 2.2vw, 22px)',
                                color: selectedSize === opt.size
                                  ? allPages[cardIndex].accent
                                  : 'rgba(26,14,0,0.4)',
                              }}>
                                ₵{opt.price}
                              </span>
                              <span style={{
                                fontFamily: "'DM Sans', sans-serif",
                                fontSize: 'clamp(10px, 1.2vw, 12px)',
                                color: selectedSize === opt.size
                                  ? allPages[cardIndex].accent
                                  : 'rgba(26,14,0,0.35)',
                              }}>
                                {opt.label}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    ) : allPages[cardIndex].item.price ||
                       allPages[cardIndex].item.isCombo ? (
                      <span style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontWeight: 500,
                        fontStyle: 'italic',
                        fontSize: 'clamp(22px, 2.8vw, 28px)',
                        color: allPages[cardIndex].accent,
                      }}>
                        ₵{allPages[cardIndex].item.price}
                      </span>
                    ) : allPages[cardIndex].item.price350 ? (
                      <span style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontWeight: 500,
                        fontStyle: 'italic',
                        fontSize: 'clamp(22px, 2.8vw, 28px)',
                        color: allPages[cardIndex].accent,
                      }}>
                        ₵{allPages[cardIndex].item.price350}
                      </span>
                    ) : (
                      <span style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 'clamp(13px, 1.8vw, 16px)',
                        fontStyle: 'italic',
                        color: 'rgba(26,14,0,0.4)',
                      }}>
                        Ask us for price
                      </span>
                    )}
                  </div>

                  {/* Add to Order button */}
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      const item = allPages[cardIndex].item
                      const price = item.price350 && item.price500
                        ? (selectedSize === 500 ? item.price500 : item.price350)
                        : item.price350 || item.price || 0
                      const label = item.price350 && item.price500
                        ? `${item.name} (${selectedSize}ml)`
                        : item.name
                      onAddToCart(label, price)
                      showToast(item.name)
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: allPages[cardIndex].accent,
                      color: 'white',
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: 'clamp(12px, 1.4vw, 15px)',
                      padding: 'clamp(10px, 1.5vw, 16px) clamp(18px, 2.5vw, 28px)',
                      borderRadius: '100px',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 6px 20px rgba(240,117,0,0.3)',
                      flexShrink: 0,
                    }}
                  >
                    <IoBagHandleOutline size={16} />
                    Add to Order
                  </motion.button>
                </div>
              </div>
              {/* ── END ITEM DETAILS ── */}

              {/* ── CARD FOOTER ── */}
              <div style={{
                position: 'absolute',
                bottom: 'clamp(14px, 2.5vw, 28px)',
                left: 'clamp(20px, 4vw, 48px)',
                right: 'clamp(20px, 4vw, 48px)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 1,
              }}>
                <span style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 'clamp(12px, 1.5vw, 15px)',
                  color: 'rgba(26,14,0,0.18)',
                }}>
                  0{cardIndex + 1}
                </span>
                <div style={{
                  width: 'clamp(28px, 5vw, 48px)',
                  height: '1px',
                  background: 'rgba(26,14,0,0.1)',
                }} />
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 'clamp(9px, 1.2vw, 11px)',
                  fontStyle: 'italic',
                  color: 'rgba(26,14,0,0.18)',
                }}>
                  Juice up your day
                </span>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Swipe hint */}
        <AnimatePresence>
          {showSwipeHint && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginTop: '20px',
                color: 'rgba(255,255,255,0.35)',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(11px, 1.4vw, 13px)',
              }}
            >
              <IoChevronBack size={13} />
              swipe or use arrow keys to browse
              <IoChevronForward size={13} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Prev / Dots / Next */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(16px, 3vw, 28px)',
          marginTop: 'clamp(20px, 3vw, 36px)',
          position: 'relative',
          zIndex: 1,
        }}>

          <motion.button
            whileTap={{ scale: 0.9 }}
            disabled={cardIndex === 0}
            onClick={() => {
              if (cardIndex === 0) return
              setDirection(-1)
              setCardIndex(i => i - 1)
            }}
            style={{
              width: 'clamp(40px, 5vw, 56px)',
              height: 'clamp(40px, 5vw, 56px)',
              borderRadius: '50%',
              border: '1.5px solid rgba(255,255,255,0.15)',
              background: cardIndex === 0
                ? 'rgba(255,255,255,0.04)'
                : 'rgba(255,255,255,0.1)',
              color: cardIndex === 0
                ? 'rgba(255,255,255,0.2)'
                : 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: cardIndex === 0 ? 'not-allowed' : 'pointer',
              backdropFilter: 'blur(8px)',
            }}
          >
            <IoChevronBack size={20} />
          </motion.button>

          <div style={{ display: 'flex', gap: 'clamp(5px, 1vw, 8px)', alignItems: 'center' }}>
            {allPages.map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  width: i === cardIndex ? 'clamp(20px, 3vw, 32px)' : 'clamp(5px, 1vw, 8px)',
                  background: i === cardIndex
                    ? '#FFD93D'
                    : 'rgba(255,255,255,0.25)',
                }}
                transition={{ duration: 0.3 }}
                onClick={() => {
                  setDirection(i > cardIndex ? 1 : -1)
                  setCardIndex(i)
                }}
                style={{
                  height: 'clamp(5px, 1vw, 8px)',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            disabled={cardIndex === totalCards - 1}
            onClick={() => {
              if (cardIndex === totalCards - 1) return
              setDirection(1)
              setCardIndex(i => i + 1)
            }}
            style={{
              width: 'clamp(40px, 5vw, 56px)',
              height: 'clamp(40px, 5vw, 56px)',
              borderRadius: '50%',
              border: '1.5px solid rgba(255,255,255,0.15)',
              background: cardIndex === totalCards - 1
                ? 'rgba(255,255,255,0.04)'
                : 'rgba(255,255,255,0.1)',
              color: cardIndex === totalCards - 1
                ? 'rgba(255,255,255,0.2)'
                : 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: cardIndex === totalCards - 1 ? 'not-allowed' : 'pointer',
              backdropFilter: 'blur(8px)',
            }}
          >
            <IoChevronForward size={20} />
          </motion.button>
        </div>

        {/* Page counter */}
        <p style={{
          textAlign: 'center',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 'clamp(10px, 1.3vw, 13px)',
          color: 'rgba(255,255,255,0.3)',
          marginTop: '10px',
          letterSpacing: '1px',
        }}>
          {cardIndex + 1} of {totalCards}
        </p>

      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            role="status"
            aria-live="polite"
            style={{
              position: 'fixed',
              bottom: 'clamp(16px, 3vh, 32px)',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#1A0E00',
              color: 'white',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600,
              fontSize: '14px',
              lineHeight: 1.4,
              padding: '12px 18px',
              borderRadius: 18,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
              zIndex: 9999,
              maxWidth: 'calc(100vw - 24px)',
              textAlign: 'center',
              whiteSpace: 'normal',
            }}
          >
            <IoBagHandleOutline size={18} color="#FFD93D" />
            {toast} added to order
          </motion.div>
        )}
      </AnimatePresence>

      {/* PART 4 — Combo deal banner */}
      <section
        style={{
          background: 'var(--dark)',
          borderRadius: 24,
          margin: '80px 6vw 80px',
          padding: 48,
        }}
      >
        <div
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 32,
          }}
        >
          <div style={{ flex: '1 1 380px', textAlign: 'center' }}>
            <div
              style={{
                color: 'var(--yellow)',
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                fontSize: 16,
                letterSpacing: 1.6,
                marginBottom: 14,
                textTransform: 'uppercase',
              }}
            >
              Best Value Deal
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: 'italic',
                fontWeight: 700,
                fontSize: 64,
                lineHeight: 0.9,
                color: 'white',
                letterSpacing: '-0.6px',
              }}
            >
              Four Samosa + 1 Pine Fusion
            </div>
            <div style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700, fontSize: 54, lineHeight: 1, color: 'var(--orange)' }}>
              ₵25 Only
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                lineHeight: 1.7,
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              Four samosas + one pine fusion juice — the ultimate combo.
            </div>
          </div>

        </div>
      </section>

      {/* PART 5 — Order prompt */}
      <section style={{ background: 'var(--orange)', padding: '64px 6vw', textAlign: 'center' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: 76,
              lineHeight: 0.95,
              color: 'white',
              letterSpacing: '-0.6px',
            }}
          >
            Ready to Order?
          </div>
          <p
            style={{
              margin: '14px auto 32px',
              maxWidth: 820,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16,
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.6,
            }}
          >
            Call 0247103037 — or order via Snapchat: ella.xion / joihr2020
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button
              type="button"
              onClick={() => {
                window.location.href = 'tel:0247103037'
              }}
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              style={{
                border: 'none',
                cursor: 'pointer',
                borderRadius: 999,
                background: 'white',
                color: 'var(--dark)',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                padding: '14px 22px',
                fontSize: 15,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <IoCallOutline size={18} />
                Call Now
              </span>
            </motion.button>
            <motion.button
              type="button"
              onClick={openWhatsApp}
              whileHover={{ y: -3, scale: 1.03, backgroundColor: 'var(--dark)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                border: 'none',
                cursor: 'pointer',
                borderRadius: 999,
                background: 'rgba(26,14,0,0.92)',
                color: 'white',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                padding: '14px 22px',
                fontSize: 15,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <IoLogoWhatsapp size={20} />
              Order on WhatsApp
            </motion.button>
          </div>
        </div>
      </section>
    </main>
  )
}
