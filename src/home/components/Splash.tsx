import { useSafeAreaInsets, useWindowSize } from 'one'
import * as UI from 'one/ui'
import { useInterpolate, type Value } from 'one/values'
import { useMemo, useRef } from 'react'
import { lazy, palette, Sketch } from '#core'
import { MARK_SIZE, markPaint, markPath } from '../lib/markShapes'
import { splashAt } from '../lib/splash'

const { Drawing } = UI
const HALF = MARK_SIZE / 2
const ECHOES = [0.16, 0.32] as const
const CLAMP = { left: 'clamp', right: 'clamp' } as const
const STILL = 96

const ground = lazy(() => {
  const paint = Drawing.Paint()
  paint.setColor(Drawing.Color(palette.ink))
  return paint
})

const rimPaint = lazy(() => {
  const paint = markPaint().copy()
  paint.setStyle(Drawing.PaintStyle.Stroke)
  return paint
})

type SplashProps = { time: Value<number>; onDrawn: () => void; onSkip: () => void }

/** The launch screen comes alive. All of it is one canvas, so its parts cannot drift apart. */
export function Splash({ time, onDrawn, onSkip }: SplashProps) {
  const { width, height } = useWindowSize()
  const { top } = useSafeAreaInsets()
  const screen = useMemo(() => ({ width, height, inset: top }), [height, top, width])

  const ready = useRef({ drawing: false, picture: false })
  const arrived = (part: 'drawing' | 'picture') => {
    ready.current[part] = true
    if (ready.current.drawing && ready.current.picture) onDrawn()
  }

  // A canvas shows up a little after the page. Until then the same picture lies under it.
  const floor = useInterpolate(time, [0.4, 0.41], [1, 0], CLAMP)
  const still = useInterpolate(time, [0.03, 0.04], [1, 0], CLAMP)

  return (
    <div
      aria-hidden="true"
      onClick={onSkip}
      style={{ position: 'absolute', inset: 0, zIndex: 100 }}
    >
      <div
        motion={{ opacity: floor }}
        style={{ position: 'absolute', inset: 0, backgroundColor: palette.ink }}
      />
      <img
        src="/art/mark.webp"
        alt=""
        onLoad={() => arrived('picture')}
        motion={{ opacity: still }}
        style={{
          position: 'absolute',
          left: (width - STILL) / 2,
          top: (height - STILL) / 2,
          width: STILL,
          height: STILL,
        }}
      />
      <Sketch
        width={width}
        height={height}
        signals={[time]}
        style={{ position: 'absolute', left: 0, top: 0 }}
        draw={(canvas) => {
          arrived('drawing')
          const { mark, echo, hole, rim } = splashAt(time.get(), screen)
          /** Draws in the units of the mark, around a point of the screen. */
          const at = (x: number, y: number, scale: number, paint: () => void) => {
            canvas.save()
            canvas.translate(x - HALF * scale, y - HALF * scale)
            canvas.scale(scale, scale)
            paint()
            canvas.restore()
          }

          const opening = markPath(hole.clock, {
            turn: hole.turn,
            x: width / 2,
            y: height / 2,
            scale: hole.scale,
          })
          canvas.save()
          if (hole.scale > 0) canvas.clipPath(opening, Drawing.ClipOp.Difference, true)
          canvas.drawPaint(ground())
          canvas.restore()

          if (hole.scale > 0) {
            at(width / 2, height / 2, hole.scale, () => {
              const paint = rimPaint()
              paint.setStrokeWidth(7 / hole.scale)
              paint.setAlphaf(rim)
              canvas.drawPath(markPath(hole.clock, { turn: hole.turn }), paint)
            })
          }
          for (const late of ECHOES) {
            at(mark.x, mark.y, mark.scale * (1 + late * 2.2 * echo), () => {
              const paint = markPaint()
              paint.setAlphaf(echo * (0.42 - late))
              canvas.drawPath(markPath(mark.clock - late, { turn: mark.turn - late * 2.4 }), paint)
            })
          }
          at(mark.x, mark.y, mark.scale, () => {
            const paint = markPaint()
            paint.setAlphaf(1)
            canvas.drawPath(markPath(mark.clock, { turn: mark.turn }), paint)
          })
        }}
      />
    </div>
  )
}
