/**
 * The mark: a paper bag drawn with one stroke, in the stamped red, on kraft. scripts/mark.ts writes
 * the app icon and the launch screen from it, and the cover draws the same shape over the launch.
 */
export const MARK = {
  size: 1024,
  stroke: 64,
  strokes: ['M312 404 H712 L676 800 H348 Z', 'M420 404 V352 A92 92 0 0 1 604 352 V404'],
} as const
