import { palette, radius, Stamp, space, type } from '#shared'

/** Nothing on the calendar: say so on a slip, and say when to look again. */
export function EmptyDrops() {
  return (
    <div
      style={{
        backgroundColor: palette.paper,
        borderRadius: radius.sm,
        padding: space.xl,
        display: 'flex',
        flexDirection: 'column',
        gap: space.sm,
      }}
    >
      <Stamp size="heading" color={palette.ink}>
        Nothing dropping yet
      </Stamp>
      <p style={{ ...type.mono, color: palette.muted }}>
        New shows land on Fridays. Come back then and set a reminder.
      </p>
    </div>
  )
}
