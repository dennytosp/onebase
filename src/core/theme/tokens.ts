export const palette = {
  ink: '#08080a',
  coal: '#121216',
  slate: '#1c1c22',
  mist: 'rgba(255, 255, 255, 0.62)',
  haze: 'rgba(255, 255, 255, 0.38)',
  line: 'rgba(255, 255, 255, 0.12)',
  veil: 'rgba(255, 255, 255, 0.08)',
  white: '#ffffff',
} as const

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 } as const

export const radius = { sm: 10, md: 16, lg: 24, xl: 32, pill: 999 } as const

export const safe = {
  top: 'env(safe-area-inset-top, 0px)',
  bottom: 'env(safe-area-inset-bottom, 0px)',
} as const

/** Adds the device inset to a fixed distance. */
export function below(inset: keyof typeof safe, extra = 0) {
  return `calc(${safe[inset]} + ${extra}px)`
}
