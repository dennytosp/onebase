import { expect, open, test } from 'one/test'
import { brand } from '#brand'

test('home opens', async () => {
  const app = await open('/')
  await expect(app.getByText(brand.name)).toExist()
})
