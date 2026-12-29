import { expect } from 'e2e'
import { test } from './fixtures'

test('the tab bar opens each tab and comes back', async ({ app, screen }) => {
  await app.restart()
  await expect(screen.getByTestId('tab-title')).toHaveText('onebase')

  for (const tab of ['Explore', 'Settings']) {
    await screen.getByRole('tab', tab).tap()
    await expect(screen.getByRole('tab', tab)).toBeSelected()
    await expect(screen.getByTestId('tab-title')).toHaveText(tab)
  }

  await screen.getByRole('tab', 'Home').tap()
  await expect(screen.getByTestId('tab-title')).toHaveText('onebase')
})
