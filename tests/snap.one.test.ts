import { expect, open, test } from 'one/test'
import { touch } from './touch'

const left = { x: 290, y: 420 }

/** In Encore the card in the middle is the only one that can be opened, so it tells the page. */
test(
  'a short flick turns one page',
  async () => {
    const app = await open('/encore')
    await app.swipe(left, { x: 235, y: 420 }, { durationMs: 90 })
    await app.clock.settle()
    await expect(app.getByTestId('act-mira')).toExist()
  },
  touch,
)

test(
  'a long fast swipe turns one page and not two',
  async () => {
    const app = await open('/encore')
    await app.swipe({ x: 390, y: 420 }, { x: 20, y: 420 }, { durationMs: 110 })
    await app.clock.settle()
    await expect(app.getByTestId('act-mira')).toExist()
  },
  touch,
)

test(
  'a small slow drag returns',
  async () => {
    const app = await open('/encore')
    await app.drag(left, { x: 230, y: 420 }, { durationMs: 1200 })
    await app.clock.settle()
    await expect(app.getByTestId('act-kai')).toExist()
  },
  touch,
)
