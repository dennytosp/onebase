import { fixed } from '../shared/theme/tokens'

/**
 * Who this app is. Change it here and the home screen, the native projects, the windows and the
 * scripts follow. It is read before the app is built, so it imports nothing from One.
 */
export const brand = {
  /** On the home screen, under the app icon and in the title of a window. */
  name: 'onebase',
  /** Opens the app from a link: `onebase://settings`. */
  scheme: 'onebase',
  bundleId: 'com.dennytosp.onebase',
  /** Behind the launch screen, in each scheme. The first screen has the same, so nothing flashes. */
  ground: fixed.light.ground,
  groundDark: fixed.dark.ground,
} as const
