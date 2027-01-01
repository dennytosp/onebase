import { useReducedMotion } from 'one'
import { useInterpolate, useValue } from 'one/values'
import { useEffect, useRef } from 'react'
import { CLAMP, springTo } from '#shared'

/** Following presses a stamp: it lands a little big and settles. Unfollowing just lifts it. */
export function useFollowButton(on: boolean) {
  const reduced = useReducedMotion()
  // 1 is the stamp at rest; only a new follow starts it from 0.
  const ink = useValue(1)
  const scale = useInterpolate(ink, [0, 1], [1.18, 1], CLAMP)
  const rotate = useInterpolate(ink, [0, 1], [-0.07, 0], CLAMP)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!on || reduced) {
      ink.set(1)
      return
    }
    ink.set(0)
    void ink.setSource(springTo(1, 'pop'))
  }, [on, ink, reduced])
  return { scale, rotate }
}
