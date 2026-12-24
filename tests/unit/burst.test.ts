import { describe, expect, test } from 'bun:test'
import { burst } from '../../src/shared/lib/burst'

describe('confetti', () => {
  test('there is nothing to draw before and after it flies', () => {
    expect(burst(0, 200)).toEqual([])
    expect(burst(1, 200)).toEqual([])
  })

  test('the paper spreads instead of flying as one ring', () => {
    const far = burst(0.3, 200).map(({ x, y }) => Math.hypot(x, y))
    expect(Math.max(...far) / Math.min(...far)).toBeGreaterThan(2)
  })
})
