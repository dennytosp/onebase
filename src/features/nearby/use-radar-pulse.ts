import { useReducedMotion } from 'one'
import { useInterpolate, useValue, type Value, Values } from 'one/values'
import { useEffect, useMemo } from 'react'
import { RING_OPACITY, RING_PHASES, RING_SCALE, ringTrack } from './lib/ring-track'

/** One slow breath outward. */
const PERIOD = 3200
/** About 45 seconds, then the rings rest where they are: ambient motion does not run forever. */
const BREATHS = 14
const LINEAR = [0, 0, 1, 1] as const

/** The single ambient clock of the screen: runs while looking, still with Reduce Motion. */
export function useRadarPulse(looking: boolean) {
  const reduced = useReducedMotion()
  const pulse = useValue(0.5)

  useEffect(() => {
    if (!looking || reduced) {
      pulse.stopAnimation()
      pulse.set(0.5)
      return
    }
    pulse.set(0)
    pulse.setSource(
      Values.timeline(
        [
          { at: 0, value: 0, easing: LINEAR },
          { at: PERIOD, value: 1, easing: LINEAR },
        ],
        { iterations: BREATHS },
      ),
    )
    return () => pulse.stopAnimation()
  }, [looking, reduced, pulse])

  return pulse
}

/** Scale and opacity of one ring that runs `offset` of a breath ahead of the pulse. */
export function useRingMotion(pulse: Value<number>, offset: number) {
  const scaleTrack = useMemo(() => ringTrack(offset, RING_PHASES, RING_SCALE), [offset])
  const opacityTrack = useMemo(() => ringTrack(offset, RING_PHASES, RING_OPACITY), [offset])
  const scale = useInterpolate(pulse, scaleTrack.input, scaleTrack.output)
  const opacity = useInterpolate(pulse, opacityTrack.input, opacityTrack.output)
  return { scale, opacity }
}
