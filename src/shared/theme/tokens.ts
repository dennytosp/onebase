/**
 * A neutral starting point, not a design. Each app replaces these values with the ones its reference
 * shows; keep the names, so every screen still reads one source. See docs/design.md.
 *
 * Colors are `light-dark()` pairs: the scheme decides, and switching it renders nothing.
 */
export const palette = {
  /** Behind every screen. */
  ground: 'light-dark(#ffffff, #0b0b0c)',
  /** Cards, fields and grouped rows on the ground. */
  surface: 'light-dark(#f2f2f4, #18181b)',
  /** Text and icons. */
  ink: 'light-dark(#0b0b0c, #f4f4f5)',
  /** Secondary text. */
  muted: 'light-dark(rgba(11, 11, 12, 0.56), rgba(244, 244, 245, 0.6))',
  /** Hairlines between rows. */
  line: 'light-dark(rgba(11, 11, 12, 0.1), rgba(244, 244, 245, 0.12))',
  /** The one color that means "this is the action". */
  accent: 'light-dark(#2f5bff, #5b7cff)',
} as const

/**
 * The same colors as plain values, for what cannot read `light-dark()`: the launch screen, the app
 * icon and the native tab bar.
 */
export const fixed = {
  light: { ground: '#ffffff', ink: '#0b0b0c', accent: '#2f5bff' },
  dark: { ground: '#0b0b0c', ink: '#f4f4f5', accent: '#5b7cff' },
} as const

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 32 } as const

export const radius = { sm: 8, md: 12, lg: 20, pill: 999 } as const

export const safe = {
  top: 'env(safe-area-inset-top, 0px)',
  bottom: 'env(safe-area-inset-bottom, 0px)',
} as const

/** Adds the device inset to a fixed distance. */
export function below(inset: keyof typeof safe, extra = 0) {
  return `calc(${safe[inset]} + ${extra}px)`
}
