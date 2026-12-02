import { useEffect } from 'react'

/**
 * `[data-reveal]` entrances, as an enhancement only: every element is visible by default, at rest,
 * with or without JavaScript. An element below the fold plays its entrance once, just before it
 * scrolls into view (see index.css). One jumped past (End, Page Down, a link) simply stays visible.
 * Anything already on screen, and everything under reduced motion, never animates.
 */
export default function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          target.dataset.revealState = 'in'
          observer.unobserve(target)
        }
      },
      // Start a little below the window, so the entrance is under way as the element appears.
      { rootMargin: '0px 0px 12% 0px' },
    )

    function prepare() {
      for (const element of document.querySelectorAll('[data-reveal]:not([data-reveal-state])')) {
        if (element.getBoundingClientRect().top > window.innerHeight) {
          element.dataset.revealState = 'ready'
          observer.observe(element)
        } else element.dataset.revealState = 'shown'
      }
    }

    prepare()
    // Route changes add new pages: prepare whatever they add.
    const pages = new MutationObserver(prepare)
    pages.observe(document.getElementById('root') ?? document.body, { childList: true, subtree: true })
    return () => {
      pages.disconnect()
      observer.disconnect()
    }
  }, [])
}

/** Props for one revealing element; `i` (0–3) staggers siblings by 50 ms. */
export const reveal = (i = 0) => ({ 'data-reveal': String(Math.min(i, 3)) })
