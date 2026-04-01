import { useCallback, useState } from 'react'

export default function OptimizedPicture({
  avifSrcSet,
  webpSrcSet,
  sizes,
  src,
  alt,
  imgAs: Img = 'img',
  showSkeleton = false,
  skeletonStyle,
  onLoad,
  onError,
  style,
  ...imgProps
}) {
  const [loaded, setLoaded] = useState(!showSkeleton)

  const handleLoad = useCallback((e) => {
    setLoaded(true)
    onLoad?.(e)
  }, [onLoad])

  const handleError = useCallback((e) => {
    setLoaded(true)
    onError?.(e)
  }, [onError])

  const imgStyle = showSkeleton
    ? { ...style, opacity: loaded ? 1 : 0, transition: 'opacity 0.4s ease' }
    : style

  return (
    <>
      {showSkeleton && !loaded && (
        <div
          className="nn-skeleton-shimmer"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            ...skeletonStyle,
          }}
        />
      )}
      <picture>
        {avifSrcSet ? <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} /> : null}
        {webpSrcSet ? <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} /> : null}
        <Img
          src={src}
          alt={alt}
          {...imgProps}
          style={imgStyle}
          onLoad={showSkeleton ? handleLoad : onLoad}
          onError={showSkeleton ? handleError : onError}
        />
      </picture>
    </>
  )
}

