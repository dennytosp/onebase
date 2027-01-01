import type { Value } from 'one/values'
import type { Peer } from '#services'
import { palette, radius, type } from '#shared'
import { peerSpot } from './lib/ring-track'
import { PeerDot } from './peer-dot'
import { RadarRing } from './radar-ring'

type RadarProps = { handle: string; peers: Peer[]; pulse: Value<number> }

const RADAR = 272
const GUIDES = [0.36, 0.68, 1]
const OFFSETS = [0, 1 / 3, 2 / 3]

/**
 * The room around you, seen from above: your handle stamped in the middle, rings of ink spreading
 * out, and everyone found so far set down by how far away they are. The list below says the same
 * in words, so this drawing is hidden from screen readers.
 */
export function Radar({ handle, peers, pulse }: RadarProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'relative',
        // A fixed square: on iOS an aspect ratio takes its height from the width before maxWidth clamps it.
        width: RADAR,
        height: RADAR,
        alignSelf: 'center',
        flexShrink: 0,
      }}
    >
      {GUIDES.map((size) => (
        <div
          key={size}
          style={{
            position: 'absolute',
            left: `${(1 - size) * 50}%`,
            top: `${(1 - size) * 50}%`,
            width: `${size * 100}%`,
            height: `${size * 100}%`,
            borderRadius: '50%',
            border: `2px dashed ${palette.line}`,
            boxSizing: 'border-box',
          }}
        />
      ))}
      {OFFSETS.map((offset) => (
        <RadarRing key={offset} pulse={pulse} offset={offset} />
      ))}
      {peers.map((peer, index) => (
        <PeerDot key={peer.id} peer={peer} spot={peerSpot(peer.metres, index)} />
      ))}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            ...type.heading,
            color: palette.red,
            maxWidth: '58%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            border: `3px solid ${palette.red}`,
            borderRadius: radius.sm,
            padding: '2px 8px 0',
            backgroundColor: palette.ground,
            transform: 'rotate(-4deg)',
          }}
        >
          @{handle}
        </span>
      </div>
    </div>
  )
}
