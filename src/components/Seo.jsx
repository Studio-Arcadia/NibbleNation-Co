import { useLocation } from 'react-router-dom'

import { SITE, absolute, jsonLd, pageFor } from '../content/site.js'

/**
 * Per-page head tags. React 19 hoists <title>, <meta> and <link> into <head> in the browser;
 * scripts/prerender.mjs moves them there in the prerendered HTML.
 */
export default function Seo() {
  const { pathname } = useLocation()
  const page = pageFor(pathname)
  const url = absolute(page.path)
  const image = absolute(SITE.logo)
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
      <script
        type="application/ld+json"
        // JSON from our own content module; "<" is escaped so it can't close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(page.path)).replace(/</g, '\u003c') }}
      />
    </>
  )
}
