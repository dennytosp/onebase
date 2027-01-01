import { fixed } from '../shared/theme/tokens'

/**
 * Who this app is. Change it here and the home screen, the native projects, the windows and the
 * scripts follow. It is read before the app is built, so it imports nothing from One.
 */
export const brand = {
  /** On the home screen, under the app icon and in the title of a window. */
  name: 'kraft',
  /** Opens the app from a link: `kraft://drops`. */
  scheme: 'kraft',
  bundleId: 'com.dennytosp.kraft',
  /** The launch screen is the closed bag; the first frame the app draws is the same kraft. */
  ground: fixed.light.ground,
  groundDark: fixed.dark.ground,
} as const
