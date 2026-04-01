import { motion } from 'framer-motion'
import { IoCallOutline, IoRestaurantOutline } from 'react-icons/io5'

import OptimizedPicture from '../components/OptimizedPicture.jsx'
import useMediaQuery from '../hooks/useMediaQuery.js'
import { aboutImages, menuImages } from '../assets/imageSources.js'

const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 48 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay },
})

const stats = [
  { value: '5+', label: 'Juice Flavours' },
  { value: '100%', label: 'Natural Ingredients' },
  { value: '2', label: 'Campus Locations (coming soon)' },
  { value: '★★★★★', label: 'Student Rating' },
]

const values = [
  {
    icon: '🫶',
    title: 'Community First',
    bg: 'rgba(240,117,0,0.12)',
    body: `We're students serving students. We understand what campus life needs: affordable, quick, delicious, and consistent.`,
  },
  {
    icon: '🌱',
    title: 'Quality Ingredients',
    bg: 'rgba(39,174,96,0.12)',
    body: `Every fruit is selected fresh. Every spice blend is crafted in-house. We never compromise on what goes into your body.`,
  },
  {
    icon: '🔥',
    title: 'Bold Flavours',
    bg: 'rgba(192,57,43,0.12)',
    body: `We don't do bland. From Pine Fusion to Mango Ecstasy, every product is designed to be memorable and crave-worthy.`,
  },
]

