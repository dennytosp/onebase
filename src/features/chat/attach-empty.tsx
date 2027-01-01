import { InkButton, palette, Stamp, space, type } from '#shared'

/** Nothing bagged yet: say where works come from. */
export function AttachEmpty({ onBrowse }: { onBrowse: () => void }) {
  return (
    <div
      data-testid="attach-empty"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: space.md,
        padding: `${space.lg}px 0`,
      }}
    >
      <Stamp size="heading" framed tilt={-3}>
        Bag is empty
      </Stamp>
      <p style={{ ...type.body, color: palette.muted }}>
        Bag a work in the Gallery and it will be here to send.
      </p>
      <InkButton label="Open the Gallery" icon="grid" onPress={onBrowse} testId="attach-browse" />
    </div>
  )
}
