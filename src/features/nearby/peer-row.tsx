import { type Peer, workOf } from '#services'
import { Pressable, palette, radius, space, type } from '#shared'
import { useStampIn } from './use-stamp-in'

type PeerRowProps = { peer: Peer; onPress: (peer: Peer) => void }

const AVATAR = 48

/** One person nearby, a line on the receipt: what they show, who they are, how far. */
export function PeerRow({ peer, onPress }: PeerRowProps) {
  const scale = useStampIn()
  const work = peer.showing ? workOf(peer.showing) : undefined
  return (
    <li motion={{ scale }} style={{ listStyle: 'none' }}>
      <Pressable
        label={`Swap with ${peer.name}, @${peer.handle}, ${peer.metres} metres away`}
        onPress={() => onPress(peer)}
        testId={`peer-${peer.id}`}
        style={{
          width: '100%',
          minHeight: 68,
          padding: `${space.sm}px 0`,
          display: 'flex',
          alignItems: 'center',
          gap: space.md,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            width: AVATAR,
            height: AVATAR,
            flexShrink: 0,
            borderRadius: radius.sm,
            overflow: 'hidden',
            backgroundColor: work?.color ?? palette.kraft,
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
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <span style={{ ...type.bodyStrong, color: palette.ink, ...ellipsis }}>{peer.name}</span>
          <span style={{ ...type.mono, color: palette.muted, ...ellipsis }}>@{peer.handle}</span>
        </div>
        <span style={{ ...type.label, color: palette.ink, flexShrink: 0 }}>{peer.metres} M</span>
      </Pressable>
    </li>
  )
}

const ellipsis = {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
} satisfies One.CSSProperties
