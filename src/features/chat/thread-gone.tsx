import { below, InkButton, palette, Stamp, space, type } from '#shared'

/** A thread that no longer exists: say so plainly and offer the way back. */
export function ThreadGone({ onBack }: { onBack: () => void }) {
  return (
    <main
      data-testid="thread-gone"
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
      <p style={{ ...type.bodyStrong, color: palette.ink }}>This conversation is gone.</p>
      <p style={{ ...type.body, color: palette.muted }}>
        It may have been closed by the other side. Your other threads are waiting in Chat.
      </p>
      <InkButton label="Back to Chat" icon="back" onPress={onBack} testId="thread-gone-back" />
    </main>
  )
}
