import { palette, radius } from '../theme/tokens'
import { type } from '../theme/type'
import { Icon } from './icon'
import type { IconName } from './icons'
import { Pressable } from './pressable'

type InkButtonProps = {
  label: string
  onPress: () => void
  tone?: 'ink' | 'red' | 'outline'
  icon?: IconName
  disabled?: boolean
  /** Fills its row, for the main action of a screen. */
  wide?: boolean
  testId?: string
}

/** A rubber-stamped button: square corners, typed label, 48 points tall at least. */
export function InkButton({
  label,
  onPress,
  tone = 'ink',
  icon,
  disabled = false,
  wide = false,
  testId,
}: InkButtonProps) {
  const fill = tone === 'ink' ? palette.ink : tone === 'red' ? palette.red : 'transparent'
  const text = tone === 'outline' ? palette.ink : palette.onInk
  return (
    <Pressable
      label={label}
      onPress={onPress}
      disabled={disabled}
      testId={testId}
      style={{
        minHeight: 52,
        width: wide ? '100%' : undefined,
        padding: '0 20px',
        borderRadius: radius.sm,
        backgroundColor: fill,
        border: tone === 'outline' ? `2px solid ${palette.ink}` : 'none',
        opacity: disabled ? 0.38 : 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        boxSizing: 'border-box',
      }}
    >
      {icon ? <Icon name={icon} size={20} color={text} /> : null}
      <span style={{ ...type.label, color: text }}>{label}</span>
    </Pressable>
  )
}
