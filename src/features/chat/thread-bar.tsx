import { below, palette, space, type } from '#shared'
import { BackButton } from './back-button'
import { ClubTag } from './club-tag'

type ThreadBarProps = {
  title: string
  handle: string | null
  club: boolean
  onBack: () => void
}

const ellipsis = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as const

/** Who this is with, under the status bar; the messages slide beneath it when the keyboard lifts them. */
export function ThreadBar({ title, handle, club, onBack }: ThreadBarProps) {
  return (
    <header
      style={{
        position: 'relative',
        zIndex: 2,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        gap: space.xs,
        padding: `${below('top', space.sm)} ${space.lg}px ${space.sm}px ${space.xs}px`,
        backgroundColor: palette.ground,
        borderBottom: `1px dashed ${palette.line}`,
      }}
    >
      <BackButton onPress={onBack} />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: space.sm, minWidth: 0 }}>
          <h1
            style={{ ...type.heading, ...ellipsis, minWidth: 0, color: palette.ink, paddingTop: 2 }}
          >
            {title}
          </h1>
          {club ? <ClubTag /> : null}
        </div>
        {handle ? (
          <span style={{ ...type.caption, ...ellipsis, color: palette.muted }}>{handle}</span>
        ) : null}
      </div>
    </header>
  )
}
