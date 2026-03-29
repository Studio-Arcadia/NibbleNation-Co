import { useEffect } from 'react'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

function getFocusable(container) {
  if (!container) return []
  const nodes = Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR))
  return nodes.filter((el) => el instanceof HTMLElement && !el.hasAttribute('disabled') && el.tabIndex !== -1)
}

export default function useFocusTrap(active, containerRef, { onEscape } = {}) {
  useEffect(() => {
    if (!active) return undefined
    const container = containerRef.current
    if (!container) return undefined

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null

    const focusables = getFocusable(container)
    const initial = focusables[0] ?? container
    if (initial instanceof HTMLElement) initial.focus({ preventScroll: true })

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onEscape?.()
        return
      }
      if (event.key !== 'Tab') return

      const currentFocusables = getFocusable(container)
      if (currentFocusables.length === 0) {
        event.preventDefault()
        return
      }

      const first = currentFocusables[0]
      const last = currentFocusables[currentFocusables.length - 1]
      const activeEl = document.activeElement

      if (event.shiftKey) {
        if (activeEl === first || !container.contains(activeEl)) {
          event.preventDefault()
          last.focus({ preventScroll: true })
        }
      } else if (activeEl === last) {
        event.preventDefault()
        first.focus({ preventScroll: true })
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus?.({ preventScroll: true })
    }
  }, [active, containerRef, onEscape])
}

