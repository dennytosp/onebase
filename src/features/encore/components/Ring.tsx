import { useValue, Values } from 'one/values'
import { useEffect } from 'react'
import { colors } from '../theme'

const SIZE = 24

/** Turns while the box office is asked. */
export function Ring({ on }: { on: boolean }) {
  const turn = useValue(0)
  useEffect(() => {
    if (!on) return
    const round = [
      { at: 0, value: 0 },
      { at: 900, value: Math.PI * 2 },
    ]
    turn.setSource(Values.timeline(round, { iterations: Number.POSITIVE_INFINITY }))
    return () => turn.stopAnimation()
  }, [on, turn])
  return (
    <span motion={{ rotate: turn }} style={{ display: 'block', width: SIZE, height: SIZE }}>
      <svg width={SIZE} height={SIZE} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2.5a9.5 9.5 0 1 1-9.5 9.5"
          fill="none"
          stroke={colors.paper}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}
