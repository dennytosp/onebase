import { useValue, type Value } from 'one/values'
import { useEffect } from 'react'

/**
 * A copy of a value that arrives together with the canvas drawn from it.
 *
 * `motion` follows a value at once, but a canvas redraws in the next frame. Something that
 * rides on a drawing (a flame on wax, a label under a dot) would run one frame ahead of it,
 * which shows on a slow drag. Give the rider this copy and both move in the same frame.
 */
export function useInStep(value: Value<number>) {
  const copy = useValue(value.get())

  useEffect(() => {
    let frame: number | undefined
    const follow = () => {
      frame ??= requestAnimationFrame(() => {
        frame = undefined
        copy.set(value.get())
      })
    }
    follow()
    const stop = value.subscribe(follow)
    return () => {
      stop()
      if (frame !== undefined) cancelAnimationFrame(frame)
    }
  }, [copy, value])

  return copy
}
