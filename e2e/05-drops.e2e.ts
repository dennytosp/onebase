import { expect } from 'e2e'
import { rest, signedIn, test } from './fixtures'

test('a drop is reminded from its card and from its sheet', async ({ app, screen }) => {
  await app.restart()
  await signedIn(screen)
  await rest(1200)
  await screen.getByRole('tab', 'Drops').tap()
  await expect(screen.getByTestId('drop-remind-soft-armour')).toBeVisible({ timeout: 10_000 })
  await screen.getByTestId('drop-remind-soft-armour').tap()
  await expect(screen.getByTestId('drop-remind-soft-armour')).toHaveAccessibleName('Reminded')
  await screen.getByTestId('drop-open-soft-armour').tap()
  await expect(screen.getByTestId('drop-sheet-remind')).toBeVisible()
  await rest(700)
  await screen.getByTestId('drop-sheet-remind').tap()
  await expect(screen.getByTestId('drop-sheet-remind')).toHaveAccessibleName('Remind me')
  await screen.getByTestId('drop-close').tap()
  await expect(screen.getByTestId('drop-sheet-remind')).toHaveCount(0)
})
