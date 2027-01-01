import { createRef, useEffect, useMemo } from 'react'

/** Where the gallery was scrolled to, kept while a pushed page covers it. */
let kept = 0
/** And how far the row of kinds (the anchor itself) was slid along. */
let keptAcross = 0

/**
 * The web stack unmounts the tab under a pushed page, so coming back would start at the top. The
 * gallery remembers its scroll and puts it back. `anchor` is any element inside the scrolling page.
 */
export function useKeptScroll() {
  const anchor = useMemo(() => createRef<HTMLDivElement>(), [])
  useEffect(() => {
    const node = anchor.current
    const scroller = node && typeof node.closest === 'function' ? node.closest('main') : null
    if (!node || !scroller) return
    if (kept > 0) scroller.scrollTop = kept
    if (keptAcross > 0) node.scrollLeft = keptAcross
    const save = () => {
      kept = scroller.scrollTop
    }
    const saveAcross = () => {
      keptAcross = node.scrollLeft
    }
    scroller.addEventListener('scroll', save, { passive: true })
    node.addEventListener('scroll', saveAcross, { passive: true })
    return () => {
      scroller.removeEventListener('scroll', save)
      node.removeEventListener('scroll', saveAcross)
    }
  }, [anchor])
  return anchor
}

/** A new print leads the gallery: show the top, where it is, the next time the gallery shows. */
export function scrollToTop(anchor: { current: HTMLDivElement | null }) {
  kept = 0
  keptAcross = 0
  const node = anchor.current
  const scroller = node && typeof node.closest === 'function' ? node.closest('main') : null
  if (scroller) scroller.scrollTop = 0
  // The row of kinds slides back too, so All, now chosen, is in sight.
  if (node) node.scrollLeft = 0
}
