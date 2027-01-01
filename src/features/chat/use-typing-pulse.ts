import { useReducedMotion } from 'one'
import { useValue, Values } from 'one/values'
import { useEffect } from 'react'

const PERIOD = 900
const LINEAR = [0, 0, 1, 1] as const

/** One clock for the three dots while the other side types; still with Reduce Motion. */
export function useTypingPulse() {
  const reduced = useReducedMotion()
  const pulse = useValue(0)
  useEffect(() => {
    if (reduced) {
      pulse.stopAnimation()
      pulse.set(0)
      return
    }
    pulse.setSource(
      Values.timeline(
        [
          { at: 0, value: 0, easing: LINEAR },
          { at: PERIOD, value: 1, easing: LINEAR },
        ],
        { iterations: Number.POSITIVE_INFINITY },
      ),
    )
    return () => pulse.stopAnimation()
  }, [reduced, pulse])
  return { pulse, reduced }
}
