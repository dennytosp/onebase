import { type Value, Values } from 'one/values'
import { useMemo } from 'react'

/** Signed distance from the carousel position to an item: 0 when it is centered. */
export function useOffset(position: Value<number>, index: number) {
  return useMemo(() => Values.subtract(index, position), [index, position])
}

/** 1 when the item is centered, falling to 0 one item away. */
export function useFocus(position: Value<number>, index: number) {
  return useMemo(
    () => Values.clamp(Values.subtract(1, Values.abs(Values.subtract(index, position))), 0, 1),
    [index, position],
  )
}
