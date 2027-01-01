/** Deals items into `count` columns, each to the shortest so far, keeping their order in a column. */
export function columns<T>(items: T[], heightOf: (item: T) => number, count: number) {
  const cols: T[][] = Array.from({ length: count }, () => [])
  const heights = new Array<number>(count).fill(0)
  for (const item of items) {
    let shortest = 0
    for (let index = 1; index < count; index++) {
      if ((heights[index] ?? 0) < (heights[shortest] ?? 0) - 0.01) shortest = index
    }
    cols[shortest]?.push(item)
    heights[shortest] = (heights[shortest] ?? 0) + heightOf(item)
  }
  return cols
}
