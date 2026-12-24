import { describe, expect, test } from 'bun:test'
import { BUTTON, encoreLayout, parallax, step } from '../../src/features/encore/lib/layout'
import { bars, halves, starAt, TICKET, tornLine } from '../../src/features/encore/lib/ticket'
import { coverFit } from '../../src/shared/motion/physics'

const layout = encoreLayout({ width: 402, height: 874 })

describe('encore', () => {
  test('everything on the card stays on the card', () => {
    const bottom = layout.top + layout.card.height
    expect(layout.small.y - layout.small.height / 2).toBeGreaterThan(layout.top)
    expect(layout.button.card.y + BUTTON).toBeLessThan(bottom)
    expect(layout.words.card + 84).toBeLessThan(layout.button.card.y)
  })

  test('the story, the nights and the tickets fit between the name and the button', () => {
    expect(layout.words.page + 108 + 42 + 16 + 60 + 16 + 40).toBeLessThan(layout.button.page.y)
  })

  test('the rows of the page are as far from each other as from the stars and the button', () => {
    for (const phone of [
      { width: 375, height: 667 },
      { width: 402, height: 874 },
      { width: 440, height: 956 },
    ]) {
      const { story, button } = encoreLayout(phone)
      expect(story.gap).toBeGreaterThanOrEqual(12)
      const end = story.top + 42 + 60 + 40 + story.gap * 2
      expect(Math.abs(button.page.y - end - story.gap)).toBeLessThanOrEqual(2)
    }
  })

  test('the neighbors show on both sides', () => {
    expect(layout.step - layout.card.width / 2).toBeLessThan(layout.width / 2 - 20)
  })

  test('the card photograph is a cut of the large one', () => {
    const fit = coverFit(layout.large, layout.small)
    expect(layout.large.width * fit.cover).toBeGreaterThanOrEqual(layout.small.width - 0.001)
    expect(layout.large.height * fit.cover).toBeGreaterThanOrEqual(layout.small.height - 0.001)
  })

  test('the backdrop lags behind its window and stands still in the middle', () => {
    expect(parallax(0, 400)).toBeCloseTo(0)
    expect(Math.abs(parallax(1, 400))).toBeLessThan(400)
    expect(Math.sign(parallax(1, 400))).toBe(-1)
  })

  test('tickets stay between one and the most', () => {
    expect(step(1, -1, 6)).toBe(1)
    expect(step(6, 1, 6)).toBe(6)
    expect(step(2, 1, 6)).toBe(3)
  })

  test('both halves of a ticket share the line they were torn along', () => {
    const line = tornLine(TICKET.width)
    expect(line[0]?.[0]).toBe(0)
    expect(line.at(-1)?.[0]).toBe(TICKET.width)
    const { main, stub, rise } = halves(TICKET)
    const middle = line[7]
    if (!middle) throw new Error('no tooth')
    expect(main).toContain(`${middle[0].toFixed(1)} ${(middle[1] + TICKET.main).toFixed(1)}`)
    expect(stub).toContain(`${middle[0].toFixed(1)} ${(middle[1] + rise).toFixed(1)}`)
    expect(bars(108).reduce((sum, each) => sum + each, 0)).toBeCloseTo(108)
  })

  test('a finger beside the stars still means the first or the last', () => {
    expect(starAt(-20, 16)).toBe(1)
    expect(starAt(40, 16)).toBe(3)
    expect(starAt(300, 16)).toBe(5)
  })
})
