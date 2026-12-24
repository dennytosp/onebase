import * as UI from 'one/ui'
import { brand } from '#brand'
import { lazy } from '#shared'

const { Drawing } = UI

export const MARK_SIZE = 44
const CENTER = MARK_SIZE / 2
const POINTS = 72

type Shape = (angle: number) => number

/** Polar radii. Every shape shares the angle, so any two of them can mix. */
const shapes: readonly Shape[] = [
  () => 17,
  (angle) => 15.5 + 3.5 * Math.cos(angle * 4),
  (angle) => 15.5 + 3.2 * Math.cos(angle * 3),
]

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

export function markRadius(clock: number, angle: number) {
  const index = Math.floor(clock) % shapes.length
  const from = shapes[index]
  const to = shapes[(index + 1) % shapes.length]
  if (!from || !to) return 0
  const progress = easeInOut(clock - Math.floor(clock))
  return from(angle) + (to(angle) - from(angle)) * progress
}

type Place = { turn?: number; x?: number; y?: number; scale?: number }

/** The outline at a moment. Without a place it fills its own box of `MARK_SIZE`. */
export function markPath(clock: number, place: Place = {}) {
  const { x: left = CENTER, y: top = CENTER, scale = 1 } = place
  const builder = Drawing.PathBuilder.Make()
  const turn = clock * 0.7 + (place.turn ?? 0)
  for (let point = 0; point <= POINTS; point += 1) {
    const angle = (point / POINTS) * Math.PI * 2
    const reach = markRadius(clock, angle) * scale
    const x = left + Math.cos(angle + turn) * reach
    const y = top + Math.sin(angle + turn) * reach
    if (point === 0) builder.moveTo(x, y)
    else builder.lineTo(x, y)
  }
  return builder.close().build()
}

export const markPaint = lazy(() => {
  const paint = Drawing.Paint()
  paint.setAntiAlias(true)
  paint.setShader(
    Drawing.Shader.MakeLinearGradient(
      { x: 0, y: 0 },
      { x: MARK_SIZE, y: MARK_SIZE },
      brand.mark.map((color) => Drawing.Color(color)),
      null,
      Drawing.TileMode.Clamp,
    ),
  )
  return paint
})
