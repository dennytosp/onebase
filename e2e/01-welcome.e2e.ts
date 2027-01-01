import { expect } from 'e2e'
import { rest, test } from './fixtures'

// The files run in order on one install: each one starts where the last one left the app.

test('the welcome prints its slips, forward and back', async ({ app, screen }) => {
  await app.restart()
  await expect(screen.getByText('1/3')).toBeVisible()
  await rest(1600)
  await screen.getByTestId('welcome-next').tap()
  await expect(screen.getByText('2/3')).toBeVisible()
  await rest(500)
  await screen.getByText('Back').tap()
  await expect(screen.getByText('1/3')).toBeVisible()
  await rest(500)
  for (const step of ['2/3', '3/3']) {
    await screen.getByTestId('welcome-next').tap()
    await expect(screen.getByText(step)).toBeVisible()
    await rest(500)
  }
})

test('interests stamp on and off', async ({ screen }) => {
  await screen.getByTestId('interest-prints').tap()
  await expect(screen.getByTestId('interest-prints')).toBeChecked()
  await screen.getByTestId('interest-prints').tap()
  await expect(screen.getByTestId('interest-prints')).not.toBeChecked()
  await screen.getByTestId('interest-fashion').tap()
  await expect(screen.getByTestId('interest-fashion')).toBeChecked()
})

test('the sheet asks for a name, then the stamp opens the gallery', async ({ screen }) => {
  await screen.getByTestId('welcome-next').tap()
  await rest(1000)
  await screen.getByTestId('sign-in-submit').tap()
  await expect(screen.getByText('Write the name people know you by.')).toBeVisible()
  await screen.getByTestId('sign-in-name').fill('Lin Tran')
  await screen.getByTestId('sign-in-submit').tap()
  await expect(screen.getByTestId('make-button')).toBeVisible()
  await expect(screen.getByTestId('my-profile')).toBeVisible()
})
