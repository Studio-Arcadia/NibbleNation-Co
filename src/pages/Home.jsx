import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { IoBagHandleOutline, IoChevronForward, IoLogoWhatsapp } from 'react-icons/io5'
import { NavLink } from 'react-router-dom'

import ResponsiveImage from '../components/ResponsiveImage.jsx'
import { SITE } from '../content/site.js'
import useMediaQuery from '../hooks/useMediaQuery.js'
import { reveal } from '../hooks/useReveal.js'
import { blobImages, productImages, whyImages } from '../imageSources.js'


const slides = [
  {
    id: 1,
    eyebrow: 'Fresh Daily',
    title: ['Pine', 'Fusion'],
    subtitle:
      'Pineapple and ginger blended to perfection. Fresh, zesty, and naturally energizing, made every morning just for you.',
    price: '250 ml — ₵10  |  500ml — ₵20',
    image: productImages.pineFusion,
    fallbackEmoji: '🥤',
    bg: 'linear-gradient(135deg, #E06500 0%, #FF9500 60%, #FFB347 100%)',
    blob1: blobImages.pineapple,
    blob2: blobImages.ginger,
  },
  {
    id: 2,
    eyebrow: 'Crispy Treats',
    title: ['Spring', 'Rolls'],
    subtitle:
      'Golden, crispy spring rolls filled with rich, savory goodness. Comes in a pack of 7, perfect for a quick bite anytime.',
    price: 'Pack of 7 — ₵30 ',
    image: productImages.springRolls,
    fallbackEmoji: '🥟',
    bg: 'linear-gradient(135deg, #9B2D00 0%, #D94F00 50%, #FF7A3D 100%)',
    blob1: blobImages.mincedMeat,
    blob2: blobImages.uncookedRolls,
  },
  {
    id: 3,
    eyebrow: 'Tropical Bliss',
    title: ['Mango', 'Ecstasy'],
    subtitle:
      'Ripe mango meets fresh ginger in the most luxurious tropical juice blend. Pure ecstasy in a bottle.',
    price: '250 ml — ₵10  |  500ml — ₵20',
    image: productImages.mangoEcstasy,
    fallbackEmoji: '🥭',
    bg: 'linear-gradient(135deg, #C07000 0%, #F0A000 55%, #FFD93D 100%)',
    blob1: blobImages.mango,
    blob2: blobImages.mint,
  },
  {
    id: 4,
    eyebrow: 'Fan Favourite',
    title: ['Crispy', 'Samosa'],
    subtitle:
      'Flaky, golden samosas with a perfectly spiced filling. Comes in a pack of 6, a true UG campus favorite.',
    price: 'Pack of 6 — ₵30 ',
    image: productImages.samosa,
    fallbackEmoji: '🫔',
    bg: 'linear-gradient(135deg, #2E1A00 0%, #7B3F00 50%, #C47A00 100%)',
    blob1: blobImages.friedSamosa,
    blob2: blobImages.mincedMeat,
  },
]

const marqueeItems = [
  'Pine Fusion',
  'Mango Ecstasy',
  'Pine Mist',
  'Floral Elixir',
  'Kenkey Puree',
  'Spring Rolls',
  'Samosa',
  'MashKe',
  'Sobolo',
]

const whyItems = [
  {
    image: whyImages.natural,
    emoji: '🌿',
    title: '100% Natural',
    desc: 'No preservatives, no shortcuts. Just real fruit, freshly blended every morning.',
  },
  {
    image: whyImages.fresh,
    emoji: '⚡',
    title: 'Made Fresh Daily',
    desc: 'Every batch prepared on-site at Pent Block A so you always get peak freshness.',
  },
  {
    image: whyImages.delivery,
    emoji: '🚀',
    title: 'Campus Delivery',
    desc: 'Order via WhatsApp or call and we bring it straight to your door at Pentagon.',
  },
]

