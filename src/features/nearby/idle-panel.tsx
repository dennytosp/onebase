import { InkButton, palette, Stamp, space, type } from '#shared'

type IdlePanelProps = { onStart: () => void }

/** Before looking: what this does, and the one thing to do. */
export function IdlePanel({ onStart }: IdlePanelProps) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: space.lg, flex: 1 }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: space.md,
          flex: 1,
          justifyContent: 'center',
        }}
      >
        <Stamp as="h2" size="poster" color={palette.ink} tilt={-2}>
          Nobody yet.
        </Stamp>
        <p style={{ ...type.mono, color: palette.ink, maxWidth: 340 }}>
          The swap meet. kraft finds people within a few metres over Wi‑Fi or Bluetooth, and you
          trade a work from your bag for one from theirs.
        </p>
        <p style={{ ...type.mono, color: palette.muted, maxWidth: 340 }}>
          No server. Nothing leaves the room.
        </p>
      </div>
      <InkButton
        label="Start looking"
        tone="red"
        icon="radar"
        wide
        onPress={onStart}
        testId="nearby-start"
      />
    </section>
  )
}
