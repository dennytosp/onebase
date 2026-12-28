import type { OneProjectOptions } from 'one'
import { brand } from './src/app/brand'

export default {
  app: {
    name: brand.name,
    scheme: brand.scheme,
    version: '0.1.0',
    icon: { source: 'assets/icon.png', backgroundColor: brand.groundDark },
  },
  router: { root: 'routes' },
  web: { defaultRenderMode: 'spa' },
  native: {
    app: {
      ios: { bundleId: brand.bundleId },
      splash: {
        source: 'assets/mark.svg',
        backgroundColor: brand.ground,
        width: 88,
        dark: { source: 'assets/mark-dark.svg', backgroundColor: brand.groundDark },
      },
    },
  },
} satisfies OneProjectOptions
