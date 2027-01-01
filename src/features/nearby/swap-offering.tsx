import { type Peer, workOf } from '#services'
import { Photo, palette, radius, space, type } from '#shared'

type SwapOfferingProps = { peer: Peer; given: string | null }

/** Waiting for their yes, with what you put on the table. */
export function SwapOffering({ peer, given }: SwapOfferingProps) {
  const work = given ? workOf(given) : undefined
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: space.md, minHeight: 96 }}>
      <div
        style={{
          width: 72,
          height: 72,
          flexShrink: 0,
          borderRadius: radius.sm,
          overflow: 'hidden',
        }}
      >
        {work ? <Photo src={work.small} alt="" color={work.color} /> : null}
      </div>
      <div role="status" style={{ flex: 1, minWidth: 0 }}>
        <p style={{ ...type.label, color: palette.ink }}>Offering…</p>
        <p style={{ ...type.mono, color: palette.muted }}>
          {work ? `“${work.title}”` : 'Your work'} to {peer.name}
        </p>
      </div>
    </div>
  )
}
