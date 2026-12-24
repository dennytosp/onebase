/** Pure math behind the gestures. No One imports, so it is trivial to test. */

/** For `useInterpolate`: hold the first and the last value instead of running on past them. */
export const CLAMP = { left: 'clamp', right: 'clamp' } as const

export function clamp(value: number, lower: number, upper: number) {
  return Math.min(upper, Math.max(lower, value))
}

export function mix(from: number, to: number, progress: number) {
  return from + (to - from) * progress
}

/** Resistance past an edge: the further the pull, the less it moves. */
export function rubberBand(overshoot: number, dimension: number, strength = 0.55) {
  if (overshoot === 0) return 0
  const pull = Math.abs(overshoot)
  const eased = (1 - 1 / ((pull * strength) / dimension + 1)) * dimension
  return Math.sign(overshoot) * eased
}

/** Where a UIKit-style flick would come to rest, for a velocity in units per second. */
export function projectMomentum(velocity: number, deceleration = 0.994) {
  return ((velocity / 1000) * deceleration) / (1 - deceleration)
}

/** Keeps a dragged position inside its range, with resistance outside it. */
export function bounded(position: number, lower: number, upper: number, dimension = 1) {
  if (position < lower) return lower + rubberBand(position - lower, dimension)
  if (position > upper) return upper + rubberBand(position - upper, dimension)
  return position
}

export type SnapInput = {
  position: number
  velocity: number
  count: number
  /** The item at rest when the finger came down. */
  from: number
  /** Furthest a single flick may travel, in items. */
  reach?: number
}

/** Items per second from which letting go is a flick and not the end of a drag. */
const FLICK = 0.6

/**
 * The index a released carousel should settle on. A flick always reaches the next item in its
 * direction, however short it was. Flicked back, a half finished drag returns. Without a flick
 * the nearest item wins. `reach` counts from the item the drag began on, so one swipe turns
 * one page.
 */
export function snapIndex({ position, velocity, count, from, reach = 1 }: SnapInput) {
  const coasting = Math.round(position + projectMomentum(velocity))
  let target = Math.round(position)
  if (velocity > FLICK) target = Math.max(Math.ceil(position), coasting)
  if (velocity < -FLICK) target = Math.min(Math.floor(position), coasting)
  return clamp(clamp(target, from - reach, from + reach), 0, Math.max(0, count - 1))
}

/** `motion` rotations are radians. Write degrees, they are easier to read. */
export function deg(degrees: number) {
  return (degrees * Math.PI) / 180
}

export type Size = { width: number; height: number }

/** A box around a center, the way most layouts here name a place. */
export function boxAt(x: number, y: number, { width, height }: Size) {
  return { x: x - width / 2, y: y - height / 2, width, height }
}

/** Height of a drawn cover against its width. They are cut from the page itself. */
const BAND = 338 / 402

/** The band of a page its cover shows: as wide as the screen, around a height. */
export function bandAt(y: number, width: number) {
  return boxAt(width / 2, y, { width, height: width * BAND })
}

/**
 * How a full picture covers a small cell: its scale there, and the part of one axis the
 * cell cuts off, as a factor.
 */
export function coverFit(full: Size, cell: Size) {
  const across = cell.width / full.width
  const down = cell.height / full.height
  return across < down
    ? { cover: down, axis: 'x' as const, squeeze: across / down }
    : { cover: across, axis: 'y' as const, squeeze: down / across }
}
