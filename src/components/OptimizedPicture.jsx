export default function OptimizedPicture({
  avifSrcSet,
  webpSrcSet,
  sizes,
  src,
  alt,
  imgAs: Img = 'img',
  ...imgProps
}) {
  return (
    <picture>
      {avifSrcSet ? <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} /> : null}
      {webpSrcSet ? <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} /> : null}
      <Img src={src} alt={alt} {...imgProps} />
    </picture>
  )
}

