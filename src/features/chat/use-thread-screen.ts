import { useKeyboardValues, useParams, useRouter, useSafeAreaInsets } from 'one'
import { Values } from 'one/values'
import { useEffect, useMemo } from 'react'
import { account, markSeen, personOf, send, sent, threadOf, useStored, workOf } from '#services'
import { attachmentOf, attachmentText } from './lib/attachment'
import { type Group, groupLines, initials, merge } from './lib/conversation'
import { useAttach } from './use-attach'
import { useReplies } from './use-replies'

/** A row of the conversation: a group of lines, or the dots while the other side types. */
export type Row = Group | { key: 'typing'; typing: true }

/** A line this young when the conversation is drawn has just arrived, and rises into place. */
const FRESH = 1000

export function useThreadScreen() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const id = typeof params.id === 'string' ? decodeURIComponent(params.id) : ''
  // A thread started with a maker is made fresh on every call; keep one per id.
  const thread = useMemo(() => threadOf(id), [id])
  const mine = useStored(sent)[id]
  const me = useStored(account)
  const person = thread?.kind === 'person' ? personOf(thread.id) : undefined
  const replies = useReplies(id, thread?.kind === 'person', mine)

  // Opening the thread reads it; so does each line written while it is open.
  useEffect(() => {
    if (thread) markSeen(thread.id)
  }, [thread])

  // The composer rides on the keyboard. The bottom inset it already pads for sits under the keys.
  const keyboard = useKeyboardValues()
  const inset = useSafeAreaInsets().bottom
  const lift = useMemo(
    () => Values.multiply(Values.max(Values.subtract(keyboard.height, inset), 0), -1),
    [keyboard.height, inset],
  )

  const { groups, fresh } = useMemo(() => {
    if (!thread) return { groups: [], fresh: null }
    const now = Date.now()
    const lines = merge([...thread.lines, ...replies.shown], mine ?? [])
    const last = lines[lines.length - 1]
    return {
      groups: groupLines(lines, now),
      fresh: last && now - last.at < FRESH ? last.id : null,
    }
  }, [thread, mine, replies.shown])

  const rows = useMemo<Row[]>(
    () => (replies.typing ? [...groups, { key: 'typing', typing: true }] : groups),
    [groups, replies.typing],
  )

  // The composer keeps its own draft, so typing re-renders the field and not the conversation.
  const submit = (text: string) => {
    if (!thread || !text.trim()) return false
    send(thread.id, text)
    markSeen(thread.id)
    return true
  }

  const attach = useAttach((workId) => submit(attachmentText(workId)))

  return {
    found: thread !== undefined,
    title: thread?.title ?? '',
    handle: person ? `@${person.handle}` : null,
    club: thread?.kind === 'club',
    initials: thread ? initials(thread.title) : '',
    rows,
    fresh,
    workFor: (text: string) => {
      const workId = attachmentOf(text)
      return workId ? workOf(workId) : null
    },
    me: me?.name ?? 'You',
    submit,
    attach,
    lift,
    placeholder: `Write to ${thread?.kind === 'person' ? (thread.title.split(' ')[0] ?? thread.title) : (thread?.title ?? '')}…`,
    back: () => (router.canGoBack() ? router.back() : router.replace('/chat')),
  }
}