export default function About() {
  const isLgUp = useMediaQuery('(min-width: 900px)')
  const isSmUp = useMediaQuery('(min-width: 560px)')

  const originColumns = isLgUp ? '1.1fr 0.9fr' : '1fr'
  const statsColumns = isLgUp ? 'repeat(4, 1fr)' : isSmUp ? 'repeat(2, 1fr)' : '1fr'
  const valueColumns = isLgUp ? 'repeat(3, 1fr)' : '1fr'

  return (
    <main>
      {/* SECTION 1 — Hero banner */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #E06500 0%, #C07000 100%)',
          padding: 'clamp(120px, 18vh, 160px) 6vw 80px',
        }}
      >
        <div style={{ maxWidth: 1080, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <motion.div
              {...revealProps(0)}
              style={{
                color: 'white',
                opacity: 0.9,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: 'uppercase',
                fontFamily: "'Syne', sans-serif",
              }}
            >
              Our Story
            </motion.div>

            <motion.h1
              {...revealProps(0.1)}
              style={{
                margin: 0,
                fontFamily: "'Sketchino', 'Cabin Sketch', cursive",
                fontWeight: 700,
                fontSize: 'clamp(52px, 10vw, 130px)',
                lineHeight: 0.9,
                letterSpacing: 0.6,
              }}
            >
              <span style={{ color: 'white' }}>We Are</span>
              <br />
              <span style={{ color: '#FFD93D' }}>Nibble Nation</span>
            </motion.h1>

            <motion.p
              {...revealProps(0.2)}
              style={{
                margin: 0,
                maxWidth: 520,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 18,
                lineHeight: 1.7,
                color: 'white',
                opacity: 0.8,
              }}
            >
              Born at UG Pentagon Hostel, we started with a blender, fresh fruit, and a dream to give campus a healthier, tastier option.
            </motion.p>


          </div>
        </div>

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: -40,
            right: '4vw',
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 300,
            color: 'rgba(255,255,255,0.04)',
            pointerEvents: 'none',
            userSelect: 'none',
            lineHeight: 1,
          }}
        >
          NN
        </div>

        {isLgUp && (
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {[
              { image: menuImages.customOrder, top: '18%', right: '6vw', size: 'clamp(150px, 18vw, 220px)', delay: 0.15 },
              { image: aboutImages.hero2, top: '46%', right: '16vw', size: 'clamp(120px, 15vw, 190px)', delay: 0.25 },
              { image: aboutImages.hero3, bottom: '10%', right: '8vw', size: 'clamp(105px, 13vw, 170px)', delay: 0.35 },
            ].map((c) => (
              <motion.div
                key={`about-hero-circle-${c.right}-${c.top ?? c.bottom}`}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: c.delay, ease: [0.4, 0, 0.2, 1] }}
                style={{
                  position: 'absolute',
                  top: c.top,
                  bottom: c.bottom,
                  right: c.right,
                  width: c.size,
                  height: c.size,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  background: 'rgba(255,255,255,0.14)',
                  border: '1.5px solid rgba(255,255,255,0.22)',
                  boxShadow: '0 24px 72px rgba(0,0,0,0.22)',
                }}
              >
                <OptimizedPicture
                  showSkeleton
                  skeletonStyle={{ borderRadius: '50%' }}
                  avifSrcSet={c.image.avifSrcSet}
                  webpSrcSet={c.image.webpSrcSet}
                  sizes="220px"
                  src={c.image.src}
                  alt=""
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: 'scale(1.05)',
                    userSelect: 'none',
                    WebkitUserDrag: 'none',
                  }}
                />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 2 — Origin story */}
      <section style={{ background: 'var(--dark)', padding: '100px 6vw' }}>
        <div
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: originColumns,
            gap: isLgUp ? 80 : 44,
            alignItems: 'stretch',
          }}
        >
          <div>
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
              How It Started
            </motion.div>

            <motion.h2
              {...revealProps(0.1)}
              style={{
                margin: 0,
                fontFamily: "'Sketchino', 'Cabin Sketch', cursive",
                fontWeight: 700,
                fontSize: 'clamp(48px, 6.5vw, 92px)',
                lineHeight: 0.9,
                letterSpacing: 0.6,
              }}
            >
              <span style={{ color: 'white' }}>From a Blender</span>
              <br />
              <span style={{ color: 'var(--orange)' }}>to a Brand</span>
            </motion.h2>

            <motion.p
              {...revealProps(0.2)}
              style={{
                margin: '18px 0 0',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16,
                color: 'rgba(255,255,255,0.65)',
                lineHeight: 1.85,
              }}
            >
              Nibble Nation began with two friends who chose to build something together. Tired of the usual campus food, they teamed up and started experimenting side by side, blending fruits, testing flavours, and perfecting their first drink. Pine Fusion was not just a product, it was the result of long hours spent juicing together, adjusting recipes, and making sure it was something they were proud to share.

            </motion.p>
            <motion.p
              {...revealProps(0.3)}
              style={{
                margin: '16px 0 0',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16,
                color: 'rgba(255,255,255,0.65)',
                lineHeight: 1.85,
              }}
            >
              Their routine quickly became a rhythm. In the mornings, they would prep and juice fresh batches together. Later, they would be in the kitchen folding samosas, rolling spring rolls, and pushing each other to get every detail right. It was never a one person job. Every bottle and every snack came from both of them working hand in hand, from preparation to final taste.

            </motion.p>
            <motion.p
              {...revealProps(0.4)}
              style={{
                margin: '16px 0 0',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16,
                color: 'rgba(255,255,255,0.65)',
                lineHeight: 1.85,
              }}
            >
              As word spread across Pentagon Hostel, their small operation grew into something bigger. Orders came in daily, and soon they were catering small events, showing up together, setting up, and serving with the same care they started with. Even now, as Nibble Nation has become a known name on campus, it is still built on that partnership, two friends creating, cooking, and growing side by side.

            </motion.p>
          </div>

          <div style={{ position: 'relative', justifySelf: isLgUp ? 'end' : 'start', width: '100%' }}>
            <motion.div
              {...revealProps(0.15)}
              style={{
                position: 'relative',
                borderRadius: 24,
                overflow: 'hidden',
                aspectRatio: isLgUp ? undefined : '4 / 5',
                height: isLgUp ? '100%' : undefined,
                minHeight: isLgUp ? 0 : undefined,
                background: 'linear-gradient(135deg, var(--orange) 0%, var(--orange-deep) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                maxWidth: 420,
                marginLeft: isLgUp ? 'auto' : 0,
              }}
            >
              <OptimizedPicture
                showSkeleton
                skeletonStyle={{ borderRadius: 24 }}
                avifSrcSet={aboutImages.howItStarted.avifSrcSet}
                webpSrcSet={aboutImages.howItStarted.webpSrcSet}
                sizes="(min-width: 900px) 420px, 86vw"
                src={aboutImages.howItStarted.src}
                alt="How it started"
                draggable={false}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  transform: 'scale(1.03)',
                  userSelect: 'none',
                  WebkitUserDrag: 'none',
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 30% 20%, rgba(255,217,61,0.25) 0%, rgba(255,217,61,0) 65%)',
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  display: 'none',
                  fontSize: 120,
                  position: 'relative',
                  zIndex: 1,
                  filter: 'drop-shadow(0 18px 40px rgba(0,0,0,0.25))',
                }}
              >
                🍹
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Stats row */}
      <section style={{ background: 'white', padding: '72px 6vw' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: statsColumns, gap: 24 }}>
            {stats.map((stat, index) => (
              <motion.div key={stat.label} {...revealProps(index * 0.1)}>
                <motion.div
                  initial="rest"
                  animate="rest"
                  whileHover="hover"
                  variants={{
                    rest: { backgroundColor: 'var(--cream)' },
                    hover: { backgroundColor: 'var(--orange)', transition: { duration: 0.25 } },
                  }}
                  style={{
                    borderRadius: 20,
                    padding: '36px 24px',
                    textAlign: 'center',
                    border: '1px solid var(--border)',
                  }}
                >
                  <motion.div
                    variants={{
                      rest: { color: 'var(--orange)' },
                      hover: { color: 'white', transition: { duration: 0.25 } },
                    }}
                    style={{
                      fontFamily: "'Sketchino', 'Cabin Sketch', cursive",
                      fontWeight: 700,
                      fontSize: 56,
                      lineHeight: 1,
                      letterSpacing: 0.6,
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <motion.div
                    variants={{
                      rest: { color: 'var(--text-muted)' },
                      hover: { color: 'rgba(255,255,255,0.8)', transition: { duration: 0.25 } },
                    }}
                    style={{
                      marginTop: 8,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    {stat.label}
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Values */}
      <section style={{ background: 'var(--cream)', padding: '80px 6vw' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 44 }}>
            <motion.div
              {...revealProps(0)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: 2.2,
                textTransform: 'uppercase',
                color: 'var(--orange-deep)',
              }}
            >
              Our Values
            </motion.div>
            <motion.div
              {...revealProps(0.1)}
              style={{
                marginTop: 12,
                fontFamily: "'Sketchino', 'Cabin Sketch', cursive",
                fontWeight: 700,
                fontSize: 'clamp(54px, 7vw, 96px)',
                lineHeight: 0.95,
                letterSpacing: 0.6,
                color: 'var(--dark)',
              }}
            >
              What We Stand For
            </motion.div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: valueColumns, gap: 32 }}>
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                {...revealProps(index * 0.1)}
                whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(240,117,0,0.15)' }}
                style={{
                  background: 'white',
                  borderRadius: 28,
                  padding: '44px 36px',
                  border: '1px solid var(--border)',
                  minHeight: 260,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 800,
                    fontSize: 20,
                    color: 'var(--dark)',
                    letterSpacing: '-0.3px',
                  }}
                >
                  {value.title}
                </div>
                <p
                  style={{
                    marginTop: 12,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 15,
                    color: 'var(--text-muted)',
                    lineHeight: 1.7,
                  }}
                >
                  {value.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — Team teaser */}
      <section style={{ background: 'var(--orange)', padding: '80px 6vw', position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            pointerEvents: 'none',
          }}
        >
          <div style={{ opacity: 0.06, transform: 'translateY(22px)', color: 'white' }}>
            <IoRestaurantOutline size={320} />
          </div>
        </div>

        <div style={{ maxWidth: 1080, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div
            {...revealProps(0)}
            style={{
              fontFamily: "'Sketchino', 'Cabin Sketch', cursive",
              fontWeight: 700,
              fontSize: 'clamp(48px, 6vw, 72px)',
              lineHeight: 0.95,
              color: 'white',
              letterSpacing: 0.6,
            }}
          >
            The Team Behind the Taste
          </motion.div>
          <motion.p
            {...revealProps(0.1)}
            style={{
              margin: '16px auto 0',
              maxWidth: 760,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16,
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.7,
            }}
          >
            Two passionate UG students, one shared mission: to make campus food worth looking forward to. Find us at Pentagon Hostel, Block A.
          </motion.p>

          <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            {[
              { phone: '0502780785', delay: 0.2 },
              { phone: '0247103037', delay: 0.3 },
            ].map((pill) => (
              <motion.button
                key={pill.phone}
                type="button"
                {...revealProps(pill.delay)}
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  window.location.href = `tel:${pill.phone}`
                }}
                style={{
                  background: 'rgba(255,255,255,0.95)',
                  color: 'var(--dark)',
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  padding: '14px 20px',
                  borderRadius: 999,
                  border: '1.5px solid rgba(255,255,255,0.28)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  boxShadow: '0 18px 52px rgba(26,14,0,0.18)',
                }}
                aria-label={`Call ${pill.phone}`}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 12,
                    background: 'rgba(240,117,0,0.12)',
                    border: '1px solid rgba(240,117,0,0.22)',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--orange-deep)',
                    flexShrink: 0,
                  }}
                >
                  <IoCallOutline size={18} />
                </span>
                {pill.phone}
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
