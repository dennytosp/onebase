import { useInterpolate, type Value } from 'one/values'

type StaggerOptions = {
  /** Where on the driver this group is fully in. */
  at: number
  /** Position of this item in the group. */
  order?: number
  distance?: number
  /** Where the group has left again. Omit to keep it. */
  until?: number
}

const CLAMP = { left: 'clamp', right: 'clamp' } as const
const LEAD = 0.55
const GAP = 0.07

/**
 * Opacity and lift for one item of a group that enters as `driver` reaches `at`.
 * The stagger is part of the value itself, so it rewinds with the transition.
 */
export function useStagger(
  driver: Value<number>,
  { at, order = 0, distance = 28, until = at + 1 }: StaggerOptions,
) {
  const start = Math.min(at - LEAD + order * GAP, at - 0.12)
  const stops = [start, at, until - 0.75, until - 0.4]
  const opacity = useInterpolate(driver, stops, [0, 1, 1, 0], CLAMP)
  const translateY = useInterpolate(driver, stops, [distance, 0, 0, -distance * 0.6], CLAMP)
  return { opacity, translateY }
}
