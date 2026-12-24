/** Pure math behind the way in and out of a feature. No One imports, so it is trivial to test. */

export type Box = { x: number; y: number; width: number; height: number }

/** Where a whole picture lies when it covers a frame, with the parts the frame cuts off. */
export function coverBox(frame: Box, ratio: number): Box {
  const width = Math.max(frame.width, frame.height * ratio)
  const height = width / ratio
  return {
    x: frame.x + (frame.width - width) / 2,
    y: frame.y + (frame.height - height) / 2,
    width,
    height,
  }
}

export type Placement = { x: number; y: number; scale: number }

type ArrivalInput = {
  /** The card on the home screen, and the whole picture on it, both on the screen. */
  card: Box
  picture: Box
  /** The same whole picture in the page that opens. */
  hero: Box
  screen: { width: number; height: number }
}

/**
 * The two ends of the way: at `card` the page is so small that its picture lies exactly on the
 * one on the home screen, at `page` it is itself. Everything between them is a straight line, so
 * the two pictures stay on each other the whole way. `page` and `face` are measured from the
 * corner of `frame`, which clips them.
 */
export function arrivalEnds({ card, picture, hero, screen }: ArrivalInput) {
  const small = picture.width / hero.width
  const inset = { x: picture.x - card.x, y: picture.y - card.y }
  return {
    frame: { card, page: { x: 0, y: 0, width: screen.width, height: screen.height } },
    page: {
      card: { x: inset.x - hero.x * small, y: inset.y - hero.y * small, scale: small },
      page: { x: 0, y: 0, scale: 1 },
    },
    face: {
      card: { x: 0, y: 0, scale: 1 },
      page: { x: hero.x - inset.x / small, y: hero.y - inset.y / small, scale: 1 / small },
    },
  }
}

export type ArrivalEnds = ReturnType<typeof arrivalEnds>
