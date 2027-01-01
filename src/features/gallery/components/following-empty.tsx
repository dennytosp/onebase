import { palette, radius, Stamp, space, type } from '#shared'

/** The Following feed before anyone is followed: what it will hold, and how to fill it. */
export function FollowingEmpty() {
  return (
    <section
      data-testid="following-empty"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: space.sm,
        padding: space.lg,
        backgroundColor: palette.paper,
        border: `2px dashed ${palette.line}`,
        borderRadius: radius.sm,
      }}
    >
      <Stamp size="heading" framed tilt={-2}>
        Nobody yet
      </Stamp>
      <p style={{ ...type.body, color: palette.ink }}>
        Follow a maker from their page and their work lands here first.
      </p>
      <p style={{ ...type.caption, color: palette.muted }}>
        Tap any @handle under a picture to visit them.
      </p>
    </section>
  )
}
