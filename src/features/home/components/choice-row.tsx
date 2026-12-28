import { Icon, Pressable, palette, space, type } from '#shared'

type ChoiceRowProps = {
  label: string
  selected: boolean
  onPress: () => void
  testId?: string
}

/** One choice in a grouped list, with a check on the chosen one. */
export function ChoiceRow({ label, selected, onPress, testId }: ChoiceRowProps) {
  return (
    <Pressable
      label={label}
      selected={selected}
      onPress={onPress}
      testId={testId}
      style={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 48,
        padding: `0 ${space.lg}px`,
      }}
    >
      <span style={{ ...type.body, color: palette.ink }}>{label}</span>
      {selected ? (
        <span data-testid={testId ? `${testId}-chosen` : undefined} style={{ display: 'flex' }}>
          <Icon name="check" size={20} color={palette.accent} weight={2.2} />
        </span>
      ) : null}
    </Pressable>
  )
}
