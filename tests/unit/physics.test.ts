import { describe, expect, test } from 'bun:test'
import { bounded, projectMomentum, rubberBand, snapIndex } from '../../src/shared/motion/physics'

describe('snapIndex', () => {
  const rest = { velocity: 0, count: 5 }

  test('returns to the nearest item without a flick', () => {
    expect(snapIndex({ ...rest, position: 1.4, from: 1 })).toBe(1)
    expect(snapIndex({ ...rest, position: 1.6, from: 1 })).toBe(2)
  })

  test('a flick reaches the next item, however short the drag was', () => {
    expect(snapIndex({ ...rest, position: 1.08, velocity: 0.9, from: 1 })).toBe(2)
    expect(snapIndex({ ...rest, position: 0.92, velocity: -0.9, from: 1 })).toBe(0)
  })

  test('flicked back, a half finished drag returns', () => {
    expect(snapIndex({ ...rest, position: 1.45, velocity: -1, from: 1 })).toBe(1)
    expect(snapIndex({ ...rest, position: 0.55, velocity: 1, from: 1 })).toBe(1)
  })

  test('one swipe turns one page, even past its middle and at speed', () => {
    expect(snapIndex({ ...rest, position: 1.8, velocity: 9, from: 1 })).toBe(2)
    expect(snapIndex({ ...rest, position: 0.2, velocity: -9, from: 1 })).toBe(0)
  })

  test('never leaves the list or travels past its reach', () => {
    expect(snapIndex({ position: 4.2, velocity: 40, count: 5, from: 4 })).toBe(4)
    expect(snapIndex({ position: -0.3, velocity: -40, count: 5, from: 0 })).toBe(0)
    expect(snapIndex({ position: 1, velocity: 90, count: 20, from: 1, reach: 3 })).toBe(4)
  })
})

describe('edges', () => {
  test('rubberBand resists more the further it is pulled', () => {
    const short = rubberBand(0.2, 1)
    const long = rubberBand(2, 1)
    expect(short).toBeLessThan(0.2)
    expect(long / 2).toBeLessThan(short / 0.2)
    expect(rubberBand(-0.2, 1)).toBeCloseTo(-short)
  })

  test('bounded passes values inside the range through', () => {
    expect(bounded(2, 0, 4)).toBe(2)
    expect(bounded(4.5, 0, 4)).toBeGreaterThan(4)
    expect(bounded(4.5, 0, 4)).toBeLessThan(4.5)
  })

  test('momentum keeps the direction of the flick', () => {
    expect(projectMomentum(3)).toBeGreaterThan(0)
    expect(projectMomentum(-3)).toBeLessThan(0)
  })
})
