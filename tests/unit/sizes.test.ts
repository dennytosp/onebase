import { describe, expect, test } from 'bun:test'
import { BUTTON, encoreLayout } from '../../src/features/encore/lib/layout'
import { homeGrid } from '../../src/features/home/lib/card'

/** The smallest phone this iOS runs on, the one the layouts are drawn for, and the largest. */
const phones = [
  { width: 375, height: 667 },
  { width: 402, height: 874 },
  { width: 440, height: 956 },
] as const

for (const phone of phones) {
  describe(`${phone.width} by ${phone.height}`, () => {
    test('what the open page of Encore needs stays above the bottom edge', () => {
      // Story, nights and tickets lie between the name and the button.
      const { words, button } = encoreLayout(phone)
      expect(words.page + 108 + 174).toBeLessThan(button.page.y)
      expect(button.page.y + BUTTON).toBeLessThan(phone.height)
    })
  })
}

for (const phone of phones) {
  test(`the page is all of a phone of ${phone.width}`, () => {
    expect(encoreLayout(phone).sheet).toEqual({ left: 0, width: phone.width })
  })
}

/** A tablet, and the windows of a desktop and a browser. */
const windows = [
  { width: 744, height: 1133 },
  { width: 1120, height: 760 },
  { width: 1920, height: 1080 },
] as const

for (const window of windows) {
  test(`Encore stays a card and a column of rows in ${window.width} by ${window.height}`, () => {
    const { card, sheet, small, button, story, step } = encoreLayout(window)
    expect(card.width).toBeLessThan(card.height)
    // As on a phone. A paper squeezed more on one side than on the other has oval corners.
    expect(card.width / sheet.width).toBeCloseTo(0.69, 1)
    expect(small.width).toBeLessThanOrEqual(button.page.width)
    expect(story.side * 2 + button.page.width).toBe(window.width)
    // The neighbors look in on both sides.
    expect(step - card.width / 2).toBeLessThan(window.width / 2)
  })
}

test('the cards of the home screen lie in one column on a phone and in more in a window', () => {
  for (const { width } of phones) expect(homeGrid(width - 32).columns).toBe(1)
  const { columns, top } = homeGrid(1120 - 32)
  expect(columns).toBe(2)
  expect([0, 1, 2].map(top)).toEqual([0, 0, 252])
})
