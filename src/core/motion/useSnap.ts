import { useValue, type Value } from 'one/values'
import { type RefObject, useCallback, useMemo, useRef } from 'react'
import { type SpringName, springTo } from './springs'

type SnapOptions = {
  count: number
  initialIndex?: number
  spring?: SpringName
  /** Called once when the resting item changes, never while dragging. */
  onIndexChange?: (index: number) => void
}

export type Snap = {
  position: Value<number>
  count: number
  /** The item the position is heading to. */
  target: RefObject<number>
  snapTo: (index: number, velocity?: number) => void
}

/**
 * A position measured in items. Cards read it through `useOffset` and interpolate
 * from there, so moving it never renders React. Several gestures can drive the
 * same snap, such as a carousel and its scrubber.
 */
export function useSnap({
  count,
  initialIndex = 0,
  spring = 'snap',
  onIndexChange,
}: SnapOptions): Snap {
  const position = useValue(initialIndex)
  const target = useRef(initialIndex)
  const notify = useRef(onIndexChange)
  notify.current = onIndexChange

  const snapTo = useCallback(
    (index: number, velocity = 0) => {
      position.setSource(springTo(index, spring, velocity))
      if (index === target.current) return
      target.current = index
      notify.current?.(index)
    },
    [position, spring],
  )

  return useMemo(() => ({ position, count, target, snapTo }), [count, position, snapTo])
}
