import { Icon, Pressable, palette, radius, type } from '#shared'
import { useFollowButton } from './use-follow-button'

type FollowButtonProps = { on: boolean; name: string; onPress: () => void }

/** Outlined until pressed, then stamped solid in ink. */
export function FollowButton({ on, name, onPress }: FollowButtonProps) {
  const stamp = useFollowButton(on)
  const text = on ? palette.onInk : palette.ink
  return (
    <Pressable
      label={on ? `Unfollow ${name}` : `Follow ${name}`}
      selected={on}
      onPress={onPress}
      testId="follow-button"
      style={{ flex: 1, minWidth: 0, minHeight: 52, display: 'flex' }}
    >
      <span
        motion={{ scale: stamp.scale, rotate: stamp.rotate }}
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          borderRadius: radius.sm,
          border: `2px solid ${palette.ink}`,
          backgroundColor: on ? palette.ink : 'transparent',
          boxSizing: 'border-box',
        }}
      >
        <Icon name={on ? 'check' : 'plus'} size={18} color={text} />
        <span style={{ ...type.label, color: text }}>{on ? 'Following' : 'Follow'}</span>
      </span>
    </Pressable>
  )
}
