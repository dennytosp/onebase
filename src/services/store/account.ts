import { interests, reminders } from './bag'
import { seen, sent } from './messages'
import { following } from './posts'
import { stored } from './stored'

export type Account = { name: string; handle: string; interests: string[]; since: number }

/** Who carries this bag. Kept on the device only: kraft has no server to sign in to. */
export const account = stored<Account | null>('kraft.account', null)

/** Handles are lower case letters, digits, dots and underscores, 3 to 20 of them. */
export function cleanHandle(text: string) {
  return text
    .toLowerCase()
    .replace(/^@/, '')
    .replace(/[^a-z0-9._]/g, '')
    .slice(0, 20)
}

export function isHandle(text: string) {
  return /^[a-z0-9._]{3,20}$/.test(text)
}

export function signIn(name: string, handle: string, interests: string[]) {
  account.set({ name: name.trim(), handle, interests, since: Date.now() })
}

/**
 * Closing the bag forgets whose it was: their chats, who they follow, what they set and are here
 * for. What was kept and printed stays on the phone, and a print keeps the name of who made it.
 */
export function signOut() {
  account.set(null)
  sent.set({})
  seen.set({})
  following.set([])
  interests.set([])
  reminders.set([])
}
