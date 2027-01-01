/**
 * Pure math for the looking rings. One pulse runs 0 to 1 again and again; each ring is the same
 * pulse shifted by `offset` and wrapped, so all rings come from one clock and never drift apart.
 */

export type Track = { input: number[]; output: number[] }

/** A ring's life over one pulse: born small and faint, fading as it reaches the edge. */
export const RING_PHASES = [0, 0.14, 1]
export const RING_SCALE = [0.22, 0.33, 1]
export const RING_OPACITY = [0, 0.55, 0]

/** Linear lookup of `phase` in a piecewise line. */
export function sampleAt(phase: number, phases: readonly number[], values: readonly number[]) {
  for (let index = 1; index < phases.length; index += 1) {
    const end = phases[index] ?? 1
    if (phase <= end) {
      const start = phases[index - 1] ?? 0
      const from = values[index - 1] ?? 0
      const to = values[index] ?? 0
      return end === start ? to : from + ((phase - start) / (end - start)) * (to - from)
    }
  }
  return values[values.length - 1] ?? 0
}

/** The wrap happens where the line is invisible, a hair after the end of the old life. */
const SEAM = 0.001

/**
 * The stops for `useInterpolate(pulse, input, output)` of a ring that is `offset` (0 to 1) ahead
 * of the pulse. Inputs strictly increase from 0 to 1.
 */
export function ringTrack(
  offset: number,
  phases: readonly number[],
  values: readonly number[],
): Track {
  if (offset <= 0 || offset >= 1) return { input: [...phases], output: [...values] }
  const points: [number, number][] = [[0, sampleAt(offset, phases, values)]]
  phases.forEach((phase, index) => {
    const value = values[index] ?? 0
    if (phase > offset) points.push([phase - offset, value])
    else if (phase < offset) points.push([phase - offset + 1 + (phase === 0 ? SEAM : 0), value])
  })
  points.push([1, sampleAt(offset, phases, values)])
  points.sort((a, b) => a[0] - b[0])
  return { input: points.map((point) => point[0]), output: points.map((point) => point[1]) }
}

/** Where a peer sits on the rings: further out the further away, spread round by the golden angle. */
export function peerSpot(metres: number, index: number, reach = 24) {
  const radius = 0.16 + 0.3 * Math.min(1, metres / reach)
  const angle = ((index * 137.5 - 60) * Math.PI) / 180
  return { x: 0.5 + radius * Math.cos(angle), y: 0.5 + radius * Math.sin(angle) }
}
