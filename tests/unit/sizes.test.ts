import { describe, expect, test } from 'bun:test'
import { BUTTON, encoreLayout } from '../../src/features/encore/lib/layout'
import { homeGrid } from '../../src/home/lib/card'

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

test('the cards of the home screen lie in one column on a phone and in more in a window', () => {
  for (const { width } of phones) expect(homeGrid(width - 32).columns).toBe(1)
  const { columns, top } = homeGrid(1120 - 32)
  expect(columns).toBe(2)
  expect([0, 1, 2].map(top)).toEqual([0, 0, 252])
})
