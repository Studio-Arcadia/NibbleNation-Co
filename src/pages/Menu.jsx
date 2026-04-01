import { AnimatePresence, motion } from 'framer-motion'
import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { IoAddOutline, IoBagHandleOutline, IoCallOutline, IoChevronBack, IoChevronForward, IoLogoWhatsapp } from 'react-icons/io5'

import OptimizedPicture from '../components/OptimizedPicture.jsx'
import { menuImages, productImages } from '../assets/imageSources.js'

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
    price: null,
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

const spreads = [
  {
    left: {
      section: 'Juices',
      accent: '#F07500',
      items: [menuData[0]],
    },
    right: {
      section: 'Juices',
      accent: '#F07500',
      items: [menuData[1]],
    },
  },
  {
    left: {
      section: 'Juices',
      accent: '#F07500',
      items: [menuData[2]],
    },
    right: {
      section: 'Specials',
      accent: '#C0392B',
      items: [menuData[3]],
    },
  },
  {
    left: {
      section: 'Treats',
      accent: '#C85A00',
      items: [menuData[4]],
    },
    right: {
      section: 'Treats',
      accent: '#C85A00',
      items: [menuData[5]],
    },
  },
  {
    left: {
      section: 'Specials',
      accent: '#C0392B',
      items: [menuData[6]],
    },
    right: {
      section: 'Specials',
      accent: '#C0392B',
      items: [menuData[7]],
    },
  },
]

const pageVariants = {
  enterForward: { rotateY: -15, opacity: 0, x: 60, scale: 0.97 },
  enterBackward: { rotateY: 15, opacity: 0, x: -60, scale: 0.97 },
  center: { rotateY: 0, opacity: 1, x: 0, scale: 1 },
  exitForward: { rotateY: 15, opacity: 0, x: -60, scale: 0.97 },
  exitBackward: { rotateY: -15, opacity: 0, x: 60, scale: 0.97 },
}


export default memo(Menu)

function MenuItem({ item, accent, side, index, onAddToCart, showToast }) {
  const handleAdd = () => {
    onAddToCart?.(item.name, item.price350 || item.price || 0)
    showToast(item.name)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.08, duration: 0.5 }}
      whileHover={{
        scale: 1.02,
      }}
      style={{
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          width: '100%',
          aspectRatio: '1',
          borderRadius: 16,
          background: item.bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), rgba(255,255,255,0) 70%)',
            pointerEvents: 'none',
          }}
        />
        {item.image ? (
          <OptimizedPicture
            showSkeleton
            avifSrcSet={item.image.avifSrcSet}
            webpSrcSet={item.image.webpSrcSet}
            sizes="(min-width: 900px) 420px, 86vw"
            src={item.image.src}
            alt={item.name}
            draggable={false}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              position: 'relative',
              zIndex: 1,
            }}
          />
        ) : (
          <span style={{ fontSize: 90, lineHeight: 1, filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.15))', position: 'relative', zIndex: 1 }}>
            {item.emoji}
          </span>
        )}
        {item.badge && (
          <div
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              background: 'rgba(255,255,255,0.95)',
              color: accent,
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: 11,
              padding: '6px 12px',
              borderRadius: 100,
              border: `1.5px solid ${accent}`,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              zIndex: 2,
            }}
          >
            {item.badge}
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center' }}>
        <h3
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 22,
            color: '#1A0E00',
            margin: '0 0 8px 0',
            letterSpacing: '-0.3px',
          }}
        >
          {item.name}
        </h3>

        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            color: 'rgba(26,14,0,0.6)',
            lineHeight: 1.6,
            margin: '0 0 16px 0',
            padding: '0 10px',
          }}
        >
          {item.desc}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          {item.price350 && item.price500 ? (
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div>
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 11,
                    color: 'rgba(26,14,0,0.5)',
                    letterSpacing: 1,
                    marginBottom: 4,
                    textTransform: 'uppercase',
                  }}
                >
                  250 ml
                </div>
                <div
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontWeight: 700,
                    fontSize: 22,
                    color: accent,
                  }}
                >
                  ₵{item.price350}
                </div>
              </div>
              <div
                style={{
                  width: 1,
                  height: 40,
                  background: 'rgba(26,14,0,0.15)',
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 11,
                    color: 'rgba(26,14,0,0.5)',
                    letterSpacing: 1,
                    marginBottom: 4,
                    textTransform: 'uppercase',
                  }}
                >
                  500ml
                </div>
                <div
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontWeight: 700,
                    fontSize: 22,
                    color: accent,
                  }}
                >
                  ₵{item.price500}
                </div>
              </div>
            </div>
          ) : item.price ? (
            <div
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontWeight: 700,
                fontSize: 28,
                color: accent,
              }}
            >
              ₵{item.price}
            </div>
          ) : item.price350 ? (
            <div
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontWeight: 700,
                fontSize: 28,
                color: accent,
              }}
            >
              ₵{item.price350}
            </div>
          ) : (
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16,
                fontStyle: 'italic',
                color: 'rgba(26,14,0,0.5)',
              }}
            >
              Ask us for pricing
            </div>
          )}

          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handleAdd()
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            style={{
              marginTop: 8,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              border: 'none',
              borderRadius: 999,
              padding: '8px 14px',
              background: accent,
              color: '#fff',
              cursor: 'pointer',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: 12,
              boxShadow: '0 6px 18px rgba(0,0,0,0.14)',
            }}
            aria-label={`Add ${item.name} to cart`}
          >
            <IoAddOutline size={16} />
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

