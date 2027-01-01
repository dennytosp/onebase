import type { Message } from '../store/messages'
import { people, personOf } from './people'

export type Thread = { id: string; title: string; kind: 'person' | 'club'; lines: Message[] }

const minute = 60_000
const start = Date.UTC(2026, 11, 31, 9, 0)

function lines(...texts: string[]): Message[] {
  return texts.map((text, index) => ({
    id: `seed-${index}`,
    from: 'them',
    text,
    at: start + index * 7 * minute,
  }))
}

const openers = [
  [
    'Saw you bagged the coat. The lining is hand-dyed, two weeks in the vat.',
    'Studio is open Saturday if you want to see the rest.',
  ],
  ['Thanks for the swap at the market!', 'Sending the print scan tonight.'],
  ['Is the glaze on your last piece wood-fired?', 'The colour on that rim is unreal.'],
  ['We are hanging the new series on Friday.', 'Bring your bag, there will be zines.'],
]

/** Conversations already waiting: makers who wrote first, and two clubs. Invented. */
export const threads: Thread[] = [
  {
    id: 'club-ink',
    title: 'Ink & Paper Club',
    kind: 'club',
    lines: lines('Risograph night moved to Thursday.', 'Bring one A5 you are proud of.'),
  },
  ...people.slice(0, 4).map((person, index) => ({
    id: person.handle,
    title: person.name,
    kind: 'person' as const,
    lines: lines(...(openers[index % openers.length] ?? [])),
  })),
  {
    id: 'club-thread',
    title: 'Thread Count',
    kind: 'club',
    lines: lines('Who is going to the mending workshop?', 'Three seats left.'),
  },
]

const byId = new Map(threads.map((thread) => [thread.id, thread]))

/** A seeded thread, or an empty one with any maker you write to first. */
export function threadOf(id: string): Thread | undefined {
  const known = byId.get(id)
  if (known) return known
  const person = personOf(id)
  return person ? { id, title: person.name, kind: 'person', lines: [] } : undefined
}

/** The seeded threads, and after them those you started yourself. */
export function threadsWith(started: string[]) {
  const extra = started.filter((id) => !byId.has(id)).map(threadOf)
  return [...threads, ...extra.filter((thread): thread is Thread => Boolean(thread))]
}
