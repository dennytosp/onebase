import type { IconName } from './icons'
import { Pressable } from './pressable'
import { SwapIcon } from './swap-icon'

type RoundButtonProps = {
  icon: IconName
  label: string
  onPress?: () => void
  size?: number
  color?: string
  background?: string
  solid?: boolean
  style?: One.CSSProperties
}

export function RoundButton({
  icon,
  label,
  onPress,
  size = 40,
  color,
  background = 'rgba(255, 255, 255, 0.14)',
  solid,
  style,
}: RoundButtonProps) {
  return (
    <Pressable
      label={label}
      onPress={onPress}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: background,
        transition: 'background-color 260ms ease',
        ...style,
      }}
    >
      <SwapIcon name={icon} size={Math.round(size * 0.46)} color={color} solid={solid} />
    </Pressable>
  )
}
