import { InkButton } from '#shared'

type RemindButtonProps = { on: boolean; onPress: () => void; wide?: boolean; testId?: string }

/** Outlined until you ask to be reminded, then inked solid with a check. */
export function RemindButton({ on, onPress, wide = false, testId }: RemindButtonProps) {
  return (
    <InkButton
      label={on ? 'Reminded' : 'Remind me'}
      icon={on ? 'check' : 'bell'}
      tone={on ? 'ink' : 'outline'}
      onPress={onPress}
      wide={wide}
      testId={testId}
    />
  )
}
