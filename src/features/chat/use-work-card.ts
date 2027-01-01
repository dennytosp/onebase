import { useReducedMotion } from 'one'
import { createRef, useMemo } from 'react'
import { afterKeyboard } from '#services'
import { openWork, rectOf, useLeftBehind, useLit } from '#shared'

/** A shared work opens out of its card, and the card stays empty while it is open. */
export function useWorkCard(id: string) {
  const reduced = useReducedMotion()
  const lit = useLit()
  const photo = useMemo(() => createRef<HTMLDivElement>(), [])
  return {
    photo,
    left: useLeftBehind(Boolean(lit?.from) && lit?.id === id),
    // The composer's keyboard goes first; the card is measured where it lands after.
    open: () => afterKeyboard(() => openWork(id, rectOf(photo.current), reduced)),
  }
}
