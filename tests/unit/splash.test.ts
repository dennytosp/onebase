import { expect, test } from 'bun:test'
import { flight, HOME_MARK, LAUNCH_MARK } from '../../src/features/home/lib/splash'

const phone = { width: 402, height: 874, top: 62 }
const place = { left: 20, top: 62 + 16 }

test('the mark starts on the launch screen mark, in the middle of the screen', () => {
  const { box, dx, dy } = flight(phone, place)
  expect(box.size).toBe(LAUNCH_MARK)
  expect(box.left + dx + box.size / 2).toBe(phone.width / 2)
  expect(box.top + dy + box.size / 2).toBe(phone.height / 2)
})

test('the mark lands on its place on the home tab, at its size', () => {
  const { box, scale } = flight(phone, place)
  expect(box.size * scale).toBe(HOME_MARK)
  expect(box.left + box.size / 2).toBe(place.left + HOME_MARK / 2)
  expect(box.top + box.size / 2).toBe(place.top + HOME_MARK / 2)
})
