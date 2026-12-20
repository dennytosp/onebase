import { useIsFocused } from 'one'
import { useValue, Values } from 'one/values'
import { useEffect } from 'react'
import { Sketch } from '#core'
import { MARK_SIZE, markPaint, markPath } from '../lib/markShapes'

const LOOP_MS = 9000

/** The logo: one outline that keeps turning into the next shape. */
export function MorphMark({ waiting }: { waiting: boolean }) {
  const clock = useValue(0)
  const focused = useIsFocused()

  // Home stays mounted behind a feature, where nobody sees it turn.
  useEffect(() => {
    if (!focused || waiting) return
    clock.setSource(
      Values.timeline(
        [
          { at: 0, value: 0 },
          { at: LOOP_MS, value: 3 },
        ],
        { iterations: Number.POSITIVE_INFINITY },
      ),
    )
    return () => clock.stopAnimation()
  }, [clock, focused, waiting])

  return (
    <Sketch
      width={MARK_SIZE}
      height={MARK_SIZE}
      style={{ opacity: waiting ? 0 : 1 }}
      signals={[clock]}
      draw={(canvas) => canvas.drawPath(markPath(clock.get()), markPaint())}
    />
  )
}
