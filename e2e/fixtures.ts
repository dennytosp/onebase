import { test as base } from '@e2e-dev/mobile'

/** Installs the fresh build once per run, with no data left from the last one. */
export const test = base.extend<Record<never, never>, { installed: true }>({
  installed: [
    async ({ device }, use) => {
      await device.installApp(undefined, { reinstall: true })
      await use(true)
    },
    { scope: 'worker', auto: true },
  ],
})
