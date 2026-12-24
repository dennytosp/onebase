import { useLeave } from '../arrival/use-leave'
import type { IconName } from './icons'
import { RoundButton } from './round-button'

type BackButtonProps = {
  icon?: 'back' | 'close' | 'grid'
  background?: string
  color?: string
  /** While something is open the same button closes that first, and its icon says so. */
  inside?: { icon: IconName; label: string; onPress: () => void; background?: string } | null
}

/** Leaves the feature. Every feature shows one, in its own colors. */
export function BackButton({ icon = 'back', background, color, inside }: BackButtonProps) {
  const leave = useLeave()
  return (
    <RoundButton
      icon={inside?.icon ?? icon}
      label={inside?.label ?? 'Back to home'}
      background={inside?.background ?? background}
      color={color}
      onPress={inside?.onPress ?? leave}
    />
  )
}
