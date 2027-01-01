import { useFocusEffect } from 'one'
import { useCallback, useRef, useState } from 'react'
import { look, type Peer, thud } from '#services'

/**
 * Looking for people nearby. Runs only while the person is on this screen: leaving the tab or
 * closing the app stops it, so the radio is never on behind their back.
 */
export function useLooking() {
  const [looking, setLooking] = useState(false)
  const [peers, setPeers] = useState<Peer[]>([])
  const stopRef = useRef<(() => void) | null>(null)

  const stop = useCallback(() => {
    stopRef.current?.()
    stopRef.current = null
    setLooking(false)
  }, [])

  const start = useCallback(() => {
    stopRef.current?.()
    setPeers([])
    setLooking(true)
    stopRef.current = look((peer) => {
      thud('light')
      setPeers((now) => (now.some((other) => other.id === peer.id) ? now : [...now, peer]))
    })
  }, [])

  // Blur and unmount both run this cleanup.
  useFocusEffect(() => stop, [stop])

  return { looking, peers, start, stop }
}
