import type { MotionStyle } from 'one/values'
import { palette } from '../theme/tokens'
import { type } from '../theme/type'

type StampProps = {
  children: string
  size?: 'poster' | 'title' | 'heading'
  color?: string
  /** Degrees. A hand-pressed stamp is never quite straight. */
  tilt?: number
  /** Draws the stamp's frame, as on a rubber stamp. */
  framed?: boolean
  as?: 'h1' | 'h2' | 'p' | 'span'
  motion?: MotionStyle
  testId?: string
}

/** A word inked on paper: condensed, upper case, a little crooked, never cross-faded. */
export function Stamp({
  children,
  size = 'title',
  color = palette.red,
  tilt = 0,
  framed = false,
  as: Tag = 'p',
  motion,
  testId,
}: StampProps) {
  return (
    <Tag
      data-testid={testId}
      motion={motion}
      style={{
        ...type[size],
        color,
        transform: tilt ? `rotate(${tilt}deg)` : undefined,
        alignSelf: 'flex-start',
        ...(framed
          ? { border: `3px solid ${color}`, borderRadius: 6, padding: '2px 10px 0' }
          : undefined),
      }}
    >
      {children}
    </Tag>
  )
}
