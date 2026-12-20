export type Corner = readonly [number, number]

export const TICKET = { width: 292, main: 150, stub: 72 } as const
/** How far the two halves drift apart once they are torn. */
export const GAP = 12
const TEETH = 18
const DEPTH = 5

/** The same uneven number for the same tooth. Even teeth would look cut, not torn. */
const uneven = (index: number) => {
  const value = Math.sin(index * 41.7 + 3.1) * 9301.7
  return value - Math.floor(value)
}

/** The line along which the paper gives way, from left to right, around a height of 0. */
export function tornLine(width: number): Corner[] {
  return Array.from({ length: TEETH + 1 }, (_, index) => {
    const up = index % 2 === 0 ? -1 : 1
    return [(index / TEETH) * width, up * DEPTH * (0.35 + 0.65 * uneven(index))] as const
  })
}

const join = (corners: readonly Corner[]) =>
  corners.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')

/** Both halves as paths. They share the torn line, so laid together they are one sheet again. */
export function halves({ width, main, stub }: typeof TICKET) {
  const r = 18
  const line = tornLine(width)
  const lower = [...line].reverse().map(([x, y]) => [x, y + main] as const)
  return {
    main: `M${r} 0H${width - r}a${r} ${r} 0 0 1 ${r} ${r}L${join(lower)}V${r}a${r} ${r} 0 0 1 ${r} ${-r}Z`,
    stub: `M${join(line.map(([x, y]) => [x, y + DEPTH] as const))}V${stub + DEPTH - r}a${r} ${r} 0 0 1 ${-r} ${r}H${r}a${r} ${r} 0 0 1 ${-r} ${-r}Z`,
    rise: DEPTH,
  }
}

/** Widths of the bars of a code, dark and light in turn. They add up to `width`. */
export function bars(width: number, count = 25) {
  const raw = Array.from({ length: count }, (_, index) => 1 + Math.floor(uneven(index + 40) * 3))
  const total = raw.reduce((sum, each) => sum + each, 0)
  return raw.map((each) => (each / total) * width)
}

/** The star under a finger that slides along the row. */
export function starAt(x: number, pitch: number, count = 5) {
  return Math.min(count, Math.max(1, Math.ceil(x / pitch)))
}
