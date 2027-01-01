import { palette } from '../theme/tokens'

type BarcodeProps = { value: string; height?: number; color?: string }

/** Bars drawn from the text itself, so every handle has its own. Decorative: it scans as nothing. */
export function Barcode({ value, height = 44, color = palette.ink }: BarcodeProps) {
  const bars = barsOf(value)
  const total = bars.reduce((sum, bar) => sum + bar.width + bar.gap, 0)
  let x = 0
  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${total} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ display: 'block', color }}
    >
      <path
        fill="currentColor"
        d={bars
          .map((bar) => {
            const path = `M${x} 0h${bar.width}v${height}h-${bar.width}z`
            x += bar.width + bar.gap
            return path
          })
          .join('')}
      />
    </svg>
  )
}

function barsOf(value: string) {
  let seed = 2166136261
  for (const letter of value) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619)
  const bars: { width: number; gap: number }[] = []
  for (let index = 0; index < 46; index++) {
    seed = Math.imul(seed ^ (seed >>> 13), 2246822507)
    bars.push({ width: 1 + ((seed >>> 3) & 3), gap: 1 + ((seed >>> 7) & 1) })
  }
  return bars
}
