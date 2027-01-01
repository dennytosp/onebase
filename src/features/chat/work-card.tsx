import type { Work } from '#services'
import { Photo, Pressable, palette, radius, ratioOf, space, type } from '#shared'
import { useWorkCard } from './use-work-card'

type WorkCardProps = { work: Work; mine: boolean }

/** Cards are at most this tall for their width, so a tall coat does not fill the conversation. */
const TALLEST_CARD = 1.25
const ellipsis = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as const

/** A work sent in the conversation: its photograph at its own shape, its name stamped under it. */
export function WorkCard({ work, mine }: WorkCardProps) {
  const card = useWorkCard(work.id)
  const ratio = Math.min(ratioOf(work.width, work.height), TALLEST_CARD)
  return (
    <Pressable
      label={`Open ${work.title} by @${work.maker}`}
      onPress={card.open}
      testId={`work-card-${work.id}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 220,
        maxWidth: '78%',
        borderRadius: radius.md,
        overflow: 'hidden',
        backgroundColor: mine ? palette.ink : palette.paper,
        border: `1px solid ${mine ? palette.ink : palette.line}`,
      }}
    >
      <div
        ref={card.photo}
        motion={card.left}
        style={{ width: '100%', aspectRatio: `1 / ${ratio}` }}
      >
        <Photo src={work.small} alt={work.title} color={work.color} cut={work.cut} />
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          padding: `${space.sm}px ${space.md}px ${space.sm}px`,
          minWidth: 0,
        }}
      >
        <span
          style={{
            ...type.heading,
            ...ellipsis,
            fontSize: 18,
            lineHeight: '22px',
            color: mine ? palette.onInk : palette.ink,
          }}
        >
          {work.title}
        </span>
        <span
          style={{
            ...type.caption,
            ...ellipsis,
            color: mine ? 'rgba(251, 249, 244, 0.66)' : palette.muted,
          }}
        >
          @{work.maker}
        </span>
      </div>
    </Pressable>
  )
}
