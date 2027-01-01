import { stored } from './stored'

export type Message = { id: string; from: 'me' | 'them'; text: string; at: number }

/** Messages this person wrote, by thread. The other side's lines come from the library. */
export const sent = stored<Record<string, Message[]>>('kraft.sent', {})

export function send(thread: string, text: string) {
  const body = text.trim()
  if (!body) return
  const message: Message = { id: `${Date.now()}`, from: 'me', text: body, at: Date.now() }
  sent.set((all) => ({ ...all, [thread]: [...(all[thread] ?? []), message] }))
}

/** When each thread was last opened, to tell what is unread. */
export const seen = stored<Record<string, number>>('kraft.seen', {})

export function markSeen(thread: string) {
  seen.set((all) => ({ ...all, [thread]: Date.now() }))
}
