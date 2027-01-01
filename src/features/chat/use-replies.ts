import { useEffect, useMemo } from 'react'
import { type Message, markSeen, workOf } from '#services'
import { isTyping, repliesTo, typingFrom } from './lib/replies'
import { useClock } from './use-clock'

/** A maker answers each thing I send; clubs stay quiet. The dots show once my line has settled. */
export function useReplies(thread: string, person: boolean, mine: readonly Message[] | undefined) {
  const replies = useMemo(
    () => (person && mine ? repliesTo(thread, mine, titleOf) : []),
    [thread, person, mine],
  )
  const times = useMemo(() => replies.flatMap((reply) => [typingFrom(reply), reply.at]), [replies])
  const now = useClock(times)
  const shown = useMemo(() => replies.filter((reply) => reply.at <= now), [replies, now])
  const typing = isTyping(replies, now)

  // An answer that lands while the thread is open is read at once.
  const count = shown.length
  useEffect(() => {
    if (count > 0) markSeen(thread)
  }, [count, thread])

  return { shown, typing }
}

const titleOf = (workId: string) => workOf(workId)?.title
