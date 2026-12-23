import * as UI from 'one/ui'
import { useValue } from 'one/values'
import { useEffect, useMemo, useRef } from 'react'
import { burst } from '../lib/burst'
import { easeTo } from '../motion/springs'
import { canDraw } from '../platform/canDraw'
import { Sketch } from './Sketch'

const { Drawing } = UI

type ConfettiProps = {
  /** Counts the celebrations. Every higher number throws once more. */
  fire: number
  colors?: readonly string[]
  /** Points the paper flies. The canvas is as large as that, around the middle of its parent. */
  reach?: number
  count?: number
}

const PARTY = ['#ffd166', '#ff5d8f', '#7b61ff', '#34d399', '#ffffff'] as const

/** Paper thrown from the middle of its parent. It takes no touches and draws only while it flies. */
export function Confetti({ fire, colors = PARTY, reach = 260, count = 36 }: ConfettiProps) {
  const time = useValue(0)
  const fired = useRef(fire)
  const size = reach * 2.4
  const paints = useMemo(
    () =>
      canDraw()
        ? colors.map((color) => {
            const paint = Drawing.Paint()
            paint.setAntiAlias(true)
            paint.setColor(Drawing.Color(color))
            return paint
          })
        : [],
    [colors],
  )

  useEffect(() => {
    if (fire <= fired.current) return
    fired.current = fire
    time.set(0)
    time.setSource(easeTo(1, 1500))
  }, [fire, time])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        marginLeft: -size / 2,
        marginTop: -size / 2,
        width: size,
        height: size,
        pointerEvents: 'none',
      }}
    >
      <Sketch
        width={size}
        height={size}
        signals={[time]}
        draw={(canvas) => {
          for (const bit of burst(time.get(), reach, count)) {
            const paint = paints[bit.hue % paints.length]
            if (!paint) continue
            paint.setAlphaf(bit.alpha)
            canvas.save()
            canvas.translate(size / 2 + bit.x, size / 2 + bit.y)
            canvas.rotate(bit.turn, 0, 0)
            const half = bit.size / 2
            canvas.drawRect(Drawing.XYWHRect(-half, -half * 0.6, bit.size, bit.size * 0.6), paint)
            canvas.restore()
          }
        }}
      />
    </div>
  )
}
