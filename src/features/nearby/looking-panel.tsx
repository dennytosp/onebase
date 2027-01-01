import type { Value } from 'one/values'
import type { Peer } from '#services'
import { space } from '#shared'
import { PeerList } from './peer-list'
import { Radar } from './radar'

type LookingPanelProps = {
  handle: string
  peers: Peer[]
  pulse: Value<number>
  onPick: (peer: Peer) => void
}

/** While looking: the room drawn from above, and the same people listed below it. */
export function LookingPanel({ handle, peers, pulse, onPick }: LookingPanelProps) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: space.lg }}>
      <Radar handle={handle} peers={peers} pulse={pulse} />
      <PeerList peers={peers} onPick={onPick} />
    </section>
  )
}
