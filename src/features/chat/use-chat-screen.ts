import { useRouter } from 'one'
import { useMemo } from 'react'
import { personOf, seen, sent, threadsWith, useStored, workOf } from '#services'
import { previewOf } from './lib/attachment'
import { initials, isUnread, lastOf, merge, when } from './lib/conversation'
import { repliesTo } from './lib/replies'
import { useClock } from './use-clock'

export type ThreadSummary = {
  id: string
  title: string
  club: boolean
  /** The last line, mine prefixed with "You: ". */
  preview: string
  time: string
  unread: boolean
  photo: { src: string; color: string } | null
  initials: string
}

export function useChatScreen() {
  const router = useRouter()
  const mine = useStored(sent)
  const seenAt = useStored(seen)

  const threads = useMemo(
    () =>
      threadsWith(Object.keys(mine)).map((thread) => ({
        thread,
        replies:
          thread.kind === 'person' ? repliesTo(thread.id, mine[thread.id] ?? [], titleOf) : [],
      })),
    [mine],
  )
  // Answers still being typed land in the list too, at their time.
  const times = useMemo(
    () => threads.flatMap((entry) => entry.replies.map((reply) => reply.at)),
    [threads],
  )
  const now = useClock(times)

  const rows = useMemo(() => {
    return threads
      .map(({ thread, replies }) => {
        const answered = replies.filter((reply) => reply.at <= now)
        const lines = merge([...thread.lines, ...answered], mine[thread.id] ?? [])
        const last = lastOf(lines)
        const person = thread.kind === 'person' ? personOf(thread.id) : undefined
        const work = person?.works[0] ? workOf(person.works[0]) : undefined
        const summary: ThreadSummary = {
          id: thread.id,
          title: thread.title,
          club: thread.kind === 'club',
          preview: last ? previewOf(last, (id) => workOf(id)?.title) : 'Say hello.',
          time: last ? when(last.at, now) : '',
          unread: isUnread(lines, seenAt[thread.id]),
          photo: work ? { src: work.small, color: work.color } : null,
          initials: initials(thread.title),
        }
        return { summary, at: last?.at ?? 0 }
      })
      .sort((a, b) => b.at - a.at)
      .map((row) => row.summary)
  }, [threads, mine, seenAt, now])

  return {
    title: 'Chat',
    rows,
    unread: rows.filter((row) => row.unread).length,
    open: (id: string) => router.push(`/chat/${encodeURIComponent(id)}`),
  }
}

const titleOf = (workId: string) => workOf(workId)?.title
