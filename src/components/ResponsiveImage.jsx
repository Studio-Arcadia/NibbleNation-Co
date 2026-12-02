import { useCallback, useEffect, useRef, useState } from 'react'

const srcSet = (image, ext) => image.widths.map((w) => `${image.src}-${w}.${ext} ${w}w`).join(', ')

/** Smallest generated width at or above `target` (or the largest one). */
export function imageUrl(image, target, ext = 'webp') {
  const width = image.widths.find((w) => w >= target) ?? image.widths[image.widths.length - 1]
  return `${image.src}-${width}.${ext}`
}

/**
 * <picture> with AVIF and WebP sources for an image from src/generated/images.js
 * (made by scripts/optimize-images.mjs). width/height default to the original's, so the
 * browser reserves the right box before the file arrives.
 *
 * Below the fold (the default): loading="lazy", decoding="async".
 * `priority` is for the one hero/LCP image: eager, fetchpriority="high".
 */
export default function ResponsiveImage({
  image,
  sizes,
  alt,
  priority = false,
  imgAs: Img = 'img',
  showSkeleton = false,
  skeletonStyle,
  onLoad,
  onError,
  style,
  ...imgProps
}) {
  const [loaded, setLoaded] = useState(!showSkeleton)
  const imgRef = useRef(null)

  // A prerendered image can finish loading before React hydrates and misses onLoad: check once.
  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true)
  }, [])

  const handleLoad = useCallback(
    (e) => {
      setLoaded(true)
      onLoad?.(e)
    },
    [onLoad],
  )

  const handleError = useCallback(
    (e) => {
      setLoaded(true)
      onError?.(e)
    },
    [onError],
  )

  const imgStyle = showSkeleton ? { ...style, opacity: loaded ? 1 : 0, transition: 'opacity 0.2s ease-out' } : style

  return (
    <>
      {showSkeleton && !loaded && (
        <div className="nn-skeleton-shimmer" aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 2, ...skeletonStyle }} />
      )}
      <picture>
        <source type="image/avif" srcSet={srcSet(image, 'avif')} sizes={sizes} />
        <source type="image/webp" srcSet={srcSet(image, 'webp')} sizes={sizes} />
        <Img
          ref={imgRef}
          src={imageUrl(image, image.widths[Math.min(1, image.widths.length - 1)])}
          alt={alt}
          width={image.width}
          height={image.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          {...imgProps}
          style={imgStyle}
          onLoad={showSkeleton ? handleLoad : onLoad}
          onError={showSkeleton ? handleError : onError}
        />
      </picture>
    </>
  )
}
