import { boxAt, clamp } from '#math'

export type Screen = { width: number; height: number }

const INSET = 14
export const BUTTON = 56
/** From the name on the page down to the lower edge of the stars. */
const NAMED = 93
/** Story, nights and tickets without the room between them. */
const STORY = 42 + 60 + 40
/** Both sides of the open page, for the rows and for the button. */
export const SIDE = 20
/** What the page shows under the photograph, down to the bottom of the screen. */
const PAGE = 414

/**
 * A card and the page it grows into, both in screen coordinates. The sheet, the photograph
 * and the button exist once and are placed for the page; the card is a smaller view of them.
 */
export function encoreLayout({ width, height }: Screen) {
  const card = { width: Math.round(width * 0.69), height: Math.round(height * 0.585) }
  const top = Math.round(height * 0.31)
  const left = (width - card.width) / 2
  const small = { width: card.width - INSET * 2, height: Math.round(card.height * 0.57) }
  const large = { width, height: Math.min(Math.round(height * 0.46), height - PAGE) }
  const words = top + INSET + small.height + 18
  const name = large.height + 22
  const button = height - 34 - 8 - BUTTON
  // The same room above, between and below the three rows, on every phone.
  const gap = Math.round((button - name - NAMED - STORY) / 4)
  return {
    width,
    height,
    card,
    /** Where the card of the home screen lands: on the photograph of the first act. */
    arrival: boxAt(width / 2, top + INSET + small.height / 2, small),
    top,
    left,
    step: card.width + 16,
    /** How far the neighbors hang below the middle card. */
    hang: 46,
    small: { ...small, x: width / 2, y: top + INSET + small.height / 2 },
    large: { ...large, x: width / 2, y: large.height / 2 },
    words: { card: words, page: name },
    story: { top: name + NAMED + gap, gap },
    button: {
      card: { y: top + card.height - INSET - BUTTON, width: small.width },
      page: { y: button, width: width - SIDE * 2 },
    },
  }
}

export type EncoreLayout = ReturnType<typeof encoreLayout>

/** Where a photograph of the backdrop stands while its window slides by. */
export function parallax(offset: number, width: number) {
  return clamp(offset, -1, 1) * width * -0.6
}

/** Tickets someone may hold: at least one, at most `most`. */
export function step(count: number, by: number, most: number) {
  return clamp(count + by, 1, most)
}
