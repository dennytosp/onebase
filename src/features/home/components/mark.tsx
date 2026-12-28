import { palette } from '#shared'
import { MARK } from '../lib/mark'

type MarkProps = { size: number; color?: string }

/** The "1b" mark, the same strokes as the app icon and the launch screen. */
export function Mark({ size, color = palette.ink }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${MARK.size} ${MARK.size}`}
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0, color }}
    >
      {MARK.strokes.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={MARK.stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  )
}
