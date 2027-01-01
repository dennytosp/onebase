/** Who listens for a tab pressed again while it is already showing. */
const listeners = new Set<(tab: string) => void>()

/** Tells the page of `tab` that its tab was pressed again: it goes back to its top. */
export function reselect(tab: string) {
  for (const listener of listeners) listener(tab)
}

export function onReselect(listener: (tab: string) => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
