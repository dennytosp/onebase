import { attachmentOf } from './attachment'
import type { Message } from './conversation'

/** How long the other side takes to answer, counted from my line. */
export const REPLY_DELAY = 1400
/** The dots wait until my line has risen into place and can be read. */
export const TYPING_AFTER = 450

const answers = [
  'Ha, yes. Come by the studio and see it in person.',
  'That made my morning.',
  'Good eye. I almost kept that one for myself.',
  'Writing that down for the next batch.',
  'Agreed. Saturday light will be perfect for it.',
  'You always notice the stitching. Thank you.',
  'Let me check the sizes and get back to you.',
  'Bring a tote, there is a lot to see.',
  'Funny, I was thinking the same this morning.',
  'Yes! Tell me more.',
  'I will save you a spot by the window.',
  'Noted. The next run is smaller, so be quick.',
  'That is the kindest thing anyone said this week.',
  'Give me a day, I am up to my elbows in dye.',
  'Deal. Tea is on me.',
  'Not yet, but soon. I will write when it is ready.',
]

/** `{title}` is the work that was sent. */
const onWork = [
  'Oh, {title}. The colour is even better in person.',
  '{title} went straight into my bag. Thanks for sending it.',
  'I keep coming back to the texture on {title}.',
  'Good find. {title} would hang well next to mine.',
  'That one! I saw {title} at the market and could not stop looking.',
  'You have a good eye. {title} is a quiet one.',
  'Saving {title}. I want to study how it was made.',
  'The light in {title} is doing something special.',
  'Now I want to make something in that palette.',
  'Thank you, that is going on my wall of ideas.',
]

/** FNV-1a: the same words in the same thread always get the same answer. */
export function hashOf(text: string): number {
  let hash = 0x811c9dc5
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash
}

/**
 * The answer to one line, from the pool for a shared work or the pool for words. Never the same as
 * `previous`, so a thread does not repeat itself.
 */
export function replyText(
  thread: string,
  text: string,
  nth = 0,
  previous?: string,
  titleOf: (workId: string) => string | undefined = () => undefined,
): string {
  const workId = attachmentOf(text)
  const title = workId ? titleOf(workId) : undefined
  // Without a title, only the work lines that do not name it.
  const pool = workId ? onWork.filter((line) => title || !line.includes('{title}')) : answers
  const start = hashOf(`${thread}\n${nth}\n${text}`) % pool.length
  for (let step = 0; step < pool.length; step++) {
    const line = (pool[(start + step) % pool.length] ?? '').replace('{title}', title ?? '')
    if (line !== previous) return line
  }
  return answers[0] ?? ''
}

/**
 * The answers a maker gives, derived from what I sent, so they persist with my lines. A burst of
 * lines written closer together than the answer time gets one answer, after the last of them.
 */
export function repliesTo(
  thread: string,
  mine: readonly Message[],
  titleOf?: (workId: string) => string | undefined,
): Message[] {
  const sorted = [...mine].sort((a, b) => a.at - b.at)
  const replies: Message[] = []
  sorted.forEach((line, index) => {
    const next = sorted[index + 1]
    if (next && next.at < line.at + REPLY_DELAY) return
    const previous = replies[replies.length - 1]?.text
    replies.push({
      id: `reply-${line.id}`,
      from: 'them',
      text: replyText(thread, line.text, index, previous, titleOf),
      at: line.at + REPLY_DELAY,
    })
  })
  return replies
}

/** When the dots for an answer appear: after my line has settled, before the answer lands. */
export function typingFrom(reply: { at: number }): number {
  return reply.at - REPLY_DELAY + TYPING_AFTER
}

/** Whether the other side is typing now: some answer has its dots up and has not landed. */
export function isTyping(replies: readonly { at: number }[], now: number): boolean {
  return replies.some((reply) => typingFrom(reply) <= now && now < reply.at)
}

/** The first of these times still to come, to wake up for. */
export function nextAfter(times: readonly number[], now: number): number | undefined {
  return times.reduce<number | undefined>(
    (next, at) => (at > now && (next === undefined || at < next) ? at : next),
    undefined,
  )
}

/** Three dots: how bright dot `index` is at each point of one loop of the pulse, a wave passing left to right. */
export function dotTrack(index: number, dots = 3, samples = 12) {
  const input: number[] = []
  const output: number[] = []
  for (let step = 0; step <= samples; step++) {
    const x = step / samples
    input.push(x)
    const wave = 0.5 + 0.5 * Math.cos(2 * Math.PI * (x - index / dots))
    output.push(Math.round((0.3 + 0.7 * wave) * 1000) / 1000)
  }
  return { input, output }
}
