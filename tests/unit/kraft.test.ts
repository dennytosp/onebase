import { describe, expect, test } from 'bun:test'
import { attachmentOf, attachmentText, previewOf } from '../../src/features/chat/lib/attachment'
import { initials, lastOf, merge } from '../../src/features/chat/lib/conversation'
import { nextAfter, REPLY_DELAY, repliesTo } from '../../src/features/chat/lib/replies'
import { dayOf } from '../../src/features/drops/lib/day-of'
import { columns } from '../../src/features/gallery/lib/masonry'
import {
  ASPECT,
  apertureFor,
  cropOf,
  cutOf,
  MAX_ZOOM,
  settle,
  slack,
  zoomAround,
} from '../../src/features/make/lib/frame'
import { peerSpot, ringTrack } from '../../src/features/nearby/lib/ring-track'
import { handleFrom } from '../../src/features/welcome/lib/pages'
import { counterScale, flightFrom, heroBox, ratioOf, TALLEST } from '../../src/shared/motion/hero'

describe('masonry columns', () => {
  test('deals each item to the shortest column, keeping order inside a column', () => {
    const heights = [1.5, 1, 1, 0.5, 1]
    const cols = columns([0, 1, 2, 3, 4], (index) => heights[index] ?? 0, 2)
    expect(cols).toEqual([
      [0, 3, 4],
      [1, 2],
    ])
  })

  test('no items, empty columns', () => {
    expect(columns([], () => 1, 3)).toEqual([[], [], []])
  })
})

describe('hero', () => {
  test('tall photographs are cropped to the tallest shape', () => {
    expect(ratioOf(1000, 3000)).toBe(TALLEST)
    expect(ratioOf(1000, 800)).toBeCloseTo(0.8)
  })

  test('an opened work is as wide as the window unless that makes it too tall', () => {
    expect(heroBox({ width: 390, height: 844 }, 1)).toEqual({
      left: 0,
      top: 0,
      width: 390,
      height: 390,
    })
    const tall = heroBox({ width: 390, height: 600 }, 1.5)
    expect(tall.height).toBeCloseTo(360)
    expect(tall.left).toBeCloseTo((390 - 240) / 2)
    // 800 × 1080 on an iPhone would leave 2% slivers: it stays full width, cropped.
    const near = heroBox({ width: 402, height: 874 }, 1.35)
    expect(near.width).toBe(402)
    expect(near.height).toBeCloseTo(874 * 0.6)
  })

  test('the flight starts on the tile, scaled evenly', () => {
    const hero = { left: 0, top: 0, width: 390, height: 390 }
    const flight = flightFrom({ left: 16, top: 200, width: 179, height: 179 }, hero)
    expect(flight.sx).toBeCloseTo(179 / 390)
    expect(flight.scale).toBeCloseTo(179 / 390)
    expect(flight.dx).toBeCloseTo(16 + 89.5 - 195)
    expect(flight.dy).toBeCloseTo(200 + 89.5 - 195)
    expect(flightFrom(hero, hero)).toEqual({ sx: 1, sy: 1, scale: 1, dx: 0, dy: 0 })
  })

  test('a square tile opening into a tall picture keeps the picture evenly scaled', () => {
    const hero = { left: 0, top: 0, width: 390, height: 585 }
    const flight = flightFrom({ left: 0, top: 0, width: 120, height: 120 }, hero)
    expect(flight.sy).toBeLessThan(flight.sx)
    // At the start the picture inside covers the square frame at one scale on both axes.
    const x = counterScale(flight.scale, flight.sx, 0) * flight.sx
    const y = counterScale(flight.scale, flight.sy, 0) * flight.sy
    expect(x).toBeCloseTo(y)
    expect(counterScale(flight.scale, 1, 1)).toBe(1)
  })
})

describe('welcome', () => {
  test('a handle is suggested from any name, accents and đ included', () => {
    expect(handleFrom('Nguyễn Hoàng Bảo Ngọc')).toBe('nguyen.hoang.bao.ngo')
    expect(handleFrom('Đặng Thu')).toBe('dang.thu')
  })
})

describe('drops', () => {
  test('the opening day prints like a till', () => {
    expect(dayOf(Date.UTC(2027, 0, 2))).toBe('SAT 02.01')
  })
})

