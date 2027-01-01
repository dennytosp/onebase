import type { Work } from '#services'
import { palette, radius, Stamp, space, type } from '#shared'
import { PersonTile } from './person-tile'

type PersonWorksProps = { cols: Work[][]; hiddenId: string | null; empty: string | null }

/** Their works in the gallery's masonry, or a plain line saying what to do when there are none. */
export function PersonWorks({ cols, hiddenId, empty }: PersonWorksProps) {
  if (empty) {
    return (
      <section
        data-testid="person-works"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: space.sm,
          padding: space.lg,
          border: `2px dashed ${palette.line}`,
          borderRadius: radius.sm,
          backgroundColor: palette.paper,
        }}
      >
        <Stamp size="heading" framed tilt={-2}>
          Blank roll
        </Stamp>
        <p style={{ ...type.body, color: palette.ink }}>{empty}</p>
      </section>
    )
  }
  return (
    <section
      data-testid="person-works"
      style={{ display: 'flex', gap: space.md, alignItems: 'flex-start' }}
    >
      {cols.map((col, index) => (
        <div
          // Columns are positions, not items: their index is their identity.
          key={index}
          style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: space.lg }}
        >
          {col.map((work) => (
            <PersonTile key={work.id} work={work} hidden={hiddenId === work.id} />
          ))}
        </div>
      ))}
    </section>
  )
}
