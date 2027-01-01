import { expect } from 'e2e'
import { inBag, rest, signedIn, test } from './fixtures'

test('the bag keeps its works after the app is closed, and opens them', async ({ app, screen }) => {
  await app.restart()
  await signedIn(screen)
  await inBag(screen, ['signal-red', 'kiln-chorus'])
  await rest(1200)
  await screen.getByRole('tab', 'Bag').tap()
  await expect(screen.getByTestId('sign-out')).toBeVisible()
  await expect(screen.getByTestId('kept-signal-red')).toBeVisible()
  await screen.getByTestId('kept-signal-red').tap()
  await expect(screen.getByTestId('work-close')).toBeVisible()
  await rest(800)
  await screen.getByTestId('work-close').tap()
  await expect(screen.getByTestId('work-close')).toHaveCount(0)
})

test('closing the bag signs out and the welcome stays after a restart', async ({ app, screen }) => {
  await screen.scrollUntilVisible(screen.getByTestId('sign-out'), { direction: 'down' })
  await screen.getByTestId('sign-out').tap()
  await expect(screen.getByText('1/3')).toBeVisible({ timeout: 8000 })
  await app.restart()
  await expect(screen.getByText('1/3')).toBeVisible()
})
