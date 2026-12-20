import { useInterpolate, useValue } from 'one/values'
import { useEffect } from 'react'
import { springTo } from '../motion/springs'

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

type RollingNumberProps = {
  value: number
  /** Line height in points. It is also the height of the window a digit rolls through. */
  size: number
  pad?: number
  style?: One.CSSProperties
}

/** Digits that roll to their next value. Each column is one transform. */
export function RollingNumber({ value, size, pad = 1, style }: RollingNumberProps) {
  const digits = String(value).padStart(pad, '0').split('').map(Number)
  return (
    <span
      role="img"
      aria-label={String(value)}
      style={{ display: 'flex', height: size, overflow: 'hidden', ...style }}
    >
      {digits.map((digit, index) => (
        <DigitColumn key={digits.length - index} digit={digit} size={size} />
      ))}
    </span>
  )
}

function DigitColumn({ digit, size }: { digit: number; size: number }) {
  const position = useValue(digit)
  const translateY = useInterpolate(position, [0, 9], [0, -9 * size])

  useEffect(() => {
    if (position.get() !== digit) position.setSource(springTo(digit, 'morph'))
  }, [digit, position])

  return (
    <span motion={{ translateY }} style={{ display: 'flex', flexDirection: 'column' }}>
      {DIGITS.map((item) => (
        <span
          key={item}
          aria-hidden="true"
          style={{ height: size, lineHeight: `${size}px`, fontVariantNumeric: 'tabular-nums' }}
        >
          {item}
        </span>
      ))}
    </span>
  )
}