const menuPreviewItems = [
  {
    image: productImages.pineFusion,
    fallbackEmoji: '🍍',
    name: 'Pine Fusion',
    price: '₵10 / ₵20',
    grad: 'linear-gradient(135deg,#FFF3CD,#FFD93D)',
  },
  {
    image: productImages.mangoEcstasy,
    fallbackEmoji: '🥭',
    name: 'Mango Ecstasy',
    price: '₵10 / ₵20',
    grad: 'linear-gradient(135deg,#FFF0CC,#FFB347)',
  },
  {
    image: productImages.springRolls,
    fallbackEmoji: '🥟',
    name: 'Spring Rolls',
    price: '₵30 combo',
    grad: 'linear-gradient(135deg,#FFF0E0,#FFB870)',
  },
  {
    image: productImages.samosa,
    fallbackEmoji: '🫔',
    name: 'Samosa',
    price: '₵30 combo',
    grad: 'linear-gradient(135deg,#FFF3E0,#FFC97A)',
  },
]

/** Strong ease-out for UI motion; every transition here stays under 300 ms. */
const EASE_OUT = [0.23, 1, 0.32, 1]
const QUICK = { duration: 0.26, ease: EASE_OUT }

const WHATSAPP_ORDER = `${SITE.whatsapp}?text=${encodeURIComponent("Hi Nibble Nation! I'd like to place an order.")}`

/** "Order on WhatsApp", beside every Order Now. tone: 'light' on orange, 'dark' on yellow. */
function WhatsAppLink({ tone = 'light' }) {
  const light = tone === 'light'
  return (
    <motion.a
      href={WHATSAPP_ORDER}
      target="_blank"
      rel="noopener noreferrer"
      whileTap={{ scale: 0.97 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        height: 52,
        padding: '0 20px',
        borderRadius: 100,
        border: light ? '1.5px solid rgba(255,255,255,0.7)' : 'none',
        background: light ? 'rgba(26,14,0,0.18)' : 'var(--dark)',
        color: 'white',
        fontFamily: "'Inter', sans-serif",
        fontWeight: 700,
        fontSize: 15,
        textDecoration: 'none',
      }}
    >
      <IoLogoWhatsapp size={20} aria-hidden="true" />
      Order on WhatsApp
    </motion.a>
  )
}

