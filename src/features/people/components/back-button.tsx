import { Icon, Pressable } from '#shared'

/** The way back down the stack, a full 44 points. */
export function BackButton({ onPress, testId }: { onPress: () => void; testId: string }) {
  return (
    <Pressable
      label="Back"
      onPress={onPress}
      testId={testId}
      style={{
        width: 44,
        height: 44,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon name="back" size={24} />
    </Pressable>
  )
}
