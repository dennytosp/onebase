import type { MotionStyle } from 'one/values'
import { MARK } from '../theme/mark'
import { palette } from '../theme/tokens'

type SealProps = { size: number; motion?: MotionStyle }

/** The mark stamped over the seam of the shut bag, where the launch screen has it. */
export function Seal({ size, motion }: SealProps) {
  return (
    <svg
      motion={motion}
      width={size}
      height={size}
      viewBox={`0 0 ${MARK.size} ${MARK.size}`}
      aria-hidden="true"
      style={{ color: palette.red }}
    >
      {MARK.strokes.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={MARK.stroke}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}