function Home({ onOrderClick }) {
  const isLgUp = useMediaQuery('(min-width: 900px)')
  const isMdUp = useMediaQuery('(min-width: 760px)')
  const isXlUp = useMediaQuery('(min-width: 1100px)')

  const showVisuals = isLgUp
  const baseProductScale = 1.8

  const [current, setCurrent] = useState(0)

  const shouldReduceMotion = useReducedMotion()
  // One breakpoint: below 900px the hero stacks (text, then the photo), so tablets get the photo too.
  const isMobile = !isLgUp
  const touchStartX = useRef(0)
  // The first slide is on screen when the page arrives (prerendered): it never waits for an entrance.
  const [changed, setChanged] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [tabHidden, setTabHidden] = useState(false)
  const paused = hovered || focused || tabHidden || shouldReduceMotion

  const slide = slides[current]
  const isHeroFocusSlide = slide.id === 1 || slide.id === 3
  const productScale = isHeroFocusSlide ? 2 : baseProductScale
  const blobScale = 0.75
  const blob1Size = (isHeroFocusSlide ? 240 : 200) * blobScale
  const blob2Size = (isHeroFocusSlide ? 180 : 150) * blobScale

  const priceParts = slide.price.split('|').map((p) => p.trim()).filter(Boolean)
  const renderPricePart = (part) => {
    const parts = part.split('—').map((s) => s.trim()).filter(Boolean)
    const left = parts[0]
    const right = parts.slice(1).join(' — ')

    if (!right) {
      return (
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: 13,
            color: 'white',
            letterSpacing: '0.2px',
          }}
        >
          {left}
        </span>
      )
    }

    return (
      <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 6 }}>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: 12,
            color: 'rgba(255,255,255,0.78)',
            letterSpacing: '0.2px',
          }}
        >
          {left}
        </span>
        <span
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontWeight: 700,
            fontSize: 15,
            color: 'white',
            letterSpacing: '0.2px',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {right}
        </span>
      </span>
    )
  }

  // WCAG 2.2.2: the slides only advance on their own while nobody is reading them.
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    if (paused) return undefined
    const id = window.setInterval(() => {
      setChanged(true)
      setCurrent((c) => (c + 1) % slides.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [paused])

  const heroGoTo = useCallback((index) => {
    setChanged(true)
    setCurrent(((index % slides.length) + slides.length) % slides.length)
  }, [])

  const contentVariants = useMemo(() => ({ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }), [])

  const itemVariants = useMemo(
    () => ({ hidden: { x: -12, opacity: 0 }, show: { x: 0, opacity: 1, transition: QUICK } }),
    [],
  )

  return (
    <>
      <section
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
        }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          const diff = touchStartX.current - e.changedTouches[0].clientX
          if (Math.abs(diff) > 50) {
            diff > 0
              ? heroGoTo(current + 1)
              : heroGoTo(current - 1)
          }
        }}
        style={{
          minHeight: '100vh',
          height: isMobile ? '100svh' : '100dvh',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? 'flex-start' : 'center',
        }}
      >
      <AnimatePresence>
        <motion.div
          key={current}
          initial={changed ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          style={{ position: 'absolute', inset: 0, background: slide.bg, zIndex: 0 }}
        />
      </AnimatePresence>

      {showVisuals && (
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
          }}
        >
        <motion.div
          key={`${current}-blob1`}
          initial={changed ? { opacity: 0, x: -12 } : false}
          animate={{ opacity: 0.85, x: 0 }}
          transition={QUICK}
          style={{
            position: 'absolute',
            width: blob1Size,
            height: blob1Size,
            top: '5%',
            right: '22%',
            borderRadius: '50%',
            filter: 'none',
            boxShadow: '0 30px 90px rgba(0,0,0,0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255,255,255,0.08)',
            border: '1.5px solid rgba(255,255,255,0.18)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            overflow: 'hidden',
          }}
        >
          <ResponsiveImage
            image={slide.blob1}
            sizes={`${Math.round(blob1Size)}px`}
            alt=""
            draggable={false}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            style={{
              width: '92%',
              height: '92%',
              objectFit: 'contain',
              filter: 'drop-shadow(0 18px 46px rgba(0,0,0,0.25))',
              userSelect: 'none',
              transform: 'none',
            }}
          />
        </motion.div>
        <motion.div
          key={`${current}-blob2`}
          initial={changed ? { opacity: 0, x: 12 } : false}
          animate={{ opacity: 0.85, x: 0 }}
          transition={QUICK}
          style={{
            position: 'absolute',
            width: blob2Size,
            height: blob2Size,
            bottom: '10%',
            left: '36%',
            borderRadius: '50%',
            filter: 'none',
            boxShadow: '0 30px 90px rgba(0,0,0,0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255,255,255,0.08)',
            border: '1.5px solid rgba(255,255,255,0.18)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            overflow: 'hidden',
          }}
        >
          <ResponsiveImage
            image={slide.blob2}
            sizes={`${Math.round(blob2Size)}px`}
            alt=""
            draggable={false}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            style={{
              width: '92%',
              height: '92%',
              objectFit: 'contain',
              filter: 'drop-shadow(0 18px 46px rgba(0,0,0,0.25))',
              userSelect: 'none',
              transform: 'none',
            }}
          />
        </motion.div>
        </motion.div>
      )}

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '4vw',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(100px, 18vw, 220px)',
          color: 'rgba(255,255,255,0.07)',
          letterSpacing: -4,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        {String(slide.id).padStart(2, '0')}
      </div>

      <motion.div
        key={`content-${current}`}
        variants={contentVariants}
        initial={changed ? 'hidden' : false}
        animate="show"
        style={{
          position: 'relative',
          zIndex: 3,
          padding: isMobile ? '100px 6vw 24px' : '0 6vw',
          width: isMobile ? '100%' : (showVisuals ? '55%' : '100%'),
          maxWidth: showVisuals ? undefined : 620,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          height: isMobile ? 'auto' : '100%',
        }}
      >
        <motion.div variants={itemVariants}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 999,
              padding: '6px 16px',
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: 'white',
              marginBottom: 20,
            }}
          >
            <span style={{ width: 6, height: 6, background: '#FFD93D', borderRadius: '50%' }} />
            {slide.eyebrow}
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(52px, 8vw, 110px)',
            lineHeight: 0.9,
            color: 'white',
            letterSpacing: 1,
            marginBottom: 16,
            textShadow: '0 4px 32px rgba(0,0,0,0.2)',
          }}
        >
          {slide.title[0]}
          <br />
          {slide.title[1]}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          style={{
            fontSize: 'clamp(14px, 1.8vw, 18px)',
            color: 'rgba(255,255,255,0.85)',
            maxWidth: 380,
            lineHeight: 1.65,
            marginBottom: 24,
          }}
        >
          {slide.subtitle}
        </motion.p>

        <motion.div variants={itemVariants}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1.5px solid rgba(255,255,255,0.35)',
              borderRadius: '100px',
              padding: '8px 18px',
              marginBottom: '28px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.10)',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#FFD93D',
                flexShrink: 0,
              }}
            />
            <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 12 }}>
              {priceParts.map((part, index) => (
                <span key={`${part}-${index}`} style={{ display: 'inline-flex', alignItems: 'baseline' }}>
                  {renderPricePart(part)}
                  {index < priceParts.length - 1 && (
                    <span
                      aria-hidden="true"
                      style={{
                        width: 1,
                        height: 14,
                        margin: '0 12px',
                        background: 'rgba(255,255,255,0.28)',
                        borderRadius: 999,
                      }}
                    />
                  )}
                </span>
              ))}
            </span>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <motion.button
            type="button"
            onClick={() => onOrderClick?.()}
            initial="rest"
            animate="rest"
            whileHover="hover"
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'white',
              color: 'var(--orange-deep)',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '15px',
              padding: '0 8px 0 20px',
              borderRadius: '100px',
              border: 'none',
              cursor: 'pointer',
              height: '52px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
            }}
          >
            Order Now
            <motion.span
              variants={{
                rest: { backgroundColor: 'var(--orange)' },
                hover: { backgroundColor: 'var(--orange-deep)' },
              }}
              transition={{ duration: 0.18 }}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'var(--orange)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                flexShrink: 0,
              }}
            >
              <IoBagHandleOutline size={18} />
            </motion.span>
          </motion.button>
          <WhatsAppLink />
        </motion.div>
      </motion.div>

      {(showVisuals || isMobile) && (
        <AnimatePresence>
          <motion.div
            key={current}
            initial={changed ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={QUICK}
            style={isMobile ? {
              position: 'relative',
              width: '100%',
              height: 'clamp(200px, 38vh, 440px)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              marginTop: 'auto',
              paddingBottom: '60px',
              zIndex: 2,
              pointerEvents: 'none',
            } : {
              position: 'absolute',
              right: '6vw',
              bottom: 0,
              width: '52%',
              height: '100%',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          >
            <ResponsiveImage
              imgAs={motion.img}
              image={slide.image}
              sizes="(min-width: 900px) min(70vw, 1000px), 60vw"
              alt={slide.title.join(' ')}
              draggable={false}
              priority={current === 0}
              onError={(e) => {
                const img = e.currentTarget
                img.style.display = 'none'
                const fallback = img.closest?.('picture')?.nextElementSibling
                if (fallback && fallback instanceof HTMLElement) fallback.style.display = 'flex'
              }}
              style={{
                position: 'relative',
                zIndex: 1,
                width: isMobile
                  ? 'clamp(180px, 60vw, 420px)'
                  : 'clamp(280px, 42vw, 560px)',
                height: isMobile
                  ? 'clamp(180px, 35vh, 420px)'
                  : 'clamp(280px, 52vh, 600px)',
                objectFit: 'contain',
                objectPosition: 'bottom center',
                filter: isMobile
                  ? 'drop-shadow(0 8px 20px rgba(0,0,0,0.2))'
                  : 'drop-shadow(-24px 24px 48px rgba(0,0,0,0.3))',
                userSelect: 'none',
                WebkitUserDrag: 'none',
                transformOrigin: 'center bottom',
              }}
              initial={false}
              animate={{ scale: isMobile ? 1 : productScale }}
              transition={QUICK}
            />

            <div
              style={{
                display: 'none',
                fontSize: 'clamp(160px, 26vw, 340px)',
                alignItems: 'flex-end',
                justifyContent: 'center',
                height: '100%',
                filter: 'drop-shadow(-20px 20px 48px rgba(0,0,0,0.2))',
              }}
            >
              {slide.fallbackEmoji}
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Controls removed — auto-advance only */}
    </section>

    {/* SECTION A — Marquee strip */}
    <div style={{ background: 'var(--orange)', padding: '14px 0', overflow: 'hidden', whiteSpace: 'nowrap' }}>
      <div>
        <motion.div
          animate={shouldReduceMotion ? { x: '0%' } : { x: ['0%', '-50%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          style={{ width: '200%', display: 'flex', alignItems: 'center' }}
        >
          {[...marqueeItems, ...marqueeItems].map((name, index) => (
            <div key={`${name}-${index}`} style={{ display: 'flex', alignItems: 'center', flex: '0 0 auto' }}>
              <span
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 20,
                  letterSpacing: 2,
                  color: 'white',
                  padding: '0 28px',
                }}
              >
                {name}
              </span>
              <span
                aria-hidden="true"
                style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--yellow)' }}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>

    {/* SECTION B — Why Nibble Nation */}
    <section style={{ background: 'white', padding: '80px 6vw' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isLgUp ? 'repeat(3, 1fr)' : '1fr',
            gap: 32,
          }}
        >
          {whyItems.map((item, index) => (
            <div
              key={item.title}
              style={{
                background: 'var(--cream)',
                borderRadius: 24,
                padding: '34px 28px',
                border: '1px solid var(--border)',
                minHeight: 260,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  width: 76,
                  height: 76,
                  background: 'rgba(240,117,0,0.1)',
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  border: '1px solid rgba(240,117,0,0.18)',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <ResponsiveImage
                  showSkeleton
                  skeletonStyle={{ borderRadius: '50%' }}
                  image={item.image}
                  sizes="76px"
                  alt=""
                  width={76}
                  height={76}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  onError={(e) => {
                    const img = e.currentTarget
                    img.style.display = 'none'
                    const fallback = img.closest?.('picture')?.nextElementSibling
                    if (fallback && fallback instanceof HTMLElement) fallback.style.display = 'block'
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    userSelect: 'none',
                    WebkitUserDrag: 'none',
                    transform: 'scale(1.02)',
                  }}
                />
                <span style={{ display: 'none', fontSize: 40, lineHeight: 1 }}>{item.emoji}</span>
              </div>
              <h3
                style={{
                  marginTop: 16,
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                  color: 'var(--dark)',
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  marginTop: 10,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  color: 'var(--text-muted)',
                  lineHeight: 1.7,
                  marginBottom: 0,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* SECTION C — Teaser menu preview */}
    <section style={{ background: 'var(--cream)', padding: '100px 6vw 120px' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 18,
            marginBottom: 26,
          }}
        >
          <div>
            <div>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: 13,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  color: 'var(--orange-deep)',
                  marginBottom: 10,
                }}
              >
                Our Menu
              </div>
            </div>
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontStyle: 'italic',
                  fontWeight: 700,
                  fontSize: 'clamp(54px, 6vw, 92px)',
                  lineHeight: 0.95,
                  letterSpacing: '-0.6px',
                  color: 'var(--dark)',
                }}
              >
                Taste Everything.
              </h2>
            </div>
          </div>

          <div>
            <NavLink to="/menu" className="nn-press" style={{ textDecoration: 'none', display: 'inline-block', borderRadius: 100 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                border: '2px solid var(--orange-deep)',
                color: 'var(--orange-deep)',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: '14px',
                padding: '12px 22px',
                borderRadius: '100px',
                cursor: 'pointer',
                }}
              >
                View Full Menu
                <IoChevronForward size={16} className="nn-nudge" aria-hidden="true" />
              </div>
            </NavLink>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isXlUp ? 'repeat(4, minmax(0, 1fr))' : isMdUp ? 'repeat(2, 1fr)' : '1fr',
            gap: 22,
          }}
        >
          {menuPreviewItems.map((item, index) => (
            <NavLink
              key={item.name}
              to="/menu"
              {...reveal(index)}
              className="nn-card nn-press"
              style={{
                display: 'block',
                textDecoration: 'none',
                width: '100%',
                background: 'white',
                borderRadius: 24,
                overflow: 'hidden',
                border: '1px solid rgba(240,117,0,0.14)',
                boxShadow: '0 16px 46px rgba(26,14,0,0.08)',
                minHeight: 320,
              }}
            >
              <div
                style={{
                  height: 200,
                  background: item.grad,
                  display: 'grid',
                  placeItems: 'center',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 55%)',
                  }}
                />
                <ResponsiveImage
                  showSkeleton
                  image={item.image}
                  sizes="184px"
                  alt={item.name}
                  width={184}
                  height={184}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  onError={(e) => {
                    const img = e.currentTarget
                    img.style.display = 'none'
                    const fallback = img.closest?.('picture')?.nextElementSibling
                    if (fallback && fallback instanceof HTMLElement) fallback.style.display = 'block'
                  }}
                  style={{
                    width: 184,
                    height: 184,
                    objectFit: 'contain',
                    userSelect: 'none',
                    WebkitUserDrag: 'none',
                    filter: 'drop-shadow(0 22px 46px rgba(0,0,0,0.18))',
                    transform: 'translateY(12px)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                />
                <span style={{ display: 'none', fontSize: 64, lineHeight: 1, position: 'relative', zIndex: 1 }}>
                  {item.fallbackEmoji}
                </span>
              </div>
              <div style={{ padding: '20px 20px 22px' }}>
                <h3
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontWeight: 700,
                    fontSize: 22,
                    color: 'var(--dark)',
                    lineHeight: 1.05,
                  }}
                >
                  {item.name}
                </h3>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: "'Dancing Script', cursive",
                    fontWeight: 700,
                    fontSize: 26,
                    color: 'var(--orange-deep)',
                    lineHeight: 1,
                  }}
                >
                  {item.price}
                </div>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </section>

    {/* SECTION D — Order CTA banner */}
    <section style={{ background: 'var(--yellow)', padding: '72px 6vw' }}>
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
        <div style={{ flex: '1 1 420px' }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", color: 'var(--dark)', lineHeight: 0.9 }}>
            <h2 style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 400 }}>
              Ready to <span style={{ color: 'var(--orange-deep)' }}>Order?</span>
            </h2>
            <div style={{ fontSize: 'clamp(20px, 3vw, 36px)', marginTop: 10 }}>
              We&apos;re at Pent Block A
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <motion.button
            type="button"
            onClick={() => onOrderClick?.()}
            initial="rest"
            animate="rest"
            whileHover="hover"
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              border: 'none',
              cursor: 'pointer',
              borderRadius: '100px',
              background: 'white',
              color: 'var(--orange-deep)',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '15px',
              padding: '0 8px 0 20px',
              height: '52px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
            }}
          >
            Order Now
            <motion.span
              variants={{
                rest: { backgroundColor: 'var(--orange)' },
                hover: { backgroundColor: 'var(--orange-deep)' },
              }}
              transition={{ duration: 0.18 }}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'var(--orange)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                flexShrink: 0,
              }}
            >
              <IoBagHandleOutline size={18} />
            </motion.span>
          </motion.button>
          <WhatsAppLink tone="dark" />
        </div>
      </div>
    </section>
    </>
  )
}

export default memo(Home)
