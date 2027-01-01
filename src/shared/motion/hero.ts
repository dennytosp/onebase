export type Box = { left: number; top: number; width: number; height: number }

/** Tall photographs are cropped to this height over width, in the grid and opened alike. */
export const TALLEST = 1.5

export function ratioOf(width: number, height: number) {
  return Math.min(height / Math.max(width, 1), TALLEST)
}

/** Narrowed less than this, a picture keeps the full width and is cropped instead: thin dark slivers read as a fault. */
const SLIVER = 0.88

/**
 * Where an opened work sits: as wide as the window, unless that makes it taller than `share` of
 * the window; then it is narrowed, keeping its shape, and centred on the dark mat. A picture that
 * would only lose a sliver of width stays full width and is cropped to `share` instead.
 */
export function heroBox(
  screen: { width: number; height: number },
  ratio: number,
  share = 0.6,
): Box {
  const fits = Math.min(screen.width, (screen.height * share) / ratio)
  const width = fits >= screen.width * SLIVER ? screen.width : fits
  const height = Math.min(width * ratio, screen.height * share)
  return { left: (screen.width - width) / 2, top: 0, width, height }
}

/**
 * The move from a tile to the opened work. The frame takes the tile's own shape (`sx`, `sy`), the
 * picture inside it keeps one even scale (`scale`, enough to cover the tile), so a square crop opens
 * into a tall one without the photograph ever stretching. All of it is what the hero wears at 0.
 */
export function flightFrom(tile: Box, hero: Box) {
  const sx = tile.width / hero.width
  const sy = tile.height / hero.height
  return {
    sx,
    sy,
    scale: Math.max(sx, sy),
    dx: tile.left + tile.width / 2 - (hero.left + hero.width / 2),
    dy: tile.top + tile.height / 2 - (hero.top + hero.height / 2),
  }
}

/** At `progress` of the flight, the picture's scale inside a frame scaled to `frame`. */
export function counterScale(scale: number, frame: number, progress: number) {
  const now = scale + (1 - scale) * Math.min(1, Math.max(0, progress))
  return now / Math.max(frame, 0.0001)
}
