import { Photo, Pressable, palette, radius, space, type } from '#shared'
import { CountdownLabel } from './countdown-label'
import type { DropView } from './drop-view'
import { RemindButton } from './remind-button'
import { RemindedStamp } from './reminded-stamp'

type DropCardProps = { card: DropView; onOpen: () => void; onRemind: () => void }

/** A drop as a poster: the photo, the countdown stamped over it, and a receipt strip underneath. */
export function DropCard({ card, onOpen, onRemind }: DropCardProps) {
  const { drop, work } = card
  return (
    <article
      data-testid={`drop-${drop.id}`}
      style={{
        aspectRatio: '4 / 5',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: radius.sm,
        overflow: 'hidden',
        backgroundColor: palette.paper,
      }}
    >
      <Pressable
        label={`${drop.title}, ${card.number} ${card.words} Open details`}
        onPress={onOpen}
        testId={`drop-open-${drop.id}`}
        style={{ position: 'relative', flex: 1, minHeight: 0, width: '100%', display: 'block' }}
      >
        {work ? (
          <Photo
            src={work.small}
            alt=""
            color={work.color}
            style={{ position: 'absolute', inset: 0 }}
          />
        ) : (
          <div style={{ position: 'absolute', inset: 0, backgroundColor: palette.kraft }} />
        )}
        <span
          style={{
            ...type.caption,
            position: 'absolute',
            top: 14,
            left: 14,
            padding: '3px 7px',
            backgroundColor: palette.ink,
            color: palette.onInk,
            textTransform: 'uppercase',
          }}
        >
          {drop.kind} · {card.day}
        </span>
        <CountdownLabel number={card.number} words={card.words} />
        <RemindedStamp on={card.reminded} />
      </Pressable>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: space.md,
          padding: `${space.md}px ${space.lg}px`,
          borderTop: `2px dashed ${palette.line}`,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ ...type.heading, color: palette.ink, ...ellipsis }}>{drop.title}</p>
          <p style={{ ...type.caption, color: palette.muted, ...ellipsis }}>{drop.place}</p>
        </div>
        <RemindButton on={card.reminded} onPress={onRemind} testId={`drop-remind-${drop.id}`} />
      </div>
    </article>
  )
}

const ellipsis = {
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
} satisfies One.CSSProperties
