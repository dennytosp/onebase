import { useReducedMotion } from 'one'
import { useInterpolate } from 'one/values'
import { CLAMP, useToggleValue } from '#shared'

/** The stamp slams down when a reminder is set and lifts off when it is cleared. */
export function useStampPop(on: boolean) {
  const reduced = useReducedMotion()
  const progress = useToggleValue(on, 'pop')
  const opacity = useInterpolate(progress, [0, 0.4], [0, 1], CLAMP)
  const scale = useInterpolate(progress, [0, 1], [1.6, 1])
  return { reduced, motion: { opacity, scale } }
}
