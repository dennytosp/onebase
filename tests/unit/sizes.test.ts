import { describe, expect, test } from 'bun:test'
import { BUTTON, encoreLayout } from '../../src/features/encore/lib/layout'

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