describe('nearby', () => {
  test('ring tracks always start at 0, end at 1 and rise', () => {
    for (const offset of [0, 0.25, 0.5, 0.75]) {
      const track = ringTrack(offset, [0, 0.14, 1], [0, 0.55, 0])
      expect(track.input[0]).toBe(0)
      expect(track.input[track.input.length - 1]).toBe(1)
      for (let index = 1; index < track.input.length; index++) {
        expect(track.input[index] ?? 0).toBeGreaterThanOrEqual(track.input[index - 1] ?? 0)
      }
      expect(track.output[0]).toBeCloseTo(track.output[track.output.length - 1] ?? -1)
    }
  })

  test('nearer peers sit nearer the middle', () => {
    const near = peerSpot(1, 0)
    const far = peerSpot(20, 0)
    expect(Math.hypot(near.x - 0.5, near.y - 0.5)).toBeLessThan(
      Math.hypot(far.x - 0.5, far.y - 0.5),
    )
  })
})

describe('chat', () => {
  test('lines merge in time order and the last one wins', () => {
    const theirs = [{ id: 'a', from: 'them' as const, text: 'hi', at: 1 }]
    const mine = [{ id: 'b', from: 'me' as const, text: 'hello', at: 2 }]
    expect(merge(theirs, mine).map((line) => line.id)).toEqual(['a', 'b'])
    expect(lastOf(merge(mine, theirs))?.id).toBe('b')
  })

  test('clubs are stamped without the word club', () => {
    expect(initials('Ink & Paper Club')).toBe('IP')
    expect(initials('Mira Okafor')).toBe('MO')
  })
})

describe('print frame', () => {
  const photo = { width: 1000, height: 2000 }
  const frame = { width: 400, height: 500 }

  test('at zoom 1 the photograph just covers the aperture', () => {
    const crop = cropOf({ zoom: 1, x: 0, y: 0 }, photo, frame)
    expect(crop.width).toBe(1000)
    expect(crop.height).toBe(1250)
    expect(crop.y).toBe(375)
  })

  test('at rest no paper shows and zoom stays in range', () => {
    const rest = settle({ zoom: 9, x: 9999, y: -9999 }, photo, frame)
    expect(rest.zoom).toBe(MAX_ZOOM)
    const room = slack(photo, frame, rest.zoom)
    expect(rest.x).toBe(room.x)
    expect(rest.y).toBe(-room.y)
    expect(settle({ zoom: 0.2, x: 0, y: 0 }, photo, frame).zoom).toBe(1)
  })

  test('the crop stays inside the photograph wherever it is pushed', () => {
    const crop = cropOf({ zoom: 2, x: 5000, y: 5000 }, photo, frame)
    expect(crop.x).toBeGreaterThanOrEqual(0)
    expect(crop.y).toBeGreaterThanOrEqual(0)
    expect(crop.x + crop.width).toBeLessThanOrEqual(photo.width)
    expect(crop.y + crop.height).toBeLessThanOrEqual(photo.height)
  })

  test('zooming keeps the point under the fingers', () => {
    const next = zoomAround({ zoom: 1, x: 0, y: 0 }, 2, { x: 100, y: 50 })
    expect(next).toEqual({ zoom: 2, x: -100, y: -50 })
  })

  test('the aperture leaves room for the controls', () => {
    const box = apertureFor({ width: 390, height: 844 }, 330)
    expect(box.width).toBeLessThanOrEqual(358)
    expect(box.height).toBeLessThanOrEqual(844 - 330)
    expect(box.height / box.width).toBeCloseTo(ASPECT, 1)
  })
})

describe('chat attachments and replies', () => {
  test('a shared work travels as one line and reads back', () => {
    expect(attachmentOf(attachmentText('signal-red'))).toBe('signal-red')
    expect(attachmentOf('look at [work:signal-red]')).toBeNull()
    expect(previewOf({ from: 'me', text: '[work:kiln-chorus]' }, () => 'Kiln Chorus')).toBe(
      'You: Sent a work: Kiln Chorus',
    )
  })

  test('a burst of lines gets one answer, after the last of them', () => {
    const mine = [
      { id: 'a', from: 'me' as const, text: 'hi', at: 0 },
      { id: 'b', from: 'me' as const, text: 'love the coat', at: 500 },
      { id: 'c', from: 'me' as const, text: 'later', at: 10_000 },
    ]
    const replies = repliesTo('solefold', mine)
    expect(replies.map((reply) => reply.at)).toEqual([500 + REPLY_DELAY, 10_000 + REPLY_DELAY])
    expect(repliesTo('solefold', mine)).toEqual(replies)
    expect(nextAfter([1, 5, 3], 2)).toBe(3)
    expect(nextAfter([1], 2)).toBeUndefined()
  })
})

describe('a print cut as a window', () => {
  test('the cut is the crop as fractions of the photo', () => {
    expect(
      cutOf({ x: 100, y: 200, width: 400, height: 500 }, { width: 800, height: 1000 }),
    ).toEqual({
      x: 0.125,
      y: 0.2,
      w: 0.5,
      h: 0.5,
    })
  })
})
