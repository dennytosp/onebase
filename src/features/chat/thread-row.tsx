import { Pressable, palette, space, type } from '#shared'
import { ClubTag } from './club-tag'
import { ThreadAvatar } from './thread-avatar'
import type { ThreadSummary } from './use-chat-screen'

type ThreadRowProps = {
  row: ThreadSummary
  onOpen: (id: string) => void
}

const ellipsis = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as const

export function ThreadRow({ row, onOpen }: ThreadRowProps) {
  const label = `${row.title}${row.club ? ', club' : ''}${row.unread ? ', unread' : ''}. ${row.preview}`
  return (
    <Pressable
      label={label}
      onPress={() => onOpen(row.id)}
      testId={`thread-${row.id}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: space.md,
        width: '100%',
        minHeight: 72,
        padding: `${space.md}px 0`,
        borderBottom: `1px dashed ${palette.line}`,
      }}
    >
      <ThreadAvatar title={row.title} photo={row.photo} initials={row.initials} />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: space.sm }}>
          <span
            style={{
              ...(row.unread ? type.bodyStrong : type.body),
              ...ellipsis,
              minWidth: 0,
              color: palette.ink,
            }}
          >
            {row.title}
          </span>
          {row.club ? <ClubTag /> : null}
          <span style={{ flex: 1 }} />
          <span
            style={{
              ...type.caption,
              flexShrink: 0,
              color: row.unread ? palette.red : palette.muted,
            }}
          >
            {row.time}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: space.sm }}>
          <span
            style={{
              ...(row.unread ? type.bodyStrong : type.body),
              ...ellipsis,
              flex: 1,
              minWidth: 0,
              fontSize: 15,
              color: row.unread ? palette.ink : palette.muted,
            }}
          >
            {row.preview}
          </span>
          <span
            aria-hidden="true"
            style={{
              width: 10,
              height: 10,
              flexShrink: 0,
              borderRadius: 5,
              backgroundColor: palette.red,
              opacity: row.unread ? 1 : 0,
            }}
          />
        </div>
      </div>
    </Pressable>
  )
}
