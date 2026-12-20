import { expect, open, test } from 'one/test'

/** Into a page from its card, and back onto it, the way a person does it. */
test('a card opens its page and the page goes back onto its card', async () => {
  const app = await open('/')
  await app.getByTestId('open-encore').tap()
  await app.clock.advance(1500)
  await expect(app.getByTestId('act-kai')).toExist()
  await app.getByRole('button', { name: 'Back to home' }).tap()
  await app.clock.advance(1500)
  await expect(app.getByTestId('act-kai')).toHaveCount(0)
  // The card answers again, so nothing was left lying over the home screen.
  await app.getByTestId('open-encore').tap()
  await app.clock.advance(1500)
  await expect(app.getByTestId('act-kai')).toExist()
})

test('leaving in the middle of opening turns around', async () => {
  const app = await open('/')
  await app.getByTestId('open-encore').tap()
  await app.clock.advance(420)
  await app.getByRole('button', { name: 'Back to home' }).tap()
  await app.clock.advance(1500)
  await expect(app.getByTestId('act-kai')).toHaveCount(0)
  await expect(app.getByTestId('open-encore')).toExist()
})
