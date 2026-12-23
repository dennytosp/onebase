import { Gestures, useGesture } from 'one/gestures'
import { useRef } from 'react'
import { tick } from '../platform/haptics'
import { bounded, snapIndex } from './physics'
import type { Snap } from './useSnap'

type SnapPanOptions = {
  /** Points the finger travels to move by one item. */
  step: number
  axis?: 'x' | 'y'
  /** Items a single flick may cross. */
  reach?: number
  enabled?: boolean
  /** Go forward when the finger moves down or right, as when pulling a sheet away. */
  reverse?: boolean
}

/** Drags a snap with one finger and hands the release velocity to its spring. */
export function useSnapPan(
  { position, count, snapTo }: Snap,
  { step, axis = 'x', reach = 1, enabled = true, reverse = false }: SnapPanOptions,
) {
  const origin = useRef(0)
  const from = useRef(0)
  const passed = useRef(0)
  const pitch = reverse ? -step : step

  return useGesture(
    Gestures.pan({
      enabled,
      ...(axis === 'x' ? { activeOffsetX: [-8, 8] } : { activeOffsetY: [-8, 8] }),
      onStart: () => {
        position.stopAnimation()
        origin.current = position.get()
        from.current = Math.round(origin.current)
        passed.current = from.current
      },
      onChange: (event) => {
        const next = bounded(origin.current - event.translation[axis] / pitch, 0, count - 1)
        position.set(next)
        const nearest = Math.round(next)
        if (nearest === passed.current) return
        passed.current = nearest
        tick()
      },
      onEnd: (event) => {
        const velocity = -event.velocity[axis] / pitch
        const at = position.get()
        snapTo(snapIndex({ position: at, velocity, count, from: from.current, reach }), velocity)
      },
    }),
  )
}
