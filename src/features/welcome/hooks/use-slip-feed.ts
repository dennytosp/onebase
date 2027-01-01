import { useInterpolate, useValue } from 'one/values'
import { useEffect, useRef } from 'react'
import { CLAMP, easeTo } from '#shared'

/**
 * A new slip feeds out of the till: its lines roll up from below into place. The first slip is
 * printed by the bag opening, so only later ones feed.
 */
export function useSlipFeed(page: number, reduced: boolean) {
  const feed = useValue(0)
  const first = useRef(true)
  useEffect(() => {
    void page
    if (first.current) {
      first.current = false
      return
    }
    if (reduced) return
    feed.stopAnimation()
    feed.set(1)
    void feed.setSource(easeTo(0, 340))
  }, [feed, page, reduced])
  const translateY = useInterpolate(feed, [0, 1], [0, 26], CLAMP)
  const opacity = useInterpolate(feed, [0, 0.7], [1, 0], CLAMP)
  return { translateY, opacity }
}
