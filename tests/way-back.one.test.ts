import { expect, open, test } from 'one/test'
import { features } from '../src/features/registry'

/** A tap lands on whatever is on top, so this also finds an invisible layer over the button. */
for (const { slug, title } of features) {
  test(`${title} leads back to home`, async () => {
    const app = await open(`/${slug}`)
    await app.clock.advance(1200)
    await app.getByRole('button', { name: 'Back to home' }).tap()
    await app.clock.advance(1200)
    await expect(app.getByTestId(`open-${slug}`)).toExist()
  })
}
