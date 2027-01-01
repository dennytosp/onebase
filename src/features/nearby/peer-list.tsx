import type { Peer } from '#services'
import { Perforation, palette, radius, space, type } from '#shared'
import { PeerRow } from './peer-row'

type PeerListProps = { peers: Peer[]; onPick: (peer: Peer) => void }

/** Everyone found so far, on a strip of till paper. The accessible truth of the rings above. */
export function PeerList({ peers, onPick }: PeerListProps) {
  return (
    <section
      aria-label="People nearby"
      style={{
        backgroundColor: palette.paper,
        borderRadius: radius.sm,
        padding: `${space.md}px ${space.lg}px`,
        boxShadow: `0 1px 0 ${palette.line}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: space.sm }}>
        <span style={{ ...type.label, color: palette.ink, flex: 1 }}>Nearby now</span>
        <span aria-live="polite" style={{ ...type.label, color: palette.red }}>
          {peers.length === 1 ? '1 person' : `${peers.length} people`}
        </span>
      </div>
      <Perforation />
      {peers.length === 0 ? (
        <p role="status" style={{ ...type.mono, color: palette.muted, padding: `${space.md}px 0` }}>
          Listening… keep the phone out, people show up here as they come close.
        </p>
      ) : (
        <ul style={{ margin: 0, padding: 0 }}>
          {peers.map((peer) => (
            <PeerRow key={peer.id} peer={peer} onPress={onPick} />
          ))}
        </ul>
      )}
      {peers.length === 0 ? null : (
        <>
          <Perforation />
          <p style={{ ...type.caption, color: palette.muted }}>Tap someone to offer a swap.</p>
        </>
      )}
    </section>
  )
}
