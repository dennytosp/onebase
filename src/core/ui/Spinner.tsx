import { useValue, Values } from 'one/values'
import { useEffect } from 'react'

type SpinnerProps = { size: number; color: string; on: boolean }

/** Three quarters of a ring. It turns only while something is being waited for. */
export function Spinner({ size, color, on }: SpinnerProps) {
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
    <span motion={{ rotate: turn }} style={{ display: 'block', width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2.5a9.5 9.5 0 1 1-9.5 9.5"
          fill="none"
          stroke={color}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}
