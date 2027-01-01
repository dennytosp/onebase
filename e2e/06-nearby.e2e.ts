import { expect } from 'e2e'
import { inBag, rest, signedIn, test } from './fixtures'

test('looking finds people, a swap lands a work in the bag, and Stop ends it', async ({
  app,
  screen,
}) => {
  await app.restart()
  await signedIn(screen)
  await inBag(screen, ['signal-red', 'kiln-chorus'])
  await rest(1200)
  await screen.getByRole('tab', 'Nearby').tap()
  await expect(screen.getByTestId('nearby-start')).toBeVisible()
  await screen.getByTestId('nearby-start').tap()
  await expect(screen.getByTestId('peer-solefold')).toBeVisible({ timeout: 8000 })
  await screen.getByTestId('peer-solefold').tap()
  await screen.getByTestId('offer-signal-red').tap()
  await expect(screen.getByText('Done')).toBeVisible({ timeout: 6000 })
  await screen.getByText('Done').tap()
  await rest(600)
  await screen.getByTestId('nearby-stop').tap()
  await expect(screen.getByTestId('nearby-start')).toBeVisible()
})
