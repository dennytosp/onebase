import type { Screen } from '@e2e-dev/core'
import { test as base } from '@e2e-dev/mobile'
import { expect } from 'e2e'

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

/**
 * Waits for a motion to come to rest before the next tap. Locators find a control as soon as it
 * exists, while it may still be flying in, and a tap on a moving target can land beside it.
 */
export const rest = (ms: number) => new Promise((done) => setTimeout(done, ms))

/**
 * A failed test can hand the next file a fresh install. Each file starts from the gallery: if the
 * welcome is showing, it signs in the way a person would.
 */
export async function signedIn(screen: Screen) {
  const next = screen.getByTestId('welcome-next')
  const make = screen.getByTestId('make-button')
  await expect
    .poll(async () => (await make.isVisible()) || (await next.isVisible()), { timeout: 15_000 })
    .toBe(true)
  if (await make.isVisible()) return
  await rest(1600)
  for (let step = 0; step < 3; step++) {
    await screen.getByTestId('welcome-next').tap()
    await rest(900)
  }
  await screen.getByTestId('sign-in-name').fill('Lin Tran')
  await screen.getByTestId('sign-in-submit').tap()
  await expect(make).toBeVisible({ timeout: 10_000 })
}

/** Puts these works in the bag from the gallery, whatever the bag held before. */
export async function inBag(screen: Screen, ids: readonly string[]) {
  for (const id of ids) {
    const toggle = screen.getByTestId(`bag-${id}`)
    if (!(await toggle.isChecked())) await toggle.tap()
    await expect(toggle).toBeChecked()
  }
}
