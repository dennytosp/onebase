import type { Value } from 'one/values'
import { palette } from '#shared'
import { useRingMotion } from './use-radar-pulse'

type RadarRingProps = { pulse: Value<number>; offset: number }

/** One ring of ink spreading out from the middle. */
export function RadarRing({ pulse, offset }: RadarRingProps) {
  const ring = useRingMotion(pulse, offset)
  return (
    <div
      aria-hidden="true"
      motion={{ scale: ring.scale, opacity: ring.opacity }}
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '50%',
        border: `2px solid ${palette.red}`,
        boxSizing: 'border-box',
        pointerEvents: 'none',
      }}
    />
  )
}
