import { palette } from '../shared/theme/tokens'

/**
 * Who this app is. Change it here and the home screen, the native projects, the windows and the
 * scripts follow. It is read before the app is built, so it imports nothing from One.
 */
export const brand = {
  /** On the home screen, under the app icon and in the title of a window. */
  name: 'onebase',
  /** Opens the app from a link: `onebase://encore`. */
  scheme: 'onebase',
  bundleId: 'com.dennytosp.onebase',
  /** Behind the launch screen. The home screen has the same one, so the app opens without a flash. */
  ground: palette.ink,
  /** The three colors of the mark, from its upper left to its lower right. */
  mark: ['#ffd166', '#ff5d8f', '#7b61ff'],
} as const
