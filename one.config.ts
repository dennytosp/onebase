import type { OneProjectOptions } from 'one'

export default {
  app: {
    name: 'onebase',
    scheme: 'onebase',
    version: '0.1.0',
    icon: { source: 'assets/icon.png', backgroundColor: '#08080a' },
  },
  router: { root: 'routes' },
  web: { defaultRenderMode: 'spa' },
  native: {
    app: {
      ios: { bundleId: 'com.dennytosp.onebase' },
      // The same ground as the home screen, so the app does not open with a white flash.
      splash: { source: 'assets/mark.svg', backgroundColor: '#08080a', width: 96 },
    },
  },
} satisfies OneProjectOptions
