import { expect } from 'e2e'
import { test } from './fixtures'

test('the launch lands on Home', async ({ app, screen }) => {
  await app.restart()
  await expect(screen.getByTestId('tab-title')).toHaveText('onebase')
  await expect(screen.getByTestId('home-mark')).toBeVisible()
  await expect(screen.getByRole('tab', 'Home')).toBeSelected()
})
