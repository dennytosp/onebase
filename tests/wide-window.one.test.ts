import { expect, open, test } from 'one/test'

/** The window of a desktop or a browser: the page still lies on top, and its parts can be reached. */
test('Encore opens from its card and sells tickets in a wide window', async () => {
  const app = await open({ path: '/', width: 1280, height: 800 })
  await app.getByTestId('open-encore').tap()
  await app.clock.advance(1500)
  await app.getByTestId('act-kai').tap()
  await app.clock.advance(1400)
  await app.getByRole('button', { name: 'One more' }).tap()
  await app.clock.advance(600)
  await app.getByRole('button', { name: 'Buy for $114' }).tap()
  await app.clock.advance(2200)
  await expect(app.getByTestId('ticket')).toHaveCount(1)
})
