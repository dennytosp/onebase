import { type Peer, workOf } from '#services'
import { palette } from '#shared'
import { useStampIn } from './use-stamp-in'

type PeerDotProps = { peer: Peer; spot: { x: number; y: number } }

const SIZE = 30

/** Someone found, set on the rings: a tiny print of the work they are showing. */
export function PeerDot({ peer, spot }: PeerDotProps) {
  const scale = useStampIn()
  const work = peer.showing ? workOf(peer.showing) : undefined
  return (
    <div
      motion={{ scale }}
      style={{
        position: 'absolute',
        left: `calc(${spot.x * 100}% - ${SIZE / 2}px)`,
        top: `calc(${spot.y * 100}% - ${SIZE / 2}px)`,
        width: SIZE,
        height: SIZE,
        borderRadius: 3,
        border: `2px solid ${palette.paper}`,
        boxShadow: `0 0 0 1px ${palette.line}`,
        backgroundColor: work?.color ?? palette.kraft,
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {work ? (
        <img
          src={work.small}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : null}
    </div>
  )
}
