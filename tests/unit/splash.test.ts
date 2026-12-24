import { describe, expect, test } from 'bun:test'
import { markHome, splashAt } from '../../src/features/home/lib/splash'

const phones = [
  { width: 375, height: 667, inset: 20 },
  { width: 402, height: 874, inset: 62 },
  { width: 440, height: 956, inset: 62 },
]

describe.each(phones)('the launch on $width by $height', (screen) => {
  test('starts as the still picture iOS shows', () => {
    const { mark, hole, echo } = splashAt(0, screen)
    expect(mark.x).toBe(screen.width / 2)
    expect(mark.y).toBe(screen.height / 2)
    expect(mark.scale * 44).toBeCloseTo(96)
    expect(mark.clock * 0.7).toBeCloseTo(Math.PI / 4)
    expect(hole.scale).toBe(0)
    expect(echo).toBe(0)
  })

  test('ends on the mark of the header, as the circle it begins with', () => {
    const { mark, hole, home } = splashAt(1, screen)
    expect(mark.x).toBeCloseTo(markHome(screen).x)
    expect(mark.y).toBeCloseTo(markHome(screen).y)
    expect(mark.scale).toBeCloseTo(1)
    expect(mark.clock % 3).toBeCloseTo(0)
    expect(home).toBe(1)
    // The narrowest part of the opening is past the corners.
    expect(hole.scale * 12).toBeGreaterThan(Math.hypot(screen.width, screen.height) / 2)
  })
})
