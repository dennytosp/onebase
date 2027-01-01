import { people } from '../library/people'
import { bag } from '../store/bag'

export type Peer = {
  id: string
  name: string
  handle: string
  /** Rough distance in metres, from signal strength. */
  metres: number
  /** The work this person is showing to people nearby. */
  showing?: string
}

export type Link = 'demo' | 'lan' | 'bluetooth'

/**
 * Finding people nearby and swapping works with them, with no server: a phone advertises itself on
 * the local network (Bonjour) or over Bluetooth LE and others connect to it directly. Only the
 * `demo` link exists so far: it plays the people of the library arriving one by one, so the screens
 * can be built and tested. The `lan` and `bluetooth` links plug in here with the same shape.
 */
export const link: Link = 'demo'

export function look(onPeer: (peer: Peer) => void) {
  const timers = people.slice(0, 5).map((person, index) =>
    setTimeout(
      () =>
        onPeer({
          id: person.handle,
          name: person.name,
          handle: person.handle,
          metres: 3 + index * 4,
          // Something you do not carry yet, or the swap would hand you what you already have.
          showing: person.works.find((work) => !bag.get().includes(work)),
        }),
      900 + index * 1100,
    ),
  )
  return () => {
    for (const timer of timers) clearTimeout(timer)
  }
}

/** Offers a work to a peer; the demo peer accepts after a moment. */
export function offer(peer: Peer, work: string) {
  void peer
  void work
  return new Promise<'accepted'>((resolve) => setTimeout(() => resolve('accepted'), 1200))
}
