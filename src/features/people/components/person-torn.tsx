import { below, InkButton, palette, Stamp, space, type } from '#shared'

/** A handle nobody carries: say so plainly and offer the way back. */
export function PersonTorn({ handle, onBack }: { handle: string; onBack: () => void }) {
  return (
    <main
      data-testid="person-screen"
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        backgroundColor: palette.ground,
        padding: `${below('top', space.xxl)} ${space.lg}px ${below('bottom', space.xxl)}`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: space.lg,
      }}
    >
      <Stamp size="title" framed tilt={-3}>
        Torn out
      </Stamp>
      <p
        style={{
          ...type.mono,
          color: palette.red,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        @{handle || 'nobody'}
      </p>
      <p style={{ ...type.body, color: palette.muted }}>
        This page has been torn out of the book. The maker may have changed their handle.
      </p>
      <InkButton label="Back to the gallery" icon="back" onPress={onBack} testId="person-back" />
    </main>
  )
}
