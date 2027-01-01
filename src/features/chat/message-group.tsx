import type { Message, Work } from '#services'
import { palette, radius, space, type } from '#shared'
import { MessageLine } from './message-line'

type MessageGroupProps = {
  from: Message['from']
  stamp: string | null
  lines: Message[]
  /** Who wrote it, for screen readers. */
  author: string
  /** The work a line shares: null for words, undefined for a work that is gone. */
  workFor: (text: string) => Work | null | undefined
  /** The line that just arrived, which rises into place. */
  fresh: string | null
}

/** Theirs on till paper at the left, mine in ink at the right; the corner nearest the next line stays square. */
export function MessageGroup({ from, stamp, lines, author, workFor, fresh }: MessageGroupProps) {
  const mine = from === 'me'
  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', padding: `0 ${space.lg}px ${space.sm}px` }}
    >
      {stamp ? (
        <p
          style={{
            ...type.caption,
            color: palette.muted,
            textAlign: 'center',
            padding: `${space.md}px 0 ${space.sm}px`,
          }}
        >
          {stamp}
        </p>
      ) : null}
      <section
        aria-label={author}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: mine ? 'flex-end' : 'flex-start',
          gap: 3,
        }}
      >
        {lines.map((line, index) => (
          <MessageLine
            key={`${line.id}-${line.at}`}
            line={line}
            mine={mine}
            work={workFor(line.text)}
            corners={corners(mine, index === 0, index === lines.length - 1)}
            rise={line.id === fresh}
          />
        ))}
      </section>
    </div>
  )
}

function corners(mine: boolean, first: boolean, last: boolean) {
  const round = radius.lg
  const tight = radius.sm
  const top = first ? round : tight
  const bottom = last ? round : tight
  return mine
    ? `${round}px ${top}px ${bottom}px ${round}px`
    : `${top}px ${round}px ${round}px ${bottom}px`
}
