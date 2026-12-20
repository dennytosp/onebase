import { useInterpolate, type Value } from 'one/values'
import { below, useOffset } from '#core'
import { type Act, acts } from '../data'

type TourTitleProps = { position: Value<number>; page: Value<number> }

const CLAMP = { left: 'clamp', right: 'clamp' } as const

/** The name of the tour in its own letters. The lines leave at different speeds. */
export function TourTitle({ position, page }: TourTitleProps) {
  const opacity = useInterpolate(page, [0, 0.4], [1, 0], CLAMP)
  const translateY = useInterpolate(page, [0, 1], [0, -70], CLAMP)
  return (
    <div
      motion={{ opacity, translateY }}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: below('top', 46),
        height: 150,
        pointerEvents: 'none',
      }}
    >
      {acts.map((act, at) => (
        <div
          key={act.id}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Line act={act} index={at} position={position} text={act.tour[0]} travel={150} />
          <Line act={act} index={at} position={position} text={act.tour[1]} travel={270} />
        </div>
      ))}
    </div>
  )
}

type LineProps = {
  act: Act
  index: number
  position: Value<number>
  text: string
  travel: number
}

function Line({ act, index, position, text, travel }: LineProps) {
  const offset = useOffset(position, index)
  const translateX = useInterpolate(offset, [-1, 1], [-travel, travel])
  const opacity = useInterpolate(offset, [-0.55, 0, 0.55], [0, 1, 0], CLAMP)
  return (
    <span
      motion={{ translateX, opacity }}
      style={{
        fontFamily: act.font,
        fontStyle: act.italic ? 'italic' : 'normal',
        fontWeight: act.italic ? 400 : 900,
        fontSize: act.size,
        lineHeight: `${Math.round(act.size * 0.94)}px`,
        letterSpacing: -1,
        whiteSpace: 'nowrap',
        color: '#ffffff',
      }}
    >
      {text}
    </span>
  )
}
