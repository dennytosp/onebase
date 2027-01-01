import { type Peer, workOf } from '#services'
import { InkButton, Photo, palette, radius, Stamp, space, type } from '#shared'
import { useStampIn } from './use-stamp-in'

type SwapDoneProps = { peer: Peer; onDone: () => void }

/** The deal is struck: a red stamp, and what you got for it, now in your bag. */
export function SwapDone({ peer, onDone }: SwapDoneProps) {
  const scale = useStampIn(1.4)
  const work = peer.showing ? workOf(peer.showing) : undefined
  return (
    <div role="status" style={{ display: 'flex', flexDirection: 'column', gap: space.md }}>
      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: '100%',
            height: 200,
            borderRadius: radius.sm,
            overflow: 'hidden',
            backgroundColor: palette.kraft,
          }}
        >
          {work ? <Photo src={work.src} alt={work.title} color={work.color} /> : null}
        </div>
        <div style={{ position: 'absolute', left: space.md, bottom: space.md }}>
          <div motion={{ scale }}>
            <div
              style={{
                backgroundColor: palette.paper,
                borderRadius: radius.sm,
                padding: 4,
                transform: 'rotate(-6deg)',
              }}
            >
              <Stamp size="title" framed testId="nearby-swapped">
                Swapped
              </Stamp>
            </div>
          </div>
        </div>
      </div>
      <p style={{ ...type.mono, color: palette.ink }}>
        {work
          ? `“${work.title}” from ${peer.name} is in your bag now.`
          : `${peer.name} took your offer.`}
      </p>
      <InkButton label="Done" wide onPress={onDone} />
    </div>
  )
}
