import { palette, radius } from '../theme/tokens'
import { type } from '../theme/type'
import { Pressable } from './pressable'

type StampChipProps = { label: string; selected: boolean; onPress: () => void; testId?: string }

/** A choice inked on the paper: outlined until chosen, then filled red. */
export function StampChip({ label, selected, onPress, testId }: StampChipProps) {
  return (
    <Pressable
      label={label}
      onPress={onPress}
      selected={selected}
      testId={testId}
      style={{
        minHeight: 44,
        padding: '0 12px',
        borderRadius: radius.sm,
        border: `2px solid ${selected ? palette.red : palette.ink}`,
        backgroundColor: selected ? palette.red : 'transparent',
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
        boxSizing: 'border-box',
      }}
    >
      <span style={{ ...type.label, color: selected ? palette.onInk : palette.ink }}>{label}</span>
    </Pressable>
  )
}
