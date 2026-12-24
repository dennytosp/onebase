import * as UI from 'one/ui'
import type { Value } from 'one/values'
import { canDraw } from '../platform/canDraw'

type Draw = Parameters<typeof UI.Canvas>[0]['draw']

type SketchProps = {
  width: number
  height: number
  draw: Draw
  signals?: readonly Value<number>[]
  style?: One.CSSProperties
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
