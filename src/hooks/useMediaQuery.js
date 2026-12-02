import { useCallback, useSyncExternalStore } from 'react'

/**
 * The prerendered HTML (scripts/prerender.mjs) is laid out for a phone, because most visitors are on
 * one and the layout is inline styles, which can't hold media queries. On the server, and while React
 * hydrates, simple min-/max-width queries are answered for this width; the real answer follows at once.
 */
export const PRERENDER_WIDTH = 390

function serverMatch(query) {
  let matches = true
  for (const [, kind, px] of query.matchAll(/\((min|max)-width:\s*(\d+)px\)/g)) {
    matches &&= kind === 'min' ? PRERENDER_WIDTH >= Number(px) : PRERENDER_WIDTH <= Number(px)
  }
  return matches
}

export default function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverMatch(query),
  )
}

/** Phones (the layout's single small-screen breakpoint). */
export const useIsMobile = () => useMediaQuery('(max-width: 700px)')
