import { useCallback, useEffect, useRef, useState } from 'react'
import { bag, celebrate, offer, type Peer, toggleBagged } from '#services'

export type SwapPhase = 'choosing' | 'offering' | 'swapped'

/** Offering a work to one peer: pick from the bag, wait for their yes, take theirs in. */
export function useSwap() {
  const [peer, setPeer] = useState<Peer | null>(null)
  const [open, setOpen] = useState(false)
  const [phase, setPhase] = useState<SwapPhase>('choosing')
  const [given, setGiven] = useState<string | null>(null)
  // A reply that arrives after the sheet was closed, or for an older offer, is dropped.
  const ticket = useRef(0)

  useEffect(
    () => () => {
      ticket.current += 1
    },
    [],
  )

  const pick = useCallback((next: Peer) => {
    ticket.current += 1
    setPeer(next)
    setPhase('choosing')
    setGiven(null)
    setOpen(true)
  }, [])

  const close = useCallback(() => {
    ticket.current += 1
    setOpen(false)
  }, [])

  const choose = useCallback(
    (workId: string) => {
      if (!peer) return
      ticket.current += 1
      const mine = ticket.current
      setGiven(workId)
      setPhase('offering')
      void offer(peer, workId).then((answer) => {
        if (mine !== ticket.current || answer !== 'accepted') return
        if (peer.showing && !bag.get().includes(peer.showing)) toggleBagged(peer.showing)
        setPhase('swapped')
        celebrate()
      })
    },
    [peer],
  )

  return { peer, open, phase, given, pick, close, choose }
}