function Page({ data, side, pageNumber, onAddToCart, showToast }) {
  return (
    <div
      style={{
        flex: 1,
        background: '#FFFDF7',
        minHeight: 'clamp(450px, 55vh, 600px)',
        padding: '36px 32px',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: side === 'left' ? '16px 0 0 16px' : '0 16px 16px 0',
        boxShadow: side === 'left' ? 'inset -8px 0 24px rgba(0,0,0,0.06)' : 'inset 8px 0 24px rgba(0,0,0,0.06)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          background: `repeating-linear-gradient(
            to bottom,
            transparent,
            transparent 39px,
            rgba(240,117,0,0.04) 39px,
            rgba(240,117,0,0.04) 40px
          )`,
        }}
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 28,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 3,
              height: 28,
              background: data.accent,
              borderRadius: 2,
            }}
          />
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: 11,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: data.accent,
            }}
          >
            {data.section}
          </span>
        </div>

      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        {data.items.map((item, index) => (
          <MenuItem
            key={item.id}
            item={item}
            accent={data.accent}
            side={side}
            index={index}
            onAddToCart={onAddToCart}
            showToast={showToast}
          />
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 20,
          left: 36,
          right: 36,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 13,
            color: 'rgba(26,14,0,0.2)',
          }}
        >
          0{pageNumber}
        </span>

        <div
          style={{
            width: 40,
            height: 1,
            background: 'rgba(26,14,0,0.12)',
          }}
        />

        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 10,
            fontStyle: 'italic',
            color: 'rgba(26,14,0,0.2)',
          }}
        >
          Juice up your day
        </span>
      </div>
    </div>
  )
}

function Menu({ onAddToCart }) {
  const [currentSpread, setCurrentSpread] = useState(0)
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
    window.open(`https://wa.me/233502780785?text=${message}`, '_blank', 'noopener,noreferrer')
  }, [])

  const isMobile = useIsMobile()
  const [cardIndex, setCardIndex] = useState(0)
  const [showSwipeHint, setSwipeHint] = useState(true)

  useEffect(() => {
    if (!isMobile) return
    const t = setTimeout(() => setSwipeHint(false), 3000)
    return () => clearTimeout(t)
  }, [isMobile])

  const allPages = spreads.reduce((acc, spread) => {
    acc.push(spread.left)
    acc.push(spread.right)
    return acc
  }, [])

  const totalCards = allPages.length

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

      {isMobile ? (

      <div style={{
        background: 'linear-gradient(160deg, #1A0E00 0%, #2C1800 60%, #0D0700 100%)',
        padding: '40px 4vw 80px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0px',
        position: 'relative',
        minHeight: '70vh',
      }}>

        <div style={{
          textAlign: 'center',
          marginBottom: '32px',
          width: '100%',
        }}>
          <p style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 600,
            fontSize: '11px',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            color: 'rgba(255,217,61,0.7)',
            marginBottom: '8px',
          }}>
            Nibble Nation
          </p>
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '48px',
            color: 'white',
            lineHeight: 0.9,
          }}>
            Our Menu
          </h2>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '13px',
            color: 'rgba(255,255,255,0.4)',
            marginTop: '8px',
          }}>
            Handcrafted fresh daily at Pentagon Hostel, UG
          </p>
        </div>

        <div style={{
          width: 'min(400px, 92vw)',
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
                padding: '28px 24px 72px',
                minHeight: '460px',
                boxShadow: '0 24px 64px rgba(26,14,0,0.22)',
                overflow: 'hidden',
                cursor: 'grab',
              }}
            >

              <div style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '24px',
                background: `repeating-linear-gradient(
                  to bottom,
                  transparent,
                  transparent 39px,
                  rgba(240,117,0,0.04) 39px,
                  rgba(240,117,0,0.04) 40px
                )`,
                pointerEvents: 'none',
              }} />

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '20px',
                position: 'relative',
                zIndex: 1,
              }}>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  <div style={{
                    width: '3px',
                    height: '22px',
                    background: allPages[cardIndex].accent,
                    borderRadius: '2px',
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: '10px',
                    letterSpacing: '3px',
                    textTransform: 'uppercase',
                    color: allPages[cardIndex].accent,
                  }}>
                    {allPages[cardIndex].section}
                  </span>
                </div>

                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  opacity: 0.12,
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}>
                  <div style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: '#C0392B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <span style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: '5px',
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
                    fontSize: '6px',
                    color: '#1A0E00',
                    marginTop: '3px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                  }}>
                    Nibble Nation
                  </span>
                </div>
              </div>

              <div style={{ position: 'relative', zIndex: 1 }}>
                {allPages[cardIndex].items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.15 + index * 0.07,
                      duration: 0.32,
                    }}
                    onClick={() => {
                      onAddToCart(
                        item.name,
                        item.price350 || item.price || 0
                      )
                      showToast(item.name)
                    }}
                    whileTap={{ backgroundColor: 'rgba(240,117,0,0.05)' }}
                    style={{
                      padding: '14px 0',
                      borderBottom: '1px solid rgba(26,14,0,0.07)',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      cursor: 'pointer',
                      borderRadius: '8px',
                    }}
                  >
                    <div style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '14px',
                      background: item.bg,
                      flexShrink: 0,
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '22px',
                    }}>
                      {item.image ? (
                        <img
                          src={item.image.src}
                          alt={item.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center',
                            display: 'block',
                          }}
                          onError={(e) => {
                            e.target.style.display = 'none'
                          }}
                        />
                      ) : (
                        item.emoji
                      )}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>

                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '8px',
                      }}>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <span style={{
                            fontFamily: "'Syne', sans-serif",
                            fontWeight: 700,
                            fontSize: '14px',
                            color: '#1A0E00',
                            display: 'block',
                          }}>
                            {item.name}
                          </span>
                          {item.badge && (
                            <span style={{
                              display: 'inline-block',
                              marginTop: '3px',
                              background: 'rgba(240,117,0,0.1)',
                              color: 'var(--orange)',
                              fontFamily: "'Syne', sans-serif",
                              fontWeight: 700,
                              fontSize: '9px',
                              padding: '2px 7px',
                              borderRadius: '100px',
                              border: '1px solid rgba(240,117,0,0.2)',
                            }}>
                              {item.badge}
                            </span>
                          )}
                        </div>

                        <div style={{ textAlign: 'right', flexShrink: 0 }}>
                          {item.price350 && item.price500 ? (
                            <>
                              <div style={{
                                fontFamily: "'Syne', sans-serif",
                                fontWeight: 800,
                                fontSize: '15px',
                                color: allPages[cardIndex].accent,
                                lineHeight: 1,
                              }}>
                                ₵{item.price350}
                              </div>
                              <div style={{
                                fontFamily: "'DM Sans', sans-serif",
                                fontSize: '10px',
                                color: 'rgba(26,14,0,0.4)',
                                marginTop: '2px',
                              }}>
                                / ₵{item.price500}
                              </div>
                            </>
                          ) : item.isCombo ? (
                            <div style={{
                              fontFamily: "'Syne', sans-serif",
                              fontWeight: 800,
                              fontSize: '15px',
                              color: allPages[cardIndex].accent,
                            }}>
                              ₵{item.price}
                            </div>
                          ) : item.price350 ? (
                            <div style={{
                              fontFamily: "'Syne', sans-serif",
                              fontWeight: 800,
                              fontSize: '15px',
                              color: allPages[cardIndex].accent,
                            }}>
                              ₵{item.price350}
                            </div>
                          ) : (
                            <div style={{
                              fontFamily: "'DM Sans', sans-serif",
                              fontSize: '12px',
                              fontStyle: 'italic',
                              color: 'rgba(26,14,0,0.4)',
                            }}>
                              Ask us
                            </div>
                          )}
                        </div>
                      </div>

                      <p style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '12px',
                        color: 'rgba(26,14,0,0.5)',
                        lineHeight: 1.55,
                        marginTop: '4px',
                      }}>
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div style={{
                position: 'absolute',
                bottom: '18px',
                left: '24px',
                right: '24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 1,
              }}>
                <span style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '13px',
                  color: 'rgba(26,14,0,0.18)',
                }}>
                  0{cardIndex + 1}
                </span>
                <div style={{
                  width: '36px',
                  height: '1px',
                  background: 'rgba(26,14,0,0.1)',
                }} />
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '10px',
                  fontStyle: 'italic',
                  color: 'rgba(26,14,0,0.18)',
                }}>
                  Juice up your day
                </span>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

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
                fontSize: '12px',
              }}
            >
              <IoChevronBack size={13} />
              swipe to browse
              <IoChevronForward size={13} />
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          marginTop: '24px',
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
              width: '44px',
              height: '44px',
              borderRadius: '50%',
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
              border: 'none',
            }}
          >
            <IoChevronBack size={20} />
          </motion.button>

          <div style={{
            display: 'flex',
            gap: '6px',
            alignItems: 'center',
          }}>
            {allPages.map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  width: i === cardIndex ? '24px' : '6px',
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
                  height: '6px',
                  borderRadius: '3px',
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
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: cardIndex === totalCards - 1
                ? 'rgba(255,255,255,0.04)'
                : 'rgba(255,255,255,0.1)',
              color: cardIndex === totalCards - 1
                ? 'rgba(255,255,255,0.2)'
                : 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: cardIndex === totalCards - 1
                ? 'not-allowed'
                : 'pointer',
              backdropFilter: 'blur(8px)',
              border: 'none',
            }}
          >
            <IoChevronForward size={20} />
          </motion.button>
        </div>

        <p style={{
          textAlign: 'center',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '11px',
          color: 'rgba(255,255,255,0.3)',
          marginTop: '10px',
          letterSpacing: '1px',
        }}>
          {cardIndex + 1} of {totalCards}
        </p>

      </div>

      ) : (

      <section
        style={{
          background: 'linear-gradient(160deg, #1A0E00 0%, #2C1800 60%, #0D0700 100%)',
          minHeight: '100vh',
          padding: '80px 4vw 60px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '32px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
            opacity: 0.4,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600,
              fontSize: 11,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: 'rgba(255,217,61,0.7)',
              marginBottom: 6,
            }}
          >
            Nibble Nation
          </div>
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 42,
              color: 'white',
              marginBottom: 6,
            }}
          >
            Our Menu
          </div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              color: 'rgba(255,255,255,0.4)',
            }}
          >
            Handcrafted fresh daily at Pentagon Hostel, UG
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            width: 'min(900px, 90vw)',
            display: 'flex',
            zIndex: 1,
          }}
        >
          <div
            style={{
              position: 'absolute',
              bottom: -24,
              left: '5%',
              right: '5%',
              height: 40,
              background: 'rgba(0,0,0,0.5)',
              filter: 'blur(24px)',
              borderRadius: '50%',
            }}
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSpread}
              custom={direction}
              variants={pageVariants}
              initial={direction > 0 ? 'enterForward' : 'enterBackward'}
              animate="center"
              exit={direction > 0 ? 'exitForward' : 'exitBackward'}
              transition={{
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1],
              }}
              style={{
                display: 'flex',
                width: '100%',
                transformStyle: 'preserve-3d',
                perspective: '1200px',
              }}
            >
              <Page
                data={spreads[currentSpread].left}
                side="left"
                pageNumber={currentSpread * 2 + 1}
                onAddToCart={onAddToCart}
                showToast={showToast}
              />

              <div
                style={{
                  width: 3,
                  background: 'linear-gradient(to bottom, #3D2200, #7B4A00, #3D2200)',
                  boxShadow: '0 0 20px rgba(0,0,0,0.8), 2px 0 8px rgba(0,0,0,0.4)',
                  zIndex: 10,
                  alignSelf: 'stretch',
                }}
              />

              <Page
                data={spreads[currentSpread].right}
                side="right"
                pageNumber={currentSpread * 2 + 2}
                onAddToCart={onAddToCart}
                showToast={showToast}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 14,
            marginTop: '24px',
            zIndex: 1,
            position: 'relative',
          }}
        >
          <motion.button
            whileHover={{ scale: 1.06, x: -3 }}
            whileTap={{ scale: 0.94 }}
            disabled={currentSpread === 0}
            onClick={() => {
              setDirection(-1)
              setCurrentSpread((p) => p - 1)
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: currentSpread === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(8px)',
              border: '1.5px solid rgba(255,255,255,0.12)',
              borderRadius: '100px',
              padding: '12px 24px',
              color: currentSpread === 0 ? 'rgba(255,255,255,0.2)' : 'white',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600,
              fontSize: '14px',
              cursor: currentSpread === 0 ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
            }}
          >
            <IoChevronBack size={18} />
            Prev Page
          </motion.button>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {spreads.map((_, i) => (
              <motion.button
                key={i}
                type="button"
                aria-label={`Go to page ${i + 1}`}
                aria-current={i === currentSpread ? 'page' : undefined}
                animate={{
                  width: i === currentSpread ? '28px' : '8px',
                  background: i === currentSpread ? '#FFD93D' : 'rgba(255,255,255,0.25)',
                }}
                style={{
                  height: '8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  border: 'none',
                  padding: 0,
                }}
                onClick={() => {
                  setDirection(i > currentSpread ? 1 : -1)
                  setCurrentSpread(i)
                }}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.06, x: 3 }}
            whileTap={{ scale: 0.94 }}
            disabled={currentSpread === spreads.length - 1}
            onClick={() => {
              setDirection(1)
              setCurrentSpread((p) => p + 1)
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: currentSpread === spreads.length - 1 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(8px)',
              border: '1.5px solid rgba(255,255,255,0.12)',
              borderRadius: '100px',
              padding: '12px 24px',
              color: currentSpread === spreads.length - 1 ? 'rgba(255,255,255,0.2)' : 'white',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600,
              fontSize: '14px',
              cursor: currentSpread === spreads.length - 1 ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
            }}
          >
            Next Page
            <IoChevronForward size={18} />
          </motion.button>
        </div>
      </section>
      )}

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
              Spring Rolls + Samosa
            </div>
            <div style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700, fontSize: 54, lineHeight: 1, color: 'var(--orange)' }}>
              ₵30 Only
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
              Pack of 7 spring rolls + pack of 6 samosas — the ultimate combo.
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
            Call 0502780785 or 0247103037 — or order via Snapchat: ella.xion / joihr2020
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button
              type="button"
              onClick={() => {
                window.location.href = 'tel:0502780785'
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
