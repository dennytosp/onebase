import { Icon, type IconName, Pressable, palette, type } from '#shared'

type RoundButtonProps = {
  icon: IconName
  label: string
  onPress: () => void
  caption?: string
  disabled?: boolean
  testId?: string
}

/** A control on the dark till: a 44pt target, its icon on a paper disc, its name typed under it. */
export function RoundButton({ icon, label, onPress, caption, disabled, testId }: RoundButtonProps) {
  return (
    <Pressable
      label={label}
      onPress={onPress}
      disabled={disabled}
      testId={testId}
      style={{
        minWidth: 64,
        minHeight: 64,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        opacity: disabled ? 0.4 : 1,
      }}
    >
      <span
        style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: 'rgba(251, 249, 244, 0.14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={icon} size={22} color={palette.onInk} />
      </span>
      {caption ? (
        <span style={{ ...type.caption, color: palette.onInk, textTransform: 'uppercase' }}>
          {caption}
        </span>
      ) : null}
    </Pressable>
  )
}
