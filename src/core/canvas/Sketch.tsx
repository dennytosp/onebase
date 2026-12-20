import * as UI from 'one/ui'
import type { Value } from 'one/values'

type Draw = Parameters<typeof UI.Canvas>[0]['draw']

type SketchProps = {
  width: number
  height: number
  draw: Draw
  signals?: readonly Value<number>[]
  style?: One.CSSProperties
}

let supported: boolean | undefined

/** `one test` runs a headless host with no Skia, where the first Drawing call throws. */
export function canDraw() {
  if (supported !== undefined) return supported
  try {
    UI.Drawing.Paint().dispose()
    supported = true
  } catch {
    supported = false
  }
  return supported
}

/**
 * `UI.Canvas` that leaves an empty box where the host cannot draw, so screens
 * still open in headless tests. Create paints with `lazy()`, never at module scope.
 */
export function Sketch({ width, height, draw, signals, style }: SketchProps) {
  if (!canDraw()) return <div style={{ width, height, ...style }} />
  return (
    <UI.Canvas
      width={width}
      height={height}
      signals={[...(signals ?? [])]}
      draw={draw}
      style={style}
    />
  )
}

/** Builds a paint or path once, on first use. */
export function lazy<T>(make: () => T) {
  let made: T | undefined
  return () => {
    made ??= make()
    return made
  }
}
