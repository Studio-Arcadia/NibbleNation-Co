import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { IoBagHandleOutline, IoChevronForward } from 'react-icons/io5'
import { NavLink } from 'react-router-dom'

import OptimizedPicture from '../components/OptimizedPicture.jsx'
import useMediaQuery from '../hooks/useMediaQuery.js'
import { blobImages, productImages, whyImages } from '../assets/imageSources.js'


const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 700)
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth <= 700)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return isMobile
}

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

const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 48 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay },
})

function Home({ onOrderClick }) {
  const isLgUp = useMediaQuery('(min-width: 900px)')
  const isMdUp = useMediaQuery('(min-width: 760px)')
  const isXlUp = useMediaQuery('(min-width: 1100px)')

  const showVisuals = isLgUp
  const baseProductScale = 1.8

  const [current, setCurrent] = useState(0)

  const shouldReduceMotion = useReducedMotion()
  const isMobile = useIsMobile()
  const heroRef = useRef(null)
  const touchStartX = useRef(0)
  const rafRef = useRef(0)
  const pointerClientRef = useRef({ x: 0, y: 0 })

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const pointerXSmooth = useSpring(pointerX, { stiffness: 120, damping: 22 })
  const pointerYSmooth = useSpring(pointerY, { stiffness: 120, damping: 22 })
  const tiltY = useTransform(pointerXSmooth, (v) => v * 8)
  const tiltX = useTransform(pointerYSmooth, (v) => v * -5)
  const productX = useTransform(pointerXSmooth, (v) => v * -22)
  const productY = useTransform(pointerYSmooth, (v) => v * -14)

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

  const updatePointer = useCallback(() => {
    rafRef.current = 0
    const el = heroRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const cx = (pointerClientRef.current.x - rect.left) / rect.width - 0.5
    const cy = (pointerClientRef.current.y - rect.top) / rect.height - 0.5

    pointerX.set(cx)
    pointerY.set(cy)
  }, [pointerX, pointerY])

  const resetPointer = useCallback(() => {
    pointerX.set(0)
    pointerY.set(0)
  }, [pointerX, pointerY])

  const handlePointerMove = useCallback(
    (e) => {
      if (!showVisuals || shouldReduceMotion) return
      pointerClientRef.current.x = e.clientX
      pointerClientRef.current.y = e.clientY
      if (rafRef.current) return
      rafRef.current = window.requestAnimationFrame(updatePointer)
    },
    [showVisuals, shouldReduceMotion, updatePointer],
  )

  const handlePointerLeave = useCallback(() => {
    resetPointer()
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
  }, [resetPointer])

  useEffect(() => {
    if (!showVisuals || shouldReduceMotion) resetPointer()
  }, [resetPointer, shouldReduceMotion, showVisuals])

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [])

  const heroGoTo = useCallback((index) => {
    setCurrent(((index % slides.length) + slides.length) % slides.length)
  }, [])

  const contentVariants = useMemo(
    () => ({
      hidden: {},
      show: {
        transition: { staggerChildren: 0.08 },
      },
    }),
    [],
  )

  const itemVariants = useMemo(
    () => ({
      hidden: { x: -30, opacity: 0 },
      show: { x: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
    }),
    [],
  )

  return (
    <>
      <section
        ref={heroRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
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
            transformStyle: 'preserve-3d',
            perspective: 1000,
            rotateY: shouldReduceMotion ? 0 : tiltY,
            rotateX: shouldReduceMotion ? 0 : tiltX,
            willChange: 'transform',
          }}
        >
        <motion.div
          key={`${current}-blob1`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 0.85, x: 0 }}
          transition={{ duration: 0.8 }}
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
          <OptimizedPicture
            avifSrcSet={slide.blob1.avifSrcSet}
            webpSrcSet={slide.blob1.webpSrcSet}
            sizes={`${Math.round(blob1Size)}px`}
            src={slide.blob1.src}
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
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 0.85, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'absolute',
            width: blob2Size,
            height: blob2Size,
            bottom: '14%',
            left: '28%',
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
          <OptimizedPicture
            avifSrcSet={slide.blob2.avifSrcSet}
            webpSrcSet={slide.blob2.webpSrcSet}
            sizes={`${Math.round(blob2Size)}px`}
            src={slide.blob2.src}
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
        initial="hidden"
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

        <motion.div variants={itemVariants}>
          <motion.button
            type="button"
            onClick={() => onOrderClick?.()}
            initial="rest"
            animate="rest"
            whileHover="hover"
            whileTap={{ scale: 0.97 }}
            variants={{ rest: { scale: 1 }, hover: { scale: 1.04 } }}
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
        </motion.div>
      </motion.div>

      {(showVisuals || isMobile) && (
        <AnimatePresence>
          <motion.div
            key={current}
            initial={isMobile
              ? { opacity: 0, y: 30 }
              : { opacity: 0, y: 60, rotate: -6, scale: 0.92 }
            }
            animate={isMobile
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: 0, rotate: 0, scale: 1 }
            }
            exit={isMobile
              ? { opacity: 0 }
              : { opacity: 0, y: -40, scale: 0.95 }
            }
            transition={isMobile
              ? { duration: 0.3, ease: 'easeOut' }
              : { type: 'spring', stiffness: 110, damping: 16, delay: 0.1 }
            }
            style={isMobile ? {
              position: 'relative',
              width: '100%',
              height: 'clamp(200px, 38vh, 300px)',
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
            {!isMobile && (
              <div
                style={{
                  position: 'absolute',
                  bottom: '10%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '420px',
                  height: '420px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.12)',
                  filter: 'blur(60px)',
                  zIndex: 0,
                }}
              />
            )}

            <OptimizedPicture
              imgAs={motion.img}
              avifSrcSet={slide.image.avifSrcSet}
              webpSrcSet={slide.image.webpSrcSet}
              sizes="(min-width: 1334px) 1120px, (min-width: 900px) 84vw, 60vw"
              src={slide.image.src}
              alt={slide.title.join(' ')}
              draggable={false}
              loading={current === 0 ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={current === 0 ? 'high' : 'low'}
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
                  ? 'clamp(180px, 60vw, 260px)'
                  : 'clamp(280px, 42vw, 560px)',
                height: isMobile
                  ? 'clamp(180px, 35vh, 280px)'
                  : 'clamp(280px, 52vh, 600px)',
                objectFit: 'contain',
                objectPosition: 'bottom center',
                filter: isMobile
                  ? 'drop-shadow(0 8px 20px rgba(0,0,0,0.2))'
                  : 'drop-shadow(-24px 24px 48px rgba(0,0,0,0.3))',
                userSelect: 'none',
                WebkitUserDrag: 'none',
                transformOrigin: 'center bottom',
                x: isMobile ? 0 : (shouldReduceMotion ? 0 : productX),
                y: isMobile ? 0 : (shouldReduceMotion ? 0 : productY),
                willChange: isMobile ? 'auto' : 'transform',
              }}
              initial={{ scale: isMobile ? 1 : productScale }}
              animate={{ scale: isMobile ? 1 : productScale }}
              transition={isMobile
                ? { duration: 0.2 }
                : { type: 'spring', stiffness: 80, damping: 20 }
              }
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

      {showVisuals && (
        <>
          <motion.div
            animate={{ y: [0, -16, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: '18%',
              right: '8%',
              width: 'clamp(60px, 8vw, 100px)',
              height: 'clamp(60px, 8vw, 100px)',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)',
              border: '1.5px solid rgba(255,255,255,0.25)',
              zIndex: 3,
              pointerEvents: 'none',
            }}
          />

          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            style={{
              position: 'absolute',
              bottom: '28%',
              right: '46%',
              width: 'clamp(40px, 5vw, 64px)',
              height: 'clamp(40px, 5vw, 64px)',
              borderRadius: '50%',
              background: 'rgba(255,217,61,0.25)',
              backdropFilter: 'blur(6px)',
              border: '1.5px solid rgba(255,217,61,0.4)',
              zIndex: 3,
              pointerEvents: 'none',
            }}
          />
        </>
      )}

      {/* Controls removed — auto-advance only */}
    </section>

    {/* SECTION A — Marquee strip */}
    <div style={{ background: 'var(--orange)', padding: '14px 0', overflow: 'hidden', whiteSpace: 'nowrap' }}>
      <motion.div {...revealProps(0)}>
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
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
      </motion.div>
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
            <motion.div
              key={item.title}
              {...revealProps(index * 0.1)}
              whileHover={{ y: -8, boxShadow: '0 18px 52px rgba(240,117,0,0.14)' }}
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
                <OptimizedPicture
                  showSkeleton
                  skeletonStyle={{ borderRadius: '50%' }}
                  avifSrcSet={item.image.avifSrcSet}
                  webpSrcSet={item.image.webpSrcSet}
                  sizes="76px"
                  src={item.image.src}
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
              <div
                style={{
                  marginTop: 16,
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                  color: 'var(--dark)',
                }}
              >
                {item.title}
              </div>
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
            </motion.div>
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
            <motion.div {...revealProps(0)}>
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
            </motion.div>
            <motion.div {...revealProps(0.1)}>
              <div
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
              </div>
            </motion.div>
          </div>

          <motion.div {...revealProps(0.2)}>
            <NavLink to="/menu" style={{ textDecoration: 'none' }}>
              <motion.div
                whileHover={{ gap: '14px' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                border: '2px solid var(--orange)',
                color: 'var(--orange)',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: '14px',
                padding: '12px 22px',
                borderRadius: '100px',
                cursor: 'pointer',
                  transition: 'gap 0.2s ease',
                }}
              >
                View Full Menu
                <IoChevronForward size={16} />
              </motion.div>
            </NavLink>
          </motion.div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isXlUp ? 'repeat(4, minmax(0, 1fr))' : isMdUp ? 'repeat(2, 1fr)' : '1fr',
            gap: 22,
          }}
        >
          {menuPreviewItems.map((item, index) => (
            <motion.div
              key={item.name}
              {...revealProps(index * 0.1)}
              whileHover={{
                y: -10,
                scale: 1.04,
                boxShadow: '0 24px 70px rgba(240,117,0,0.18)',
              }}
              whileTap={{ scale: 0.98 }}
              style={{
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
                <OptimizedPicture
                  showSkeleton
                  avifSrcSet={item.image.avifSrcSet}
                  webpSrcSet={item.image.webpSrcSet}
                  sizes="184px"
                  src={item.image.src}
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
                <div
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontWeight: 700,
                    fontSize: 22,
                    color: 'var(--dark)',
                    lineHeight: 1.05,
                  }}
                >
                  {item.name}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: "'Dancing Script', cursive",
                    fontWeight: 700,
                    fontSize: 26,
                    color: 'var(--orange)',
                    lineHeight: 1,
                  }}
                >
                  {item.price}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* SECTION D — Order CTA banner */}
    <section style={{ background: 'var(--yellow)', padding: '72px 6vw' }}>
      <motion.div
        whileInView={{ opacity: 1, scale: 1 }}
        initial={{ opacity: 0, scale: 0.97 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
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
        <motion.div {...revealProps(0)} style={{ flex: '1 1 420px' }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", color: 'var(--dark)', lineHeight: 0.9 }}>
            <div style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}>
              Ready to <span style={{ color: 'var(--orange-deep)' }}>Order?</span>
            </div>
            <div style={{ fontSize: 'clamp(20px, 3vw, 36px)', marginTop: 10 }}>
              We&apos;re at Pent Block A
            </div>
          </div>
        </motion.div>

        <motion.div {...revealProps(0.1)}>
          <motion.button
            type="button"
            onClick={() => onOrderClick?.()}
            initial="rest"
            animate="rest"
            whileHover="hover"
            whileTap={{ scale: 0.97 }}
            variants={{ rest: { scale: 1 }, hover: { scale: 1.04 } }}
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
        </motion.div>
      </motion.div>
    </section>
    </>
  )
}

export default memo(Home)
