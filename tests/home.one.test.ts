import { expect, open, test } from 'one/test'

test('home opens', async () => {
  const app = await open('/')
  await expect(app.getByText('onebase')).toExist()
})
