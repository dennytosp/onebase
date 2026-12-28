import { Values } from 'one/values'

/**
 * The only springs features may use. Naming them keeps every screen in one motion family; tune
 * them here, never inline. They start near iOS: settle in about 0.3 to 0.45 s, no overshoot unless
 * the name says so. An app retunes them to its reference.
 */
export const springs = {
  /** Snapping a carousel, a segment or a dragged sheet to its rest position. */
  snap: { stiffness: 220, damping: 30, mass: 1 },
  /** Small controls that answer a tap. */
  quick: { stiffness: 380, damping: 36, mass: 0.8 },
  /** A shape or a shared element becoming another: settled, like the iOS zoom. */
  morph: { stiffness: 250, damping: 31.6, mass: 1 },
  /** Large surfaces that should feel heavy. */
  heavy: { stiffness: 160, damping: 28, mass: 1.2 },
  /** The one with overshoot: a like, a badge, a count that arrives. */
  pop: { stiffness: 320, damping: 18, mass: 0.7 },
} as const

export type SpringName = keyof typeof springs

export function springTo(to: number, name: SpringName = 'snap', velocity = 0) {
  return Values.spring(to, { ...springs[name], velocity })
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const
const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const

export function easeTo(to: number, duration = 300) {
  return Values.timing(to, { duration, easing: EASE_OUT })
}

export function easeBetween(to: number, duration = 380) {
  return Values.timing(to, { duration, easing: EASE_IN_OUT })
}
