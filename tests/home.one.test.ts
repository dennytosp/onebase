import { expect, open, test } from 'one/test'
import { brand } from '#brand'

test('home opens on its first tab', async () => {
  const app = await open('/')
  await expect(app.getByText(brand.name)).toExist()
})

test('Explore opens by its link', async () => {
  const app = await open('/explore')
  await expect(app.getByRole('heading', { name: 'Explore' })).toExist()
})

test('Settings opens by its link', async () => {
  const app = await open('/settings')
  await expect(app.getByText('Appearance')).toExist()
})

// The bar is UIKit on iOS, which the headless lanes do not draw; the web lane has its own.
test(
  'the tab bar switches between the tabs',
  async () => {
    const app = await open('/')
    await app.getByRole('tab', { name: 'Settings' }).tap()
    await expect(app.getByText('Appearance')).toExist()
    await app.getByRole('tab', { name: 'Home' }).tap()
    await expect(app.getByText(brand.name)).toExist()
  },
  { targets: ['web'] },
)

test('settings checks the chosen scheme', async () => {
  const app = await open('/settings')
  await app.getByTestId('scheme-dark').tap()
  await app.clock.settle()
  await expect(app.getByTestId('scheme-dark-chosen')).toHaveCount(1)
  await expect(app.getByTestId('scheme-system-chosen')).toHaveCount(0)
})
