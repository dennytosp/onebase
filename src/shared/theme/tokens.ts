/**
 * kraft: the inside of a paper bag, ink stamped on it, a receipt, and the pale sky seen out of its mouth.
 * One scheme on purpose: the bag is the brand, and it does not turn dark.
 */
export const palette = {
  /** The sky out of the bag: behind every screen of content. */
  ground: '#f4f0e8',
  /** Receipts, fields and the chat composer: whiter than the sky, like till paper. */
  paper: '#fbf9f4',
  /** The bag itself. */
  kraft: '#c9a37b',
  /** The walls of the bag turned away from the light. */
  kraftShade: '#a8825c',
  /** The rim of the bag, catching the light. */
  kraftLight: '#dcbf98',
  /** Text and icons: the black of the stamps. */
  ink: '#16130f',
  /** Secondary text on paper and sky. */
  muted: 'rgba(22, 19, 15, 0.58)',
  /** Hairlines, perforations, the dashes of a receipt. */
  line: 'rgba(22, 19, 15, 0.14)',
  /** The stamped red: what is new, what counts down, what is yours. */
  red: '#b3191b',
  /** Text on red and on ink. */
  onInk: '#fbf9f4',
} as const

/** For what cannot read CSS: the launch screen, the app icon and the native tab bar. */
export const fixed = {
  light: { ground: '#c9a37b', ink: '#16130f', accent: '#b3191b' },
  dark: { ground: '#c9a37b', ink: '#16130f', accent: '#b3191b' },
} as const

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 32 } as const

/** Paper has corners: small radii, never round cards. */
export const radius = { sm: 4, md: 8, lg: 14, pill: 999 } as const

export const safe = {
  top: 'env(safe-area-inset-top, 0px)',
  bottom: 'env(safe-area-inset-bottom, 0px)',
} as const

/** Adds the device inset to a fixed distance. */
export function below(inset: keyof typeof safe, extra = 0) {
  return `calc(${safe[inset]} + ${extra}px)`
}
