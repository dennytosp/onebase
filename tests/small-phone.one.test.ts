import { expect, open, test } from 'one/test'

/**
 * The smallest phone. A tap lands on whatever is on top and nowhere if its target lies off the
 * screen, so walking through a feature here finds rows that are cut off and parts that overlap.
 */
const small = (path: string) => open({ path, width: 375, height: 667 })

test('Encore sells tickets on the smallest phone', async () => {
  const app = await small('/encore')
  await app.clock.advance(900)
  await app.getByTestId('act-kai').tap()
  await app.clock.advance(1400)
  await app.getByRole('button', { name: 'One more' }).tap()
  await app.clock.advance(600)
  await app.getByRole('button', { name: 'Buy for $114' }).tap()
  await app.clock.advance(2200)
  await expect(app.getByTestId('ticket')).toHaveCount(1)
})
