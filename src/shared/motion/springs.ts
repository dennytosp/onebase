import { Values } from 'one/values'

/**
 * The only springs features may use. Naming them keeps every screen in the
 * same motion family; tune them here, never inline.
 */
export const springs = {
  /** Snapping a carousel, a segment or a sheet to its rest position. */
  snap: { stiffness: 170, damping: 25, mass: 1 },
  /** Small controls that answer a tap. */
  quick: { stiffness: 300, damping: 28, mass: 0.8 },
  /** Shape morphs and shared elements, with a hint of overshoot. */
  morph: { stiffness: 125, damping: 19, mass: 1 },
  /** Large surfaces that should feel heavy. */
  heavy: { stiffness: 100, damping: 21, mass: 1.2 },
  /** A card growing into its page, and the page going back. No overshoot: it ends at an edge. */
  arrive: { stiffness: 110, damping: 21, mass: 1 },
  leave: { stiffness: 140, damping: 24, mass: 1 },
  /** Playful pops: likes, badges, bubbles. */
  pop: { stiffness: 240, damping: 15, mass: 0.7 },
  /** Many small things thrown at once. Slow enough to follow each of them. */
  tumble: { stiffness: 70, damping: 15, mass: 1 },
  /** Liquid that keeps rocking after a shove. */
  slosh: { stiffness: 110, damping: 5, mass: 1 },
} as const

export type SpringName = keyof typeof springs

export function springTo(to: number, name: SpringName = 'snap', velocity = 0) {
  return Values.spring(to, { ...springs[name], velocity })
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const
const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const

export function easeTo(to: number, duration = 320) {
  return Values.timing(to, { duration, easing: EASE_OUT })
}

export function easeBetween(to: number, duration = 420) {
  return Values.timing(to, { duration, easing: EASE_IN_OUT })
}
