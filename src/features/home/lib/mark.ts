/**
 * The mark, "1b", drawn by hand on a 1024 square: a "1" with a short flag, and a "b" whose bowl sits
 * at the foot of its stem. scripts/mark.ts writes the app icon and the launch screen from it, and the
 * app draws the same strokes, so the launch screen and the first frame of the app lie on each other.
 * Paths only: the native renderer draws a path, not every SVG shape.
 */
export const MARK = {
  size: 1024,
  stroke: 112,
  strokes: [
    'M290 368 L370 304 V720',
    'M534 304 V720',
    // The bowl: a circle of radius 102 around 636, 618, as two arcs.
    'M534 618 A102 102 0 1 0 738 618 A102 102 0 1 0 534 618 Z',
  ],
} as const
