import { expect } from 'e2e'
import { rest, signedIn, test } from './fixtures'

test('kinds filter the gallery and All brings everything back', async ({ app, screen }) => {
  await app.restart()
  await signedIn(screen)
  await expect(screen.getByTestId('make-button')).toBeVisible()
  await rest(1200)
  await screen.getByTestId('kind-object').tap()
  await expect(screen.getByTestId('tile-kiln-chorus')).toBeVisible()
  await expect(screen.getByTestId('tile-signal-red')).toHaveCount(0)
  await screen.getByTestId('kind-all').tap()
  await expect(screen.getByTestId('tile-signal-red')).toBeVisible()
})

test('a work goes in the bag and comes out again', async ({ screen }) => {
  await screen.getByTestId('bag-signal-red').tap()
  await expect(screen.getByTestId('bag-signal-red')).toBeChecked()
  await screen.getByTestId('bag-signal-red').tap()
  await expect(screen.getByTestId('bag-signal-red')).not.toBeChecked()
  await screen.getByTestId('bag-signal-red').tap()
  await screen.getByTestId('bag-kiln-chorus').tap()
  await expect(screen.getByTestId('bag-kiln-chorus')).toBeChecked()
})

test('a work opens from its tile and closes back into it', async ({ screen }) => {
  await screen.getByTestId('tile-signal-red').tap()
  await expect(screen.getByTestId('work-close')).toBeVisible()
  await rest(800)
  await screen.getByTestId('work-close').tap()
  await expect(screen.getByTestId('work-close')).toHaveCount(0)
  await expect(screen.getByTestId('tile-signal-red')).toBeVisible()
})

test('a maker has a page to follow them from', async ({ screen }) => {
  await screen.getByTestId('maker-signal-red').tap()
  await expect(screen.getByTestId('follow-button')).toBeVisible()
  await screen.getByTestId('follow-button').tap()
  await expect(screen.getByTestId('follow-button')).toHaveAccessibleName(/Unfollow/)
  await screen.getByTestId('person-back').tap()
  await expect(screen.getByTestId('make-button')).toBeVisible()
  await rest(600)
  await screen.getByTestId('kind-following').tap()
  await expect(screen.getByTestId('tile-signal-red')).toBeVisible()
  await expect(screen.getByTestId('tile-kiln-chorus')).toHaveCount(0)
  await screen.getByTestId('kind-all').tap()
})
