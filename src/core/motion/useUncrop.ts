import { useInterpolate, type Value, Values } from 'one/values'
import { useMemo } from 'react'
import { CLAMP } from './physics'

type Cut = { axis: 'x' | 'y'; squeeze: number }

/**
 * Opens a crop while a box grows. The box is squeezed on one axis and the picture inside
 * stretched back by as much, so the crop changes and the picture is never distorted.
 * Returns one scale per axis: `scaleX` next to `scale` would replace it, not add to it.
 */
export function useUncrop(scale: Value<number>, open: Value<number>, { axis, squeeze }: Cut) {
  const cut = useInterpolate(open, [0, 1], [squeeze, 1], CLAMP)
  return useMemo(() => {
    const short = Values.multiply(scale, cut)
    const back = Values.divide(1, cut)
    return axis === 'x'
      ? { box: { scaleX: short, scaleY: scale }, picture: { scaleX: back } }
      : { box: { scaleX: scale, scaleY: short }, picture: { scaleY: back } }
  }, [axis, cut, scale])
}
