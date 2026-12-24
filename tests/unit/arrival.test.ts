import { describe, expect, test } from 'bun:test'
import { arrivalEnds, type Box, coverBox } from '../../src/shared/arrival/geometry'
import { mix } from '../../src/shared/motion/physics'

const screen = { width: 402, height: 874 }
const card: Box = { x: 16, y: 400, width: 370, height: 236 }
const ratio = 900 / 1350
const picture = coverBox({ x: 16, y: 380, width: 370, height: 304 }, ratio)

/** Where a layer puts a point, at some moment of the way, in screen coordinates. */
function at(progress: number, ends: ReturnType<typeof arrivalEnds>, layer: 'page' | 'face') {
  const { frame } = ends
  const way = ends[layer]
  const scale = mix(way.card.scale, way.page.scale, progress)
  const x = mix(frame.card.x, frame.page.x, progress) + mix(way.card.x, way.page.x, progress)
  const y = mix(frame.card.y, frame.page.y, progress) + mix(way.card.y, way.page.y, progress)
  return (box: Box): Box => ({
    x: x + box.x * scale,
    y: y + box.y * scale,
    width: box.width * scale,
    height: box.height * scale,
  })
}

describe('a card that becomes a page', () => {
  test('coverBox fills the frame, keeps the ratio and stays centered', () => {
    const box = coverBox({ x: 10, y: 20, width: 100, height: 50 }, 1)
    expect(box).toEqual({ x: 10, y: -5, width: 100, height: 100 })
    expect(coverBox({ x: 0, y: 0, width: 50, height: 100 }, 1).width).toBe(100)
  })

  test.each([
    ['a large photograph', { x: 22, y: 264, width: 357, height: 554 }],
    ['a small cell', { x: 16, y: 284, width: 46, height: 58 }],
    ['the whole screen', { x: 0, y: 0, ...screen }],
  ])('the picture stays on itself the whole way to %s', (_, frame) => {
    const hero = coverBox(frame, ratio)
    const ends = arrivalEnds({ card, picture, hero, screen })
    // The face is measured from the card, the page from the screen.
    const onFace = { ...picture, x: picture.x - card.x, y: picture.y - card.y }
    for (const progress of [0, 0.2, 0.5, 0.8, 1]) {
      const page = at(progress, ends, 'page')(hero)
      const face = at(progress, ends, 'face')(onFace)
      for (const side of ['x', 'y', 'width', 'height'] as const) {
        expect(page[side]).toBeCloseTo(face[side], 4)
      }
    }
    expect(at(0, ends, 'page')(hero).width).toBeCloseTo(picture.width, 4)
    expect(at(1, ends, 'page')(hero).y).toBeCloseTo(hero.y, 4)
  })
})
