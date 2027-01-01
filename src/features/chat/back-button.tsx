import { Icon, Pressable } from '#shared'

export function BackButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      label="Back"
      onPress={onPress}
      testId="thread-back"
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
