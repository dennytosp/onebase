import { useSyncExternalStore } from 'react'

let landed = false
const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
const read = () => landed

/** The launch mark has reached its place on the home tab, which shows its own from then on. */
export function land() {
  if (landed) return
  landed = true
  for (const listener of listeners) listener()
}

export function useLanded() {
  return useSyncExternalStore(subscribe, read, read)
}
