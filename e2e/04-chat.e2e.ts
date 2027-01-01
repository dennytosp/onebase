import { expect } from 'e2e'
import { inBag, rest, signedIn, test } from './fixtures'

test('a line sent to a maker gets typing, then an answer', async ({ app, screen }) => {
  await app.restart()
  await signedIn(screen)
  await inBag(screen, ['signal-red', 'kiln-chorus'])
  await rest(1200)
  await screen.getByRole('tab', 'Chat').tap()
  await expect(screen.getByTestId('thread-solefold')).toBeVisible()
  await screen.getByTestId('thread-solefold').tap()
  await expect(screen.getByTestId('composer-field')).toBeVisible()
  await screen.getByTestId('composer-field').fill('Is the jacket still around?')
  await screen.getByTestId('composer-send').tap()
  await expect(screen.getByText('Is the jacket still around?')).toBeVisible()
  await expect(screen.getByLabel(/is typing/)).toBeVisible()
  await expect(screen.getByLabel(/is typing/)).toHaveCount(0, { timeout: 5000 })
})

test('a work from the bag is sent as a card that opens the work', async ({ screen }) => {
  await screen.getByTestId('attach-button').tap()
  await expect(screen.getByTestId('attach-signal-red')).toBeVisible()
  await screen.getByTestId('attach-signal-red').tap()
  await expect(screen.getByTestId('work-card-signal-red')).toBeVisible()
  await rest(2500)
  await screen.getByTestId('work-card-signal-red').tap()
  await expect(screen.getByTestId('work-close')).toBeVisible()
  await rest(800)
  await screen.getByTestId('work-close').tap()
  await screen.getByTestId('thread-back').tap()
  await expect(screen.getByTestId('thread-solefold')).toBeVisible()
})

test('a card tapped while writing opens clear of the keyboard', async ({ screen }) => {
  await screen.getByTestId('thread-solefold').tap()
  await expect(screen.getByTestId('work-card-signal-red')).toBeVisible()
  await screen.getByTestId('composer-field').tap()
  await rest(800)
  await screen.getByTestId('work-card-signal-red').tap()
  await expect(screen.getByTestId('work-message')).toBeVisible()
  await rest(900)
  // Message sits where the keyboard was: it only answers if the keyboard went first.
  await screen.getByTestId('work-message').tap()
  await expect(screen.getByTestId('work-close')).toHaveCount(0)
  // Signal Red is Teo's: his thread is pushed over Mira's.
  await expect(screen.getByRole('textbox', 'Write to Teo…')).toBeVisible()
})
