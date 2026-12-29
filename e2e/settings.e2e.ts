import { expect } from 'e2e'
import { test } from './fixtures'

test('Settings switches the appearance', async ({ app, screen }) => {
  await app.restart()
  await screen.getByRole('tab', 'Settings').tap()
  await expect(screen.getByTestId('scheme-system')).toBeChecked()

  await screen.getByTestId('scheme-dark').tap()
  await expect(screen.getByTestId('scheme-dark')).toBeChecked()
  await expect(screen.getByTestId('scheme-system')).not.toBeChecked()

  await screen.getByTestId('scheme-system').tap()
  await expect(screen.getByTestId('scheme-system')).toBeChecked()
})
