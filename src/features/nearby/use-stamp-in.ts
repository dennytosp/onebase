import { useReducedMotion } from 'one'
import { useValue } from 'one/values'
import { useEffect } from 'react'
import { springTo } from '#shared'

/** Pressed down on arrival: a little big, then flat on the paper. Once, on mount. */
export function useStampIn(from = 1.15) {
  const reduced = useReducedMotion()
  const scale = useValue(reduced ? 1 : from)
  useEffect(() => {
    if (reduced) return
    scale.setSource(springTo(1, 'pop'))
  }, [reduced, scale])
  return scale
}
