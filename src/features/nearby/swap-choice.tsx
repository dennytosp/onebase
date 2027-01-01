import { type Peer, type Work, workOf } from '#services'
import { InkButton, palette, Stamp, space, type } from '#shared'
import { WorkTile } from './work-tile'

type SwapChoiceProps = {
  peer: Peer
  bagged: string[]
  onChoose: (workId: string) => void
  onGallery: () => void
}

/** What to offer: anything in the bag. An empty bag says where to fill it. */
export function SwapChoice({ peer, bagged, onChoose, onGallery }: SwapChoiceProps) {
  const mine = bagged
    .filter((id) => id !== peer.showing)
    .map(workOf)
    .filter((work): work is Work => work !== undefined)
  const theirs = peer.showing ? workOf(peer.showing) : undefined

  if (mine.length === 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: space.md }}>
        <Stamp as="p" size="heading" color={palette.ink}>
          Your bag is empty.
        </Stamp>
        <p style={{ ...type.mono, color: palette.ink }}>
          You can only swap what you carry. Bag a few works in the Gallery, then come back to{' '}
          {peer.name}.
        </p>
        <InkButton label="Open the Gallery" icon="grid" wide onPress={onGallery} />
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: space.md, minHeight: 0 }}>
      <p style={{ ...type.mono, color: palette.ink }}>
        {theirs ? `${peer.name} is showing “${theirs.title}”. ` : ''}Pick one from your bag to
        offer.
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: space.sm,
          maxHeight: '46vh',
          overflowY: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {mine.map((work) => (
          <WorkTile key={work.id} work={work} onPress={onChoose} />
        ))}
      </div>
    </div>
  )
}
