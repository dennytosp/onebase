import { Gestures, useGesture } from 'one/gestures'
import { useValue } from 'one/values'
import { useCallback, useEffect, useRef } from 'react'
import { thud } from '../platform/haptics'
import { bounded, projectMomentum } from './physics'
import { type SpringName, springTo } from './springs'

type SheetOptions = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Points the sheet moves between closed and open. */
  travel: number
  spring?: SpringName
  /** Off when a screen drags something else while the sheet is closed. */
  enabled?: boolean
}

/**
 * A sheet as one value: 0 closed, 1 open. Whatever sits behind it interpolates
 * the same value, so the two move as one object under the finger.
 */
export function useSheet({
  open,
  onOpenChange,
  travel,
  spring = 'snap',
  enabled = true,
}: SheetOptions) {
  const progress = useValue(open ? 1 : 0)
  const origin = useRef(0)
  const resting = useRef(open)

  const settle = useCallback(
    (next: boolean, velocity = 0) => {
      progress.setSource(springTo(next ? 1 : 0, spring, velocity))
      if (resting.current === next) return
      resting.current = next
      thud('soft')
      onOpenChange(next)
    },
    [onOpenChange, progress, spring],
  )

  useEffect(() => {
    if (resting.current !== open) {
      resting.current = open
      progress.setSource(springTo(open ? 1 : 0, spring))
    }
  }, [open, progress, spring])

  const drag = useGesture(
    Gestures.pan({
      enabled,
      activeOffsetY: [-6, 6],
      onStart: () => {
        progress.stopAnimation()
        origin.current = progress.get()
      },
      onChange: (event) => {
        progress.set(bounded(origin.current - event.translation.y / travel, 0, 1, 0.25))
      },
      onEnd: (event) => {
        const velocity = -event.velocity.y / travel
        settle(progress.get() + projectMomentum(velocity, 0.992) > 0.5, velocity)
      },
    }),
  )

  return { progress, drag, settle }
}
