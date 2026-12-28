import { expect, open, test } from 'one/test'

/** The smallest phone and a desktop window: every tab still draws what it holds. */
const sizes = [
  { width: 375, height: 667 },
  { width: 1280, height: 800 },
] as const

for (const size of sizes) {
  for (const path of ['/', '/explore', '/settings']) {
    test(`${path} draws in ${size.width} by ${size.height}`, async () => {
      const app = await open({ path, ...size })
      await expect(app.getByRole('heading')).toHaveCount(path === '/settings' ? 2 : 1)
    })
  }
}
