import type { Message, Work } from '#services'
import { palette, space, type } from '#shared'
import { useRise } from './use-rise'
import { WorkCard } from './work-card'

type MessageLineProps = {
  line: Message
  mine: boolean
  /** The work this line shares; null when it is words, undefined when that work is gone. */
  work: Work | null | undefined
  corners: string
  rise: boolean
}

/** One line of the conversation: words on paper or ink, or a work that was sent. */
export function MessageLine({ line, mine, work, corners, rise }: MessageLineProps) {
  const motion = useRise(rise)
  return (
    <div
      motion={motion}
      style={{ display: 'flex', width: '100%', justifyContent: mine ? 'flex-end' : 'flex-start' }}
    >
      {work ? (
        <WorkCard work={work} mine={mine} />
      ) : (
        <p
          style={{
            ...type.body,
            maxWidth: '78%',
            boxSizing: 'border-box',
            padding: `${space.sm}px ${space.md}px`,
            overflowWrap: 'anywhere',
            whiteSpace: 'pre-wrap',
            color: mine ? palette.onInk : palette.ink,
            backgroundColor: mine ? palette.ink : palette.paper,
            border: `1px solid ${mine ? palette.ink : palette.line}`,
            borderRadius: corners,
            fontStyle: work === undefined ? 'italic' : 'normal',
          }}
        >
          {work === undefined ? 'A work that is no longer here.' : line.text}
        </p>
      )}
    </div>
  )
}
