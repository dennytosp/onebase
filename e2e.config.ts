import { mobile } from '@e2e-dev/mobile'
import type { E2EConfig } from 'e2e'
import { brand } from './src/app/brand'

/**
 * End-to-end tests on the compiled iOS build, driven from outside the app.
 * Locators only: no model is called, so a run gives the same result every time.
 * Build first with `one build --target ios-simulator`; ONEBASE_SIM picks the simulator.
 */
export default {
  tests: 'e2e/**/*.e2e.ts',
  workers: 1,
  targets: [
    {
      name: 'ios',
      engine: mobile({
        platform: 'ios',
        device: process.env.ONEBASE_SIM ?? 'iPhone 17 Pro',
        // its own name, so a run never meets another project's session on the same machine
        session: `${brand.name}-ios`,
      }),
      app: {
        bundleId: brand.bundleId,
        appPath: `.one/native/ios-simulator/${brand.name}.app`,
      },
    },
  ],
} satisfies E2EConfig
