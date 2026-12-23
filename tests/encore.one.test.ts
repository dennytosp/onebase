import { expect, open, test } from 'one/test'
import { touch } from './touch'

test('a card grows into its page and sells tickets', async () => {
  const app = await open('/encore')
  await app.getByTestId('act-kai').tap()
  await app.clock.advance(1400)
  await expect(app.getByRole('button', { name: 'Buy for $76' })).toExist()
  await app.getByRole('button', { name: 'One more' }).tap()
  await app.clock.advance(1400)
  await app.getByRole('button', { name: 'Buy for $114' }).tap()
  await app.clock.advance(1400)
  await expect(app.getByRole('button', { name: 'See you there' })).toExist()
  await app.getByRole('button', { name: 'Back to the cards' }).tap()
  await app.clock.advance(1400)
  await expect(app.getByTestId('act-kai')).toExist()
})

test(
  'a sale hands out a ticket that can be put away and taken out again',
  async () => {
    const app = await open('/encore')
    await app.getByTestId('act-kai').tap()
    await app.clock.settle()
    await app.getByTestId('star-3').tap()
    await app.clock.advance(400)
    await expect(app.getByRole('img', { name: '3 of 5 stars' })).toExist()
    await app.getByTestId('encore-action').tap()
    await expect(app.getByTestId('ticket')).toHaveCount(0)
    await app.clock.advance(2200)
    await expect(app.getByTestId('ticket')).toHaveCount(1)
    await expect(app.getByText('Admit 2')).toExist()
    await app.drag({ x: 200, y: 430 }, { x: 320, y: 700 }, { durationMs: 160 })
    await app.clock.advance(1200)
    // It is back in the button, and the button brings it out again.
    await expect(app.getByTestId('ticket')).toHaveCount(0)
    await app.getByRole('button', { name: 'See you there' }).tap()
    await app.clock.advance(1200)
    await app.getByTestId('ticket-shade').tap()
    await app.clock.advance(1200)
    await app.getByRole('button', { name: 'Back to the cards' }).tap()
    await app.clock.settle()
    await expect(app.getByTestId('act-kai')).toExist()
  },
  touch,
)
