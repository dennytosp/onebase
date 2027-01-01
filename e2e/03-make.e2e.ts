import { expect } from 'e2e'
import { inBag, rest, signedIn, test } from './fixtures'

// The simulator has no camera: a reprint from the bag walks the same editor and print as a photo.

test('Make reprints a work from the bag in an ink, and it leads the gallery', async ({
  app,
  screen,
}) => {
  await app.restart()
  await signedIn(screen)
  await inBag(screen, ['signal-red', 'kiln-chorus'])
  await expect(screen.getByTestId('make-button')).toBeVisible()
  await rest(1200)
  await screen.getByTestId('make-button').tap()
  await expect(screen.getByTestId('make-bag')).toBeVisible()
  await rest(800)
  await screen.getByTestId('make-bag').tap()
  await screen.getByTestId('source-kiln-chorus').tap()
  await expect(screen.getByTestId('make-print')).toBeVisible()
  await rest(800)
  await screen.getByTestId('zoom-in').tap()
  await screen.getByTestId('crop-reset').tap()
  await screen.getByTestId('ink-riso').tap()
  await expect(screen.getByTestId('ink-riso')).toBeChecked()
  await screen.getByTestId('make-kind-object').tap()
  await expect(screen.getByTestId('make-kind-object')).toBeChecked()
  await screen.getByTestId('make-title').fill('Kiln at night')
  await screen.getByTestId('make-print').tap()
  await expect(screen.getByTestId('make-button')).toBeVisible()
  await expect(screen.getByText('Kiln at night')).toBeVisible()
})

test('a print opens as mine and can be removed', async ({ screen }) => {
  await rest(800)
  await screen.getByLabel(/^Open Kiln at night/).tap()
  await expect(screen.getByTestId('work-close')).toBeVisible()
  await expect(screen.getByTestId('work-remove')).toBeVisible()
  await rest(800)
  await screen.getByTestId('work-close').tap()
  await expect(screen.getByTestId('work-close')).toHaveCount(0)
})

test('leaving an edited print asks first: Keep editing stays, Retake empties, Discard leaves', async ({
  screen,
}) => {
  await rest(600)
  await screen.getByTestId('make-button').tap()
  await rest(800)
  await screen.getByTestId('make-bag').tap()
  await screen.getByTestId('source-signal-red').tap()
  await expect(screen.getByTestId('make-print')).toBeVisible()
  await rest(1000)
  await screen.getByTestId('ink-ink').tap()
  await expect(screen.getByTestId('ink-ink')).toBeChecked()
  await screen.getByTestId('make-close').tap()
  await expect(screen.getByTestId('discard')).toBeVisible()
  // A tap above the slip keeps editing and never reaches the inks under it.
  await screen.getByTestId('discard-scrim').tap()
  await expect(screen.getByTestId('discard')).toHaveCount(0)
  await expect(screen.getByTestId('ink-ink')).toBeChecked()
  await screen.getByTestId('make-close').tap()
  await expect(screen.getByTestId('discard')).toBeVisible()
  await screen.getByTestId('keep-editing').tap()
  await expect(screen.getByTestId('make-print')).toBeVisible()
  await screen.getByTestId('make-retake').tap()
  await expect(screen.getByTestId('make-print')).toHaveCount(0)
  await rest(800)
  await screen.getByTestId('make-bag').tap()
  await screen.getByTestId('source-signal-red').tap()
  await expect(screen.getByTestId('make-print')).toBeVisible()
  await rest(1000)
  await screen.getByTestId('ink-kraft').tap()
  await expect(screen.getByTestId('ink-kraft')).toBeChecked()
  await screen.getByTestId('make-close').tap()
  await screen.getByTestId('discard').tap()
  await expect(screen.getByTestId('make-button')).toBeVisible({ timeout: 10_000 })
})
