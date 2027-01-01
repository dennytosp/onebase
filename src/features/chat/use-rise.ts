import { useReducedMotion } from 'one'
import { useInterpolate, useValue } from 'one/values'
import { useEffect } from 'react'
import { CLAMP, springTo } from '#shared'

/** The newest line comes up out of the composer; every other line is already where it rests. */
export function useRise(rise: boolean) {
  const reduced = useReducedMotion()
  const progress = useValue(rise && !reduced ? 0 : 1)
  useEffect(() => {
    if (!rise || reduced) {
      progress.set(1)
      return
    }
    void progress.setSource(springTo(1, 'quick'))
    return () => progress.stopAnimation()
  }, [rise, reduced, progress])
  const translateY = useInterpolate(progress, [0, 1], [16, 0])
  const opacity = useInterpolate(progress, [0, 0.6], [0, 1], CLAMP)
  return { translateY, opacity }
}
