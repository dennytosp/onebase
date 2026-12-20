import { useInterpolate, type Value } from 'one/values'
import { Photo, useOffset } from '#core'
import { type Act, acts, photo } from '../data'
import { type EncoreLayout, parallax } from '../lib/layout'
import { colors } from '../theme'

type BackdropProps = { position: Value<number>; layout: EncoreLayout }

const CLAMP = { left: 'clamp', right: 'clamp' } as const

/** One window per act. The windows slide, the photographs behind them lag, so they wipe. */
export function Backdrop({ position, layout }: BackdropProps) {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {acts.map((act, at) => (
        <Window key={act.id} act={act} index={at} position={position} layout={layout} />
      ))}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(to bottom, rgba(8, 8, 10, 0.55), rgba(8, 8, 10, 0.12) 34%, rgba(8, 8, 10, 0.3) 60%, ${colors.page})`,
        }}
      />
    </div>
  )
}

type WindowProps = { act: Act; index: number; position: Value<number>; layout: EncoreLayout }

function Window({ act, index, position, layout }: WindowProps) {
  const { width, height } = layout
  const offset = useOffset(position, index)
  const slide = useInterpolate(offset, [-1, 1], [-width, width], CLAMP)
  const lag = useInterpolate(
    offset,
    [-1, 0, 1],
    [-1, 0, 1].map((at) => parallax(at, width)),
    CLAMP,
  )
  return (
    <div
      motion={{ translateX: slide }}
      style={{ position: 'absolute', left: 0, top: 0, width, height, overflow: 'hidden' }}
    >
      <div motion={{ translateX: lag }} style={{ width, height }}>
        <Photo src={photo(act)} tint={act.tint} />
      </div>
    </div>
  )
}
