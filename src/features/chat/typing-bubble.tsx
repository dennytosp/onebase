import { useInterpolate, type Value } from 'one/values'
import { useMemo } from 'react'
import { palette, radius, space } from '#shared'
import { dotTrack } from './lib/replies'
import { useTypingPulse } from './use-typing-pulse'

/** Three dots on till paper while the other side writes. */
export function TypingBubble({ author }: { author: string }) {
  const { pulse, reduced } = useTypingPulse()
  return (
    <div style={{ display: 'flex', padding: `0 ${space.lg}px ${space.sm}px` }}>
      <div
        role="status"
        aria-label={`${author} is typing`}
        data-testid="typing"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          height: 38,
          padding: `0 ${space.md}px`,
          boxSizing: 'border-box',
          backgroundColor: palette.paper,
          border: `1px solid ${palette.line}`,
          borderRadius: `${radius.lg}px ${radius.lg}px ${radius.lg}px ${radius.sm}px`,
        }}
      >
        {[0, 1, 2].map((index) => (
          <Dot key={index} index={index} pulse={pulse} still={reduced} />
        ))}
      </div>
    </div>
  )
}

function Dot({ index, pulse, still }: { index: number; pulse: Value<number>; still: boolean }) {
  const track = useMemo(() => dotTrack(index), [index])
  const opacity = useInterpolate(pulse, track.input, track.output)
  return (
    <span
      motion={still ? undefined : { opacity }}
      style={{
        width: 7,
        height: 7,
        borderRadius: radius.pill,
        backgroundColor: palette.ink,
        opacity: still ? 0.6 : 1,
      }}
    />
  )
}
