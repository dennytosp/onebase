import { style } from 'one'
import type { MotionStyle } from 'one/values'
import type { ReactNode } from 'react'

type PressableProps = {
  label: string
  onPress?: () => void
  children: ReactNode
  /** Put the radius and `overflow: 'hidden'` here, so the corners shrink with the press. */
  style?: One.CSSProperties
  motion?: MotionStyle
  disabled?: boolean
  selected?: boolean
  testId?: string
}

/** The press answer is CSS, so it starts on the touch itself and costs no JavaScript. */
const press = style({
  transform: { default: 'scale(1)', active: 'scale(0.955)' },
  transitionProperty: 'transform',
  transitionDuration: { default: '320ms', active: '90ms' },
  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
})

const reset = {
  border: 0,
  padding: 0,
  margin: 0,
  background: 'none',
  color: 'inherit',
  fontFamily: 'system-ui',
  textAlign: 'left',
} satisfies One.CSSProperties

export function Pressable({
  label,
  onPress,
  children,
  style: override,
  motion,
  disabled,
  selected,
  testId,
}: PressableProps) {
  return (
    <button
      {...press}
      motion={motion}
      type="button"
      aria-label={label}
      aria-pressed={selected}
      disabled={disabled}
      data-testid={testId}
      onClick={onPress}
      style={{ ...reset, ...override }}
    >
      {children}
    </button>
  )
}
