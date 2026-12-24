import { useInterpolate } from 'one/values'
import { CLAMP } from '../motion/physics'
import { useToggleValue } from '../motion/use-toggle-value'
import { Icon } from './icon'
import { Pressable } from './pressable'

type LikeButtonProps = {
  liked: boolean
  onToggle: () => void
  size?: number
  color?: string
  /** The empty heart. */
  outline?: string
  background?: string
  testId?: string
}

/** The outline stays; a painted heart pops over it. */
export function LikeButton({
  liked,
  onToggle,
  size = 44,
  color = '#ff4d6d',
  outline,
  background = 'rgba(255, 255, 255, 0.14)',
  testId,
}: LikeButtonProps) {
  const on = useToggleValue(liked, 'pop')
  const scale = useInterpolate(on, [0, 1], [0.2, 1])
  const opacity = useInterpolate(on, [0, 0.3], [0, 1], CLAMP)

  return (
    <Pressable
      label={liked ? 'Remove from favorites' : 'Add to favorites'}
      selected={liked}
      testId={testId}
      onPress={onToggle}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: background,
      }}
    >
      <Icon name="heart" size={size * 0.48} color={outline} />
      <div
        motion={{ scale, opacity }}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name="heart" size={size * 0.48} color={color} solid />
      </div>
    </Pressable>
  )
}
