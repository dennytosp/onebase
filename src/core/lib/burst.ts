import { clamp } from '../motion/physics'

export type Bit = { x: number; y: number; size: number; turn: number; alpha: number; hue: number }

/** The same scattered number for the same bit, 0 to 1. Evenly spaced ones would fly as a ring. */
const scatter = (index: number, salt: number) => {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453
  return value - Math.floor(value)
}

/** Paper bits at time `t` (0 to 1), around the point they are thrown from. Pure, so any frame can be drawn alone. */
export function burst(t: number, reach: number, count = 36): Bit[] {
  const time = clamp(t, 0, 1)
  if (time === 0 || time === 1) return []
  const out = 1 - (1 - time) ** 3
  return Array.from({ length: count }, (_, index) => {
    const speed = 0.25 + scatter(index, 1) * 0.85
    const angle = -Math.PI / 2 + (scatter(index, 2) - 0.5) * Math.PI * 1.15
    return {
      x: Math.cos(angle) * speed * reach * out,
      y: Math.sin(angle) * speed * reach * out + time * time * reach * 0.8,
      size: 6 + (index % 4) * 2,
      turn: (index * 47 + time * (260 + index * 22)) % 360,
      alpha: clamp((1 - time) * 2.4, 0, 1),
      hue: index,
    }
  })
}
